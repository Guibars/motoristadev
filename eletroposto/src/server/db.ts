import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'ocpp.db');
const db = new Database(dbPath);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS chargers (
    id TEXT PRIMARY KEY,
    charge_point_id TEXT UNIQUE NOT NULL,
    nome TEXT,
    fabricante TEXT,
    modelo TEXT,
    protocolo_ocpp TEXT DEFAULT '1.6J',
    status TEXT DEFAULT 'Offline',
    ultimo_heartbeat DATETIME,
    localizacao TEXT,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS connectors (
    id TEXT PRIMARY KEY,
    charger_id TEXT NOT NULL,
    connector_number INTEGER NOT NULL,
    status TEXT DEFAULT 'Available',
    max_power_kw REAL,
    FOREIGN KEY (charger_id) REFERENCES chargers(id) ON DELETE CASCADE,
    UNIQUE(charger_id, connector_number)
  );

  CREATE TABLE IF NOT EXISTS charging_sessions (
    id TEXT PRIMARY KEY,
    charger_id TEXT NOT NULL,
    connector_id TEXT NOT NULL,
    user_id TEXT,
    transaction_id INTEGER UNIQUE,
    started_at DATETIME NOT NULL,
    ended_at DATETIME,
    energy_kwh REAL DEFAULT 0,
    duration_minutes INTEGER DEFAULT 0,
    price_total REAL DEFAULT 0,
    status TEXT DEFAULT 'Charging',
    FOREIGN KEY (charger_id) REFERENCES chargers(id) ON DELETE CASCADE,
    FOREIGN KEY (connector_id) REFERENCES connectors(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS meter_values (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL,
    timestamp DATETIME NOT NULL,
    voltage REAL,
    current REAL,
    power REAL,
    energy_wh REAL,
    FOREIGN KEY (session_id) REFERENCES charging_sessions(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS ocpp_logs (
    id TEXT PRIMARY KEY,
    charger_id TEXT NOT NULL,
    direction TEXT NOT NULL, -- 'IN' or 'OUT'
    action TEXT NOT NULL,
    payload TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (charger_id) REFERENCES chargers(id) ON DELETE CASCADE
  );
`);

// Seed mock data if database is empty
const checkChargers = db.prepare('SELECT COUNT(*) as count FROM chargers').get() as { count: number };
if (checkChargers.count === 0) {
  console.log('Seeding mock data for presentation...');
  
  const insertCharger = db.prepare(`
    INSERT INTO chargers (id, charge_point_id, nome, fabricante, modelo, status, ultimo_heartbeat)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  const insertConnector = db.prepare(`
    INSERT INTO connectors (id, charger_id, connector_number, status, max_power_kw)
    VALUES (?, ?, ?, ?, ?)
  `);

  const insertSession = db.prepare(`
    INSERT INTO charging_sessions (id, charger_id, connector_id, transaction_id, started_at, energy_kwh, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertLog = db.prepare(`
    INSERT INTO ocpp_logs (id, charger_id, direction, action, payload, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const now = new Date().toISOString();
  const past = new Date(Date.now() - 3600000).toISOString(); // 1 hour ago

  // Charger 1
  insertCharger.run('c1', 'CP-001', 'Estação Shopping', 'WEG', 'WEMOB-Station', 'Online', now);
  insertConnector.run('conn1_1', 'c1', 1, 'Charging', 22);
  insertConnector.run('conn1_2', 'c1', 2, 'Available', 22);
  insertSession.run('sess1', 'c1', 'conn1_1', 1001, past, 15.5, 'Charging');
  insertLog.run('log1', 'c1', 'IN', 'Heartbeat', '{}', now);
  insertLog.run('log2', 'c1', 'IN', 'MeterValues', '{"connectorId":1,"meterValue":[{"timestamp":"'+now+'","sampledValue":[{"value":"15500","context":"Sample.Periodic","format":"Raw","measurand":"Energy.Active.Import.Register","location":"Outlet","unit":"Wh"}]}]}', now);

  // Charger 2
  insertCharger.run('c2', 'CP-002', 'Estação Centro', 'ABB', 'Terra AC', 'Online', now);
  insertConnector.run('conn2_1', 'c2', 1, 'Available', 7.4);
  insertLog.run('log3', 'c2', 'IN', 'Heartbeat', '{}', now);

  // Charger 3
  insertCharger.run('c3', 'CP-003', 'Estação Rodovia', 'Tupinamba', 'Fast Charge', 'Offline', past);
  insertConnector.run('conn3_1', 'c3', 1, 'Unavailable', 50);
  insertConnector.run('conn3_2', 'c3', 2, 'Unavailable', 50);
  insertLog.run('log4', 'c3', 'IN', 'StatusNotification', '{"connectorId":1,"errorCode":"NoError","info":"","status":"Unavailable","timestamp":"'+past+'","vendorId":"","vendorErrorCode":""}', past);
}

export default db;
