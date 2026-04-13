import React from 'react';
import { DollarSign, TrendingUp, Zap, Activity, Download } from 'lucide-react';

export const IntegratorProfileScreen: React.FC = () => {
  const metrics = {
    totalRevenue: 4700,
    totalGenerated: 1800,
    totalConsumption: 1650,
    activePumps: 2,
    totalPumps: 3
  };

  return (
    <div className="space-y-6 animate-fade-in-up h-full flex flex-col">
      <div className="mb-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-slate-50 transition-colors text-slate-500 shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div>
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Meu Perfil e Receitas</h2>
            <p className="text-slate-500 mt-1">Acompanhamento financeiro e desempenho da sua rede</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-brandblue hover:bg-blue-700 text-white rounded-lg text-sm font-bold transition-colors shadow-sm">
          <Download size={16} /> Exportar Relatório
        </button>
      </div>

      {/* Top Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <DollarSign size={24} />
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md flex items-center gap-1">
              <TrendingUp size={12} /> +12%
            </span>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Receita Total</p>
            <p className="text-3xl font-bold text-slate-800">R$ {metrics.totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-brandblue flex items-center justify-center">
              <Activity size={24} />
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md flex items-center gap-1">
              <TrendingUp size={12} /> +5%
            </span>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Energia Gerada</p>
            <p className="text-3xl font-bold text-slate-800">{metrics.totalGenerated.toLocaleString()} <span className="text-lg font-medium text-slate-500">kWh</span></p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
              <Zap size={24} />
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Consumo Registrado</p>
            <p className="text-3xl font-bold text-slate-800">{metrics.totalConsumption.toLocaleString()} <span className="text-lg font-medium text-slate-500">kWh</span></p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Activity size={24} />
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Bombas Ativas</p>
            <p className="text-3xl font-bold text-slate-800">{metrics.activePumps} <span className="text-lg font-medium text-slate-500">/ {metrics.totalPumps}</span></p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[400px]">
        
        {/* Revenue Chart Placeholder */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-6">Evolução da Receita (Últimos 6 meses)</h3>
          <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-400">
            <div className="text-center">
              <TrendingUp size={48} className="mx-auto mb-4 opacity-50" />
              <p className="font-medium">Gráfico de Receita</p>
              <p className="text-sm">Os dados visuais estarão disponíveis em breve.</p>
            </div>
          </div>
        </div>

        {/* Financial Controls */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-6">Controle Financeiro</h3>
          
          <div className="space-y-4 flex-1">
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Saldo Disponível para Saque</p>
              <p className="text-2xl font-bold text-emerald-600">R$ 3.250,00</p>
              <button className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                Solicitar Saque
              </button>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Próximo Repasse</p>
              <p className="text-lg font-bold text-slate-800">05/04/2026</p>
              <p className="text-sm text-slate-500 mt-1">Valor estimado: R$ 1.450,00</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tarifa Média Aplicada</p>
              <p className="text-lg font-bold text-slate-800">R$ 2,15 / kWh</p>
              <button className="mt-3 text-brandblue hover:text-blue-700 text-sm font-bold transition-colors">
                Alterar Tarifas
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
