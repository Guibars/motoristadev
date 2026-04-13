import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BatteryCharging, Power, RefreshCw, Zap, Settings2, Activity, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { fetchApi } from '../api';

interface Charger {
  id: string;
  charge_point_id: string;
  nome: string;
  fabricante: string;
  modelo: string;
  status: string;
  ultimo_heartbeat: string;
  connectors?: Connector[];
}

interface Connector {
  id: string;
  connector_number: number;
  status: string;
}

export default function Chargers() {
  const [chargers, setChargers] = useState<Charger[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setError(null);
      const chargersData = await fetchApi('/api/chargers');
      
      const chargersWithConnectors = await Promise.all(
        chargersData.map(async (c: Charger) => {
          try {
            const data = await fetchApi(`/api/chargers/${c.id}`);
            return data;
          } catch (e) {
            return c;
          }
        })
      );

      setChargers(chargersWithConnectors);
    } catch (error) {
      console.error('Error fetching chargers:', error);
      setError('Falha ao conectar com a API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-full text-slate-500">Carregando...</div>;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-red-500 py-12">
        <Power className="w-12 h-12 mb-4 text-red-400" />
        <p className="text-lg font-medium">{error}</p>
        <button 
          onClick={fetchData} 
          className="mt-4 px-4 py-2 bg-fotusorange text-white rounded-xl hover:bg-fotusorange/90 transition-colors font-bold"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (chargers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 py-12">
        <Zap className="w-12 h-12 mb-4 text-slate-400" />
        <p className="text-lg font-medium">Nenhum carregador encontrado</p>
        <button 
          onClick={fetchData} 
          className="mt-4 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors font-bold shadow-sm"
        >
          Atualizar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Carregadores</h1>
          <p className="text-slate-500 mt-1">Gestão e monitoramento dos eletropostos em tempo real.</p>
        </div>
        <button 
          onClick={fetchData}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-bold text-slate-700 dark:text-slate-300 transition-all shadow-sm"
        >
          <RefreshCw size={16} />
          Atualizar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {chargers.map((charger) => (
          <div key={charger.id} className="glass-panel p-6 flex flex-col relative overflow-hidden group">
            {/* Status Indicator */}
            <div className={`absolute top-0 left-0 w-1 h-full ${
              charger.status === 'Online' ? 'bg-emerald-500' :
              charger.status === 'Charging' ? 'bg-blue-500' :
              'bg-slate-400'
            }`} />

            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">{charger.nome}</h3>
                <p className="text-sm text-slate-500 font-mono mt-1">{charger.charge_point_id}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                charger.status === 'Online' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' :
                charger.status === 'Charging' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' :
                'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
              }`}>
                {charger.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3">
                <span className="text-xs text-slate-500 uppercase font-bold block mb-1">Fabricante</span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{charger.fabricante}</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3">
                <span className="text-xs text-slate-500 uppercase font-bold block mb-1">Modelo</span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{charger.modelo}</span>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Conectores</h4>
              <div className="space-y-2">
                {charger.connectors && charger.connectors.length > 0 ? (
                  charger.connectors.map(conn => (
                    <div key={conn.id} className="flex justify-between items-center p-2 border border-slate-100 dark:border-slate-700/50 rounded-lg bg-white/50 dark:bg-slate-800/20">
                      <div className="flex items-center gap-2">
                        <Zap size={14} className="text-slate-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Conector {conn.connector_number}</span>
                      </div>
                      <span className={`text-xs font-bold ${
                        conn.status === 'Available' ? 'text-emerald-600 dark:text-emerald-400' :
                        conn.status === 'Charging' ? 'text-blue-600 dark:text-blue-400' :
                        conn.status === 'Preparing' ? 'text-amber-600 dark:text-amber-400' :
                        'text-slate-500'
                      }`}>
                        {conn.status}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-sm text-slate-500 italic">Nenhum conector reportado</div>
                )}
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Activity size={14} />
                <span>Último ping: {charger.ultimo_heartbeat ? format(new Date(charger.ultimo_heartbeat), 'HH:mm:ss') : 'N/A'}</span>
              </div>
              <Link 
                to={`/chargers/${charger.id}`}
                className="p-2 bg-fotusorange/10 text-fotusorange rounded-lg hover:bg-fotusorange hover:text-white transition-colors"
              >
                <Settings2 size={18} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
