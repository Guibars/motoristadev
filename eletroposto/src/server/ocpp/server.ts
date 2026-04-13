import { WebSocketServer, WebSocket } from 'ws';
import { IncomingMessage } from 'http';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';
import { handleBootNotification, handleHeartbeat, handleStatusNotification, handleStartTransaction, handleStopTransaction, handleMeterValues } from './handlers.js';

export interface OcppClient extends WebSocket {
  chargePointId: string;
  chargerId: string;
  isAlive: boolean;
}

const clients = new Map<string, OcppClient>();

export function setupOcppServer(server: any) {
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request: IncomingMessage, socket: any, head: Buffer) => {
    const pathname = new URL(request.url || '', `http://${request.headers.host}`).pathname;

    if (pathname.startsWith('/ocpp/')) {
      const chargePointId = pathname.split('/')[2];
      
      if (!chargePointId) {
        socket.write('HTTP/1.1 400 Bad Request\\r\\n\\r\\n');
        socket.destroy();
        return;
      }

      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request, chargePointId);
      });
    } else {
      // Not an OCPP connection
      socket.destroy();
    }
  });

  wss.on('connection', (ws: OcppClient, request: IncomingMessage, chargePointId: string) => {
    console.log(`[OCPP] New connection from ${chargePointId}`);
    
    // Check if charger exists, if not, create a pending one
    let charger = db.prepare('SELECT id FROM chargers WHERE charge_point_id = ?').get(chargePointId) as any;
    
    if (!charger) {
      charger = { id: uuidv4() };
      db.prepare(`
        INSERT INTO chargers (id, charge_point_id, status) 
        VALUES (?, ?, 'Pending')
      `).run(charger.id, chargePointId);
    } else {
      db.prepare(`UPDATE chargers SET status = 'Online', atualizado_em = CURRENT_TIMESTAMP WHERE id = ?`).run(charger.id);
    }

    ws.chargePointId = chargePointId;
    ws.chargerId = charger.id;
    ws.isAlive = true;
    
    clients.set(chargePointId, ws);

    ws.on('pong', () => {
      ws.isAlive = true;
    });

    ws.on('message', (data: Buffer) => {
      try {
        const messageStr = data.toString();
        const message = JSON.parse(messageStr);
        
        // OCPP 1.6J Message format: [MessageTypeId, UniqueId, Action, Payload]
        if (!Array.isArray(message) || message.length < 3) {
          console.error('[OCPP] Invalid message format', message);
          return;
        }

        const [messageTypeId, uniqueId, action, payload] = message;

        // Log incoming message
        db.prepare(`
          INSERT INTO ocpp_logs (id, charger_id, direction, action, payload)
          VALUES (?, ?, 'IN', ?, ?)
        `).run(uuidv4(), ws.chargerId, action || 'CALLRESULT', JSON.stringify(payload || message[2]));

        if (messageTypeId === 2) { // CALL
          handleCall(ws, uniqueId, action, payload);
        } else if (messageTypeId === 3) { // CALLRESULT
          // Handle responses to our commands (e.g., RemoteStartTransaction)
          console.log(`[OCPP] Received CALLRESULT for ${uniqueId}`, payload);
        } else if (messageTypeId === 4) { // CALLERROR
          console.error(`[OCPP] Received CALLERROR for ${uniqueId}`, payload);
        }

      } catch (error) {
        console.error('[OCPP] Error processing message:', error);
      }
    });

    ws.on('close', () => {
      console.log(`[OCPP] Connection closed for ${chargePointId}`);
      clients.delete(chargePointId);
      db.prepare(`UPDATE chargers SET status = 'Offline', atualizado_em = CURRENT_TIMESTAMP WHERE id = ?`).run(ws.chargerId);
    });
  });

  // Heartbeat checker
  setInterval(() => {
    wss.clients.forEach((ws: any) => {
      const client = ws as OcppClient;
      if (client.isAlive === false) {
        console.log(`[OCPP] Terminating inactive connection for ${client.chargePointId}`);
        clients.delete(client.chargePointId);
        db.prepare(`UPDATE chargers SET status = 'Offline', atualizado_em = CURRENT_TIMESTAMP WHERE id = ?`).run(client.chargerId);
        return client.terminate();
      }
      client.isAlive = false;
      client.ping();
    });
  }, 30000);

  return wss;
}

function handleCall(ws: OcppClient, uniqueId: string, action: string, payload: any) {
  let responsePayload: any = {};

  try {
    switch (action) {
      case 'BootNotification':
        responsePayload = handleBootNotification(ws, payload);
        break;
      case 'Heartbeat':
        responsePayload = handleHeartbeat(ws);
        break;
      case 'StatusNotification':
        responsePayload = handleStatusNotification(ws, payload);
        break;
      case 'StartTransaction':
        responsePayload = handleStartTransaction(ws, payload);
        break;
      case 'StopTransaction':
        responsePayload = handleStopTransaction(ws, payload);
        break;
      case 'MeterValues':
        responsePayload = handleMeterValues(ws, payload);
        break;
      case 'Authorize':
        responsePayload = {
          idTagInfo: { status: 'Accepted' }
        };
        break;
      default:
        console.warn(`[OCPP] Unhandled action: ${action}`);
        // Send NotSupported error
        sendCallError(ws, uniqueId, 'NotSupported', `Action ${action} is not supported`);
        return;
    }

    sendCallResult(ws, uniqueId, action, responsePayload);
  } catch (error) {
    console.error(`[OCPP] Error handling ${action}:`, error);
    sendCallError(ws, uniqueId, 'InternalError', 'An internal error occurred');
  }
}

function sendCallResult(ws: OcppClient, uniqueId: string, action: string, payload: any) {
  const message = [3, uniqueId, payload];
  const messageStr = JSON.stringify(message);
  
  ws.send(messageStr);
  
  db.prepare(`
    INSERT INTO ocpp_logs (id, charger_id, direction, action, payload)
    VALUES (?, ?, 'OUT', ?, ?)
  `).run(uuidv4(), ws.chargerId, action, JSON.stringify(payload));
}

function sendCallError(ws: OcppClient, uniqueId: string, errorCode: string, errorDescription: string) {
  const message = [4, uniqueId, errorCode, errorDescription, {}];
  const messageStr = JSON.stringify(message);
  
  ws.send(messageStr);
  
  db.prepare(`
    INSERT INTO ocpp_logs (id, charger_id, direction, action, payload)
    VALUES (?, ?, 'OUT', 'ERROR', ?)
  `).run(uuidv4(), ws.chargerId, JSON.stringify({ errorCode, errorDescription }));
}

export function sendRemoteCommand(chargePointId: string, action: string, payload: any): Promise<any> {
  return new Promise((resolve, reject) => {
    const ws = clients.get(chargePointId);
    if (!ws) {
      return reject(new Error('Charger is offline'));
    }

    const uniqueId = uuidv4();
    const message = [2, uniqueId, action, payload];
    const messageStr = JSON.stringify(message);

    // Simple implementation: we don't wait for the CALLRESULT here for simplicity,
    // but in a real production environment we would store the resolve function
    // in a map keyed by uniqueId and resolve it when CALLRESULT arrives.
    ws.send(messageStr);
    
    db.prepare(`
      INSERT INTO ocpp_logs (id, charger_id, direction, action, payload)
      VALUES (?, ?, 'OUT', ?, ?)
    `).run(uuidv4(), ws.chargerId, action, JSON.stringify(payload));

    resolve({ status: 'Sent', messageId: uniqueId });
  });
}
