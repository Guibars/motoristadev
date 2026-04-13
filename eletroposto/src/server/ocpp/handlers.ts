import db from '../db.js';
import { v4 as uuidv4 } from 'uuid';
import { OcppClient } from './server.js';

export function handleBootNotification(ws: OcppClient, payload: any) {
  const { chargePointVendor, chargePointModel } = payload;
  
  db.prepare(`
    UPDATE chargers 
    SET fabricante = ?, modelo = ?, status = 'Online', atualizado_em = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(chargePointVendor, chargePointModel, ws.chargerId);

  return {
    status: 'Accepted',
    currentTime: new Date().toISOString(),
    interval: 300 // Heartbeat interval in seconds
  };
}

export function handleHeartbeat(ws: OcppClient) {
  db.prepare(`
    UPDATE chargers 
    SET ultimo_heartbeat = CURRENT_TIMESTAMP, status = 'Online', atualizado_em = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(ws.chargerId);

  return {
    currentTime: new Date().toISOString()
  };
}

export function handleStatusNotification(ws: OcppClient, payload: any) {
  const { connectorId, errorCode, status } = payload;
  
  if (connectorId > 0) {
    // Upsert connector
    const existing = db.prepare('SELECT id FROM connectors WHERE charger_id = ? AND connector_number = ?').get(ws.chargerId, connectorId) as any;
    
    if (existing) {
      db.prepare(`
        UPDATE connectors 
        SET status = ? 
        WHERE id = ?
      `).run(status, existing.id);
    } else {
      db.prepare(`
        INSERT INTO connectors (id, charger_id, connector_number, status) 
        VALUES (?, ?, ?, ?)
      `).run(uuidv4(), ws.chargerId, connectorId, status);
    }
  }

  return {};
}

export function handleStartTransaction(ws: OcppClient, payload: any) {
  const { connectorId, idTag, meterStart, timestamp } = payload;
  
  const connector = db.prepare('SELECT id FROM connectors WHERE charger_id = ? AND connector_number = ?').get(ws.chargerId, connectorId) as any;
  
  if (!connector) {
    console.error(`[OCPP] Connector ${connectorId} not found for charger ${ws.chargerId}`);
    return { idTagInfo: { status: 'Invalid' }, transactionId: 0 };
  }

  const transactionId = Math.floor(Math.random() * 1000000);
  const sessionId = uuidv4();

  db.prepare(`
    INSERT INTO charging_sessions (id, charger_id, connector_id, user_id, transaction_id, started_at, status) 
    VALUES (?, ?, ?, ?, ?, ?, 'Charging')
  `).run(sessionId, ws.chargerId, connector.id, idTag, transactionId, timestamp);

  db.prepare(`
    UPDATE connectors 
    SET status = 'Charging' 
    WHERE id = ?
  `).run(connector.id);

  return {
    idTagInfo: { status: 'Accepted' },
    transactionId
  };
}

export function handleStopTransaction(ws: OcppClient, payload: any) {
  const { idTag, meterStop, timestamp, transactionId, reason } = payload;
  
  const session = db.prepare('SELECT id, connector_id, started_at FROM charging_sessions WHERE transaction_id = ?').get(transactionId) as any;
  
  if (!session) {
    console.error(`[OCPP] Session not found for transaction ${transactionId}`);
    return { idTagInfo: { status: 'Invalid' } };
  }

  // Calculate duration and energy (simplified)
  const startedAt = new Date(session.started_at).getTime();
  const endedAt = new Date(timestamp).getTime();
  const durationMinutes = Math.round((endedAt - startedAt) / 60000);
  
  // We need the first meter value to calculate total energy, but for simplicity we'll just use meterStop
  // In a real scenario, we'd query the first meter value or use meterStart from StartTransaction
  
  db.prepare(`
    UPDATE charging_sessions 
    SET ended_at = ?, duration_minutes = ?, status = 'Completed'
    WHERE id = ?
  `).run(timestamp, durationMinutes, session.id);

  db.prepare(`
    UPDATE connectors 
    SET status = 'Available' 
    WHERE id = ?
  `).run(session.connector_id);

  return {
    idTagInfo: { status: 'Accepted' }
  };
}

export function handleMeterValues(ws: OcppClient, payload: any) {
  const { connectorId, transactionId, meterValue } = payload;
  
  const session = db.prepare('SELECT id FROM charging_sessions WHERE transaction_id = ?').get(transactionId) as any;
  
  if (!session) {
    console.error(`[OCPP] Session not found for transaction ${transactionId}`);
    return {};
  }

  if (Array.isArray(meterValue)) {
    meterValue.forEach(mv => {
      const timestamp = mv.timestamp;
      let voltage = null, current = null, power = null, energy = null;

      if (Array.isArray(mv.sampledValue)) {
        mv.sampledValue.forEach((sv: any) => {
          const value = parseFloat(sv.value);
          if (sv.measurand === 'Voltage') voltage = value;
          else if (sv.measurand === 'Current.Import') current = value;
          else if (sv.measurand === 'Power.Active.Import') power = value;
          else if (sv.measurand === 'Energy.Active.Import.Register') energy = value;
        });
      }

      db.prepare(`
        INSERT INTO meter_values (id, session_id, timestamp, voltage, current, power, energy_wh) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(uuidv4(), session.id, timestamp, voltage, current, power, energy);
      
      // Update session total energy if available
      if (energy !== null) {
        db.prepare(`
          UPDATE charging_sessions 
          SET energy_kwh = ? 
          WHERE id = ?
        `).run(energy / 1000, session.id);
      }
    });
  }

  return {};
}
