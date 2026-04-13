import React, { useState } from 'react';
import { Power, Activity, Zap, Clock, FileText, AlertCircle } from 'lucide-react';

const MY_PUMPS = [
  { id: 'INT-001', name: 'Condomínio Reserva', status: 'Online', consumption: 450, generated: 500, sales: 1200, lastActive: 'Agora' },
  { id: 'INT-002', name: 'Posto Ipiranga Centro', status: 'Online', consumption: 1200, generated: 1300, sales: 3500, lastActive: '5 min atrás' },
  { id: 'INT-003', name: 'Shopping Vila Velha', status: 'Offline', consumption: 0, generated: 0, sales: 0, lastActive: 'Ontem' },
];

export const IntegratorPumpsScreen: React.FC = () => {
  const [selectedPump, setSelectedPump] = useState<typeof MY_PUMPS[0] | null>(null);

  const handleTogglePump = (pumpId: string, currentStatus: string) => {
    alert(`Comando para ${currentStatus === 'Online' ? 'desativar' : 'reativar'} a bomba ${pumpId} enviado.`);
  };

  const handleViewLogs = (pumpId: string) => {
    alert(`Abrindo logs da bomba ${pumpId}...`);
  };

  return (
    <div className="space-y-6 animate-fade-in-up h-full flex flex-col">
      <div className="mb-6 flex items-center gap-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-slate-50 transition-colors text-slate-500 shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Minhas Bombas</h2>
          <p className="text-slate-500 mt-1">Visão geral, controle e métricas dos seus equipamentos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Pump List */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Equipamentos</h3>
            <span className="bg-brandblue text-white text-xs font-bold px-2 py-1 rounded-full">{MY_PUMPS.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
            {MY_PUMPS.map((pump) => (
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
                  <span className="font-bold text-slate-800">{pump.name}</span>
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${pump.status === 'Online' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                </div>
                <p className="text-sm text-slate-500 font-mono">{pump.id}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Pump Details */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          {selectedPump ? (
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-bold text-slate-800">{selectedPump.name}</h3>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      selectedPump.status === 'Online' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {selectedPump.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 font-mono">{selectedPump.id}</p>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleViewLogs(selectedPump.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-bold transition-colors shadow-sm"
                  >
                    <FileText size={16} /> Ver Logs
                  </button>
                  <button 
                    onClick={() => handleTogglePump(selectedPump.id, selectedPump.status)}
                    className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-bold transition-colors shadow-sm ${
                      selectedPump.status === 'Online' 
                        ? 'bg-white border-rose-200 text-rose-600 hover:bg-rose-50' 
                        : 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    <Power size={16} /> {selectedPump.status === 'Online' ? 'Desativar' : 'Reativar'}
                  </button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-brandblue flex items-center justify-center shrink-0">
                    <Zap size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Consumo Total</p>
                    <p className="text-2xl font-bold text-slate-800">{selectedPump.consumption} <span className="text-base font-medium text-slate-500">kWh</span></p>
                  </div>
                </div>

                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <Activity size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Geração Estimada</p>
                    <p className="text-2xl font-bold text-slate-800">{selectedPump.generated} <span className="text-base font-medium text-slate-500">kWh</span></p>
                  </div>
                </div>

                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <span className="font-bold text-lg">R$</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Vendas (Receita)</p>
                    <p className="text-2xl font-bold text-slate-800">R$ {selectedPump.sales.toLocaleString()}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Última Atividade</p>
                    <p className="text-lg font-bold text-slate-800 mt-1">{selectedPump.lastActive}</p>
                  </div>
                </div>
              </div>
              
              {/* Status Banner */}
              {selectedPump.status === 'Offline' && (
                <div className="mx-6 mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-rose-700">
                  <AlertCircle size={20} className="shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">Atenção: Equipamento Offline</h4>
                    <p className="text-sm mt-1 opacity-90">Este equipamento não está se comunicando com a rede. Verifique a conexão de internet local ou os logs para mais detalhes.</p>
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
              <Zap size={48} className="mb-4 opacity-50" />
              <p className="text-lg font-medium text-slate-600">Nenhum equipamento selecionado</p>
              <p className="text-sm mt-2">Selecione uma bomba na lista para visualizar suas métricas e controles.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
