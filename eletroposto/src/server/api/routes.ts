import { Router } from 'express';
import db from '../db.js';
import { sendRemoteCommand } from '../ocpp/server.js';

const router = Router();

// Dashboard Stats
router.get('/dashboard-stats', (req, res) => {
  try {
    const chargersStats = db.prepare(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'Online' THEN 1 ELSE 0 END) as online,
        SUM(CASE WHEN status = 'Offline' THEN 1 ELSE 0 END) as offline
      FROM chargers
    `).get() as any;

    const connectorsStats = db.prepare(`
      SELECT COUNT(*) as available FROM connectors WHERE status = 'Available'
    `).get() as any;

    const activeSessions = db.prepare(`
      SELECT COUNT(*) as active FROM charging_sessions WHERE status = 'Charging'
    `).get() as any;

    const totalEnergy = db.prepare(`
      SELECT SUM(energy_kwh) as total FROM charging_sessions
    `).get() as any;

    res.json({
      chargers: {
        total: chargersStats?.total || 0,
        online: chargersStats?.online || 0,
        offline: chargersStats?.offline || 0
      },
      connectors: {
        available: connectorsStats?.available || 0
      },
      sessions: {
        active: activeSessions?.active || 0,
        totalEnergy: totalEnergy?.total || 0
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Global Events
router.get('/ocpp-logs', (req, res) => {
  try {
    const logs = db.prepare(`
      SELECT l.*, c.charge_point_id 
      FROM ocpp_logs l
      JOIN chargers c ON l.charger_id = c.id
      ORDER BY l.created_at DESC LIMIT 50
    `).all();
    res.json(logs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Chargers
router.get('/chargers', (req, res) => {
  const chargers = db.prepare('SELECT * FROM chargers').all();
  res.json(chargers);
});

router.get('/chargers/:id', (req, res) => {
  const charger = db.prepare('SELECT * FROM chargers WHERE id = ?').get(req.params.id) as any;
  if (!charger) return res.status(404).json({ error: 'Charger not found' });
  
  const connectors = db.prepare('SELECT * FROM connectors WHERE charger_id = ?').all(req.params.id);
  res.json({ ...charger, connectors });
});

router.get('/chargers/:id/status', (req, res) => {
  const charger = db.prepare('SELECT status, ultimo_heartbeat FROM chargers WHERE id = ?').get(req.params.id);
  if (!charger) return res.status(404).json({ error: 'Charger not found' });
  res.json(charger);
});

// Remote Commands
router.post('/chargers/:id/remote-start', async (req, res) => {
  const charger = db.prepare('SELECT charge_point_id FROM chargers WHERE id = ?').get(req.params.id) as any;
  if (!charger) return res.status(404).json({ error: 'Charger not found' });

  try {
    const result = await sendRemoteCommand(charger.charge_point_id, 'RemoteStartTransaction', {
      connectorId: req.body.connectorId || 1,
      idTag: req.body.idTag || 'REMOTE_START'
    });
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/chargers/:id/remote-stop', async (req, res) => {
  const charger = db.prepare('SELECT charge_point_id FROM chargers WHERE id = ?').get(req.params.id) as any;
  if (!charger) return res.status(404).json({ error: 'Charger not found' });

  try {
    const result = await sendRemoteCommand(charger.charge_point_id, 'RemoteStopTransaction', {
      transactionId: req.body.transactionId
    });
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/chargers/:id/reset', async (req, res) => {
  const charger = db.prepare('SELECT charge_point_id FROM chargers WHERE id = ?').get(req.params.id) as any;
  if (!charger) return res.status(404).json({ error: 'Charger not found' });

  try {
    const result = await sendRemoteCommand(charger.charge_point_id, 'Reset', {
      type: req.body.type || 'Soft'
    });
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Sessions
router.get('/sessions', (req, res) => {
  const sessions = db.prepare(`
    SELECT cs.*, c.nome as charger_name, c.charge_point_id
    FROM charging_sessions cs
    JOIN chargers c ON cs.charger_id = c.id
    ORDER BY cs.started_at DESC
  `).all();
  res.json(sessions);
});

router.get('/sessions/:id', (req, res) => {
  const session = db.prepare('SELECT * FROM charging_sessions WHERE id = ?').get(req.params.id) as any;
  if (!session) return res.status(404).json({ error: 'Session not found' });
  
  const meterValues = db.prepare('SELECT * FROM meter_values WHERE session_id = ? ORDER BY timestamp ASC').all(req.params.id);
  res.json({ ...session, meterValues });
});

// Logs
router.get('/logs/:chargerId', (req, res) => {
  const logs = db.prepare('SELECT * FROM ocpp_logs WHERE charger_id = ? ORDER BY created_at DESC LIMIT 100').all(req.params.chargerId);
  res.json(logs);
});

export default router;
