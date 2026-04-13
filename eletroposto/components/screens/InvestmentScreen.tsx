import React, { useState } from 'react';
import { InvestmentCalculator } from '../InvestmentCalculator';
import { Play } from 'lucide-react';
import { ApplePresentation } from '../ApplePresentation';

interface InvestmentScreenProps {
  user?: any;
  isGuest?: boolean;
  onNavigate?: (tab: string) => void;
}

export const InvestmentScreen: React.FC<InvestmentScreenProps> = ({ user, isGuest, onNavigate }) => {
  const [showPresentation, setShowPresentation] = useState(false);

  return (
    <div className="w-full animate-fade-in-up">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <img 
              src="https://res.cloudinary.com/ddtpuucfi/image/upload/v1776090873/CHARGE_4_dif40t.png" 
              alt="Fotus Charge" 
              className="h-24 md:h-32 object-contain mb-2" 
            />
            <p className="text-slate-500 mt-1 text-lg">Simule o retorno financeiro e custos de implementação do seu projeto.</p>
          </div>
        </div>
        <button 
          onClick={() => setShowPresentation(true)}
          className="flex items-center gap-2 px-6 py-3 bg-black hover:bg-slate-800 text-white rounded-full font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 shrink-0"
        >
          <Play size={18} fill="currentColor" />
          Apresentação da Plataforma
        </button>
      </div>
      
      <div className="w-full">
        <InvestmentCalculator user={user} isGuest={isGuest} onNavigate={onNavigate} />
      </div>

      {showPresentation && (
        <ApplePresentation onClose={() => setShowPresentation(false)} />
      )}
    </div>
  );
};
