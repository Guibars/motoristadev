import React from 'react';
import { Zap, Car, Save, Map, Settings, User, CreditCard, Activity, Lightbulb } from 'lucide-react';

interface SidebarProps {
  activeSite: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSite, activeTab, setActiveTab }) => {
  
  const getNavItems = () => {
    switch (activeSite) {
      case 'site1':
        return [
          { id: 'investment', icon: Zap, label: 'Fotus Charge' },
          { id: 'insights', icon: Lightbulb, label: 'Insights' },
          { id: 'charging', icon: Car, label: 'Carregamento' },
          { id: 'market_opportunities', icon: Map, label: 'Oportunidades Mercado' },
          { id: 'saved', icon: Save, label: 'Propostas' },
        ];
      case 'site2':
        return [
          { id: 'ocpp_fotus', icon: Activity, label: 'Gestão OCPP' },
          { id: 'map_fotus', icon: Map, label: 'Ver Rede Instalada' },
          { id: 'pump_control', icon: Settings, label: 'Ativação e Controle de Bombas' },
        ];
      case 'site3':
        return [
          { id: 'integrator_pumps', icon: Zap, label: 'Minhas Bombas' },
          { id: 'integrator_profile', icon: User, label: 'Perfil' },
          { id: 'ocpp_integrator', icon: Activity, label: 'Gestão OCPP' },
        ];
      case 'site4':
        return [
          { id: 'client_charge', icon: CreditCard, label: 'Carregar' },
          { id: 'client_profile', icon: User, label: 'Perfil' },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <nav className="flex flex-col gap-4 w-full px-4 items-center">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ease-out group relative hover:scale-125 hover:z-50 hover:mx-2 ${
              isActive 
                ? 'bg-fotusorange/10 text-fotusorange' 
                : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
            title={item.label}
          >
            <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'opacity-100 scale-110' : 'opacity-80 group-hover:opacity-100'}`} />
            
            {/* Tooltip */}
            <span className="absolute left-16 bg-slate-800 text-white text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
