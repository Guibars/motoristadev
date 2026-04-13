import React, { useState } from 'react';
import { Activity, Power, RefreshCw, Terminal, Wifi, WifiOff, AlertTriangle, CheckCircle2 } from 'lucide-react';

const PUMPS = [
  { id: 'BMB-001', name: 'Shopping Praia da Costa', status: 'Online', internet: 'Stable', firmware: 'v1.2.4', lastPing: '2s ago', logs: ['BootNotification', 'Heartbeat', 'StatusNotification'] },
  { id: 'BMB-002', name: 'Hospital Praia da Costa', status: 'Online', internet: 'Weak', firmware: 'v1.2.4', lastPing: '15s ago', logs: ['Heartbeat', 'MeterValues'] },
  { id: 'BMB-003', name: 'Supermercado Perim', status: 'Offline', internet: 'Disconnected', firmware: 'v1.2.3', lastPing: '2h ago', logs: ['Connection Lost', 'Timeout'] },
  { id: 'BMB-004', name: 'Boulevard Shopping', status: 'Online', internet: 'Stable', firmware: 'v1.2.5', lastPing: '1s ago', logs: ['StartTransaction', 'MeterValues'] },
];

export const PumpControlScreen: React.FC = () => {
  const [selectedPump, setSelectedPump] = useState<typeof PUMPS[0] | null>(null);

  const handleAction = (action: string, pumpId: string) => {
    alert(`Ação '${action}' enviada para a bomba ${pumpId}.`);
  };

  return (
    <div className="space-y-6 animate-fade-in-up h-full flex flex-col">
      <div className="mb-6 flex items-center gap-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-slate-50 transition-colors text-slate-500 shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Ativação e Controle de Bombas</h2>
          <p className="text-slate-500 mt-1">Gerenciamento remoto, suporte e logs da rede Fotus</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Pump List */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-bold text-slate-800">Bombas Vinculadas</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
            {PUMPS.map((pump) => (
              <button
                key={pump.id}
                onClick={() => setSelectedPump(pump)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedPump?.id === pump.id 
                    ? 'border-brandblue bg-blue-50 shadow-sm' 
                    : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-800">{pump.id}</span>
                  {pump.status === 'Online' ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-md">
                      <CheckCircle2 size={12} /> Online
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-bold text-rose-600 bg-rose-100 px-2 py-1 rounded-md">
                      <AlertTriangle size={12} /> Offline
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 truncate">{pump.name}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    {pump.internet === 'Disconnected' ? <WifiOff size={12} className="text-rose-500" /> : <Wifi size={12} className={pump.internet === 'Weak' ? 'text-amber-500' : 'text-emerald-500'} />}
                    {pump.internet}
                  </span>
                  <span className="flex items-center gap-1">
                    <Activity size={12} /> {pump.lastPing}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Pump Details & Controls */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          {selectedPump ? (
            <>
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedPump.name}</h3>
                  <p className="text-sm text-slate-500">ID: {selectedPump.id} | Firmware: {selectedPump.firmware}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleAction('Soft Reset', selectedPump.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-bold transition-colors shadow-sm"
                  >
                    <RefreshCw size={16} /> Reiniciar
                  </button>
                  <button 
                    onClick={() => handleAction(selectedPump.status === 'Online' ? 'Desativar' : 'Ativar', selectedPump.id)}
                    className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-bold transition-colors shadow-sm ${
                      selectedPump.status === 'Online' 
                        ? 'bg-white border-rose-200 text-rose-600 hover:bg-rose-50' 
                        : 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    <Power size={16} /> {selectedPump.status === 'Online' ? 'Desativar Bomba' : 'Ativar Bomba'}
                  </button>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
                
                {/* Diagnostics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Conexão</p>
                    <p className={`font-bold ${selectedPump.internet === 'Disconnected' ? 'text-rose-600' : 'text-emerald-600'}`}>{selectedPump.internet}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Último Ping</p>
                    <p className="font-bold text-slate-800">{selectedPump.lastPing}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Tensão (V)</p>
                    <p className="font-bold text-slate-800">220V</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Temperatura</p>
                    <p className="font-bold text-slate-800">35°C</p>
                  </div>
                </div>

                {/* Logs Terminal */}
                <div className="flex-1 flex flex-col min-h-[300px]">
                  <div className="flex items-center gap-2 mb-3">
                    <Terminal size={18} className="text-slate-500" />
                    <h4 className="font-bold text-slate-800">Logs do Sistema</h4>
                  </div>
                  <div className="flex-1 bg-slate-900 rounded-xl p-4 font-mono text-sm text-emerald-400 overflow-y-auto custom-scrollbar shadow-inner">
                    <div className="space-y-2">
                      <p className="text-slate-500">[{new Date().toISOString()}] Conectando ao terminal da bomba {selectedPump.id}...</p>
                      <p className="text-slate-500">[{new Date().toISOString()}] Conexão estabelecida.</p>
                      {selectedPump.logs.map((log, index) => (
                        <p key={index}>[{new Date().toISOString()}] {log}</p>
                      ))}
                      <p className="animate-pulse">_</p>
                    </div>
                  </div>
                </div>

              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
              <Activity size={48} className="mb-4 opacity-50" />
              <p className="text-lg font-medium text-slate-600">Nenhuma bomba selecionada</p>
              <p className="text-sm mt-2">Selecione uma bomba na lista ao lado para visualizar detalhes, logs e controles.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
