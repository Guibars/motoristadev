import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Zap, Clock, DollarSign, Activity, X } from 'lucide-react';

// Fix for default marker icons in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const VILA_VELHA_CENTER: [number, number] = [-20.3477818, -40.2949184];

const CHARGERS = [
  { id: 1, name: 'Shopping Praia da Costa', coords: [-20.3345, -40.2856] as [number, number], status: 'Online', uptime: '99.8%', kwhSold: 12500, revenue: 25000, model: 'Beny 22kW AC' },
  { id: 2, name: 'Hospital Praia da Costa', coords: [-20.3389, -40.2887] as [number, number], status: 'Online', uptime: '99.5%', kwhSold: 8400, revenue: 16800, model: 'Beny 11kW AC' },
  { id: 3, name: 'Supermercado Perim', coords: [-20.3412, -40.2934] as [number, number], status: 'Offline', uptime: '85.2%', kwhSold: 4200, revenue: 8400, model: 'Beny 22kW AC' },
  { id: 4, name: 'Boulevard Shopping', coords: [-20.3654, -40.3123] as [number, number], status: 'Online', uptime: '99.9%', kwhSold: 18000, revenue: 36000, model: 'Beny 60kW DC' },
  { id: 5, name: 'Prefeitura de Vila Velha', coords: [-20.3387, -40.3056] as [number, number], status: 'Online', uptime: '98.5%', kwhSold: 6500, revenue: 13000, model: 'Beny 7.4kW AC' },
];

export const MapFotusScreen: React.FC = () => {
  const [selectedCharger, setSelectedCharger] = useState<typeof CHARGERS[0] | null>(null);

  return (
    <div className="space-y-6 animate-fade-in-up h-full flex flex-col relative">
      <div className="mb-6 flex items-center gap-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-slate-50 transition-colors text-slate-500 shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Rede Instalada Fotus</h2>
          <p className="text-slate-500 mt-1">Mapa interativo de carregadores Beny no Espírito Santo</p>
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm relative min-h-[600px] flex">
        {/* Map Area */}
        <div className={`flex-1 transition-all duration-300 ${selectedCharger ? 'mr-80' : ''}`}>
          <MapContainer 
            center={VILA_VELHA_CENTER} 
            zoom={13} 
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            {CHARGERS.map((charger) => (
              <Marker
                key={charger.id}
                position={charger.coords}
                eventHandlers={{
                  click: () => setSelectedCharger(charger),
                }}
              >
                <Popup>
                  <div className="font-bold text-slate-800">{charger.name}</div>
                  <div className="text-xs text-slate-500">{charger.model}</div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Side Panel */}
        <div 
          className={`absolute top-0 right-0 h-full w-80 bg-white border-l border-slate-200 shadow-xl transform transition-transform duration-300 ease-in-out z-[1000] ${
            selectedCharger ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {selectedCharger && (
            <div className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{selectedCharger.name}</h3>
                  <p className="text-sm text-slate-500">{selectedCharger.model}</p>
                </div>
                <button 
                  onClick={() => setSelectedCharger(null)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 flex-1">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedCharger.status === 'Online' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                    <Activity size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Status</p>
                    <p className={`font-bold ${selectedCharger.status === 'Online' ? 'text-emerald-600' : 'text-rose-600'}`}>{selectedCharger.status}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-brandblue flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Uptime</p>
                    <p className="font-bold text-slate-800">{selectedCharger.uptime}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Energia Vendida</p>
                    <p className="font-bold text-slate-800">{selectedCharger.kwhSold.toLocaleString()} kWh</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <DollarSign size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Receita Gerada</p>
                    <p className="font-bold text-slate-800">R$ {selectedCharger.revenue.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <button className="w-full bg-brandblue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-sm">
                  Ver Detalhes Completos
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
