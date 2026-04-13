import React from 'react';
import { ChargingTimeCalculator } from '../ChargingTimeCalculator';

export const ChargingScreen: React.FC = () => {
  return (
    <div className="w-full animate-fade-in-up">
      <div className="mb-8 flex items-center gap-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-slate-50 transition-colors text-slate-500 shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Simulação de Carregamento</h2>
          <p className="text-slate-500 mt-1">Calcule o tempo estimado de recarga para diferentes veículos e potências.</p>
        </div>
      </div>
      
      <div className="w-full">
        <ChargingTimeCalculator />
      </div>
    </div>
  );
};
