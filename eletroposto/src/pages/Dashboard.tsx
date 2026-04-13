import React, { useState } from 'react';
import { Users, Mail, Phone, MapPin, Send, Filter, Search, MoreVertical } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const mockClients = [
  { id: 1, name: 'João Silva', email: 'joao.silva@email.com', phone: '(11) 98765-4321', location: 'São Paulo, SP', coords: [-23.5505, -46.6333], status: 'Ativo', lastCharge: 'Hoje, 08:30', totalCharges: 45 },
  { id: 2, name: 'Maria Oliveira', email: 'maria.o@email.com', phone: '(21) 99876-5432', location: 'Rio de Janeiro, RJ', coords: [-22.9068, -43.1729], status: 'Ativo', lastCharge: 'Ontem, 18:15', totalCharges: 12 },
  { id: 3, name: 'Carlos Santos', email: 'carlos.santos@email.com', phone: '(31) 97654-3210', location: 'Belo Horizonte, MG', coords: [-19.9167, -43.9345], status: 'Inativo', lastCharge: 'Há 15 dias', totalCharges: 3 },
  { id: 4, name: 'Ana Costa', email: 'ana.costa@email.com', phone: '(41) 98888-7777', location: 'Curitiba, PR', coords: [-25.4284, -49.2733], status: 'Ativo', lastCharge: 'Hoje, 12:00', totalCharges: 89 },
  { id: 5, name: 'Pedro Almeida', email: 'pedro.almeida@email.com', phone: '(51) 99999-8888', location: 'Porto Alegre, RS', coords: [-30.0346, -51.2177], status: 'Ativo', lastCharge: 'Há 2 dias', totalCharges: 24 },
];

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Rede de Clientes</h1>
          <p className="text-slate-500 mt-1">Gestão de usuários, localização e campanhas de marketing.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-fotusorange text-white rounded-xl hover:bg-fotusorange/90 transition-all font-bold shadow-sm">
          <Send size={18} />
          Nova Campanha
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-3 glass-panel p-2 h-[400px] rounded-2xl overflow-hidden relative z-0">
          <MapContainer center={[-23.5505, -46.6333]} zoom={5} style={{ height: '100%', width: '100%', borderRadius: '1rem' }}>
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            {mockClients.map(client => (
              <Marker key={client.id} position={client.coords as [number, number]}>
                <Popup className="rounded-xl">
                  <div className="p-1">
                    <h3 className="font-bold text-slate-800">{client.name}</h3>
                    <p className="text-xs text-slate-500">{client.location}</p>
                    <div className="mt-2 pt-2 border-t border-slate-100">
                      <p className="text-xs"><strong>Recargas:</strong> {client.totalCharges}</p>
                      <p className="text-xs"><strong>Última:</strong> {client.lastCharge}</p>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Client List Section */}
        <div className="lg:col-span-3 glass-panel p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">Lista de Clientes</h2>
            <div className="flex gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Buscar cliente..." 
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white/50 dark:bg-slate-800/50 text-sm focus:ring-2 focus:ring-fotusorange focus:border-transparent transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <Filter size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 font-bold">Cliente</th>
                  <th className="pb-3 font-bold">Contato</th>
                  <th className="pb-3 font-bold">Localização</th>
                  <th className="pb-3 font-bold">Status</th>
                  <th className="pb-3 font-bold">Atividade</th>
                  <th className="pb-3 font-bold text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {mockClients.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map((client) => (
                  <tr key={client.id} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-fotusorange/10 text-fotusorange flex items-center justify-center font-bold">
                          {client.name.charAt(0)}
                        </div>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{client.name}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex flex-col gap-1 text-slate-600 dark:text-slate-400">
                        <div className="flex items-center gap-1.5"><Mail size={14} /> {client.email}</div>
                        <div className="flex items-center gap-1.5"><Phone size={14} /> {client.phone}</div>
                      </div>
                    </td>
                    <td className="py-4 text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-1.5"><MapPin size={14} /> {client.location}</div>
                    </td>
                    <td className="py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        client.status === 'Ativo' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                      }`}>
                        {client.status}
                      </span>
                    </td>
                    <td className="py-4 text-slate-600 dark:text-slate-400">
                      <div className="flex flex-col">
                        <span>{client.totalCharges} recargas</span>
                        <span className="text-xs text-slate-400">Última: {client.lastCharge}</span>
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <button className="p-1.5 text-slate-400 hover:text-fotusorange transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
