import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Zap, Power, Activity, Clock, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { fetchApi } from '../api';

interface ChargerDetails {
  id: string;
  charge_point_id: string;
  nome: string;
  fabricante: string;
  modelo: string;
  status: string;
  ultimo_heartbeat: string;
  connectors: Connector[];
}

interface Connector {
  id: string;
  connector_number: number;
  status: string;
}

interface OcppEvent {
  id: string;
  direction: string;
  action: string;
  payload: string;
  created_at: string;
}

export default function ChargerDetails() {
  const { id } = useParams<{ id: string }>();
  const [charger, setCharger] = useState<ChargerDetails | null>(null);
  const [logs, setLogs] = useState<OcppEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setError(null);
      const [chargerData, logsData] = await Promise.all([
        fetchApi(`/api/chargers/${id}`),
        fetchApi(`/api/logs/${id}`)
      ]);
      
      setCharger(chargerData);
      setLogs(logsData);
    } catch (error) {
      console.error('Error fetching charger details:', error);
      setError('Falha ao conectar com a API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [id]);

  const handleRemoteStart = async (connectorId: number) => {
    try {
      await fetchApi(`/api/chargers/${id}/remote-start`, {
        method: 'POST',
        body: JSON.stringify({ connectorId, idTag: 'ADMIN_START' })
      });
      alert('Comando Remote Start enviado');
    } catch (error) {
      alert('Falha ao enviar comando');
    }
  };

  const handleReset = async () => {
    try {
      await fetchApi(`/api/chargers/${id}/reset`, { method: 'POST' });
      alert('Comando Reset enviado');
    } catch (error) {
      alert('Falha ao enviar comando');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-full">Carregando...</div>;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-red-500 py-12">
        <Power className="w-12 h-12 mb-4 text-red-400" />
        <p className="text-lg font-medium">{error}</p>
        <button 
          onClick={fetchData} 
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (!charger) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/chargers" className="p-2 glass-panel hover:bg-white/60 dark:hover:bg-white/10 transition-colors">
            <ArrowLeft size={20} className="text-slate-600 dark:text-slate-300" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Zap className={`h-6 w-6 ${charger.status === 'Online' ? 'text-emerald-500' : 'text-slate-400'}`} />
            {charger.charge_point_id}
          </h1>
          <span className={`px-3 py-1 inline-flex text-sm leading-5 font-bold uppercase tracking-wider rounded-full ${
            charger.status === 'Online' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 
            charger.status === 'Pending' ? 'bg-fotusorange/10 text-fotusorange dark:text-orange-400' : 
            'bg-red-500/10 text-red-600 dark:text-red-400'
          }`}>
            {charger.status}
          </span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleReset}
            className="px-4 py-2 bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 rounded-xl shadow-sm hover:bg-red-500/20 text-sm font-bold transition-colors"
          >
            Reset (Soft)
          </button>
          <button 
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 glass-panel hover:bg-white/60 dark:hover:bg-white/10 text-sm font-bold text-slate-700 dark:text-slate-300 transition-all"
          >
            <RefreshCw size={16} />
            Atualizar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Info Card */}
        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200/50 dark:border-white/10 pb-2">Informações</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-slate-400 font-medium">Fabricante</dt>
              <dd className="font-bold text-slate-800 dark:text-white">{charger.fabricante || '-'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-slate-400 font-medium">Modelo</dt>
              <dd className="font-bold text-slate-800 dark:text-white">{charger.modelo || '-'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-slate-400 font-medium">Último Heartbeat</dt>
              <dd className="font-bold text-slate-800 dark:text-white">
                {charger.ultimo_heartbeat ? format(new Date(charger.ultimo_heartbeat), 'dd/MM/yyyy HH:mm:ss') : 'Nunca'}
              </dd>
            </div>
          </dl>
        </div>

        {/* Connectors */}
        <div className="lg:col-span-2 glass-panel p-6">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200/50 dark:border-white/10 pb-2">Conectores</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {charger.connectors?.map(conn => (
              <div key={conn.id} className="border border-slate-200/50 dark:border-white/10 rounded-xl p-4 flex flex-col justify-between bg-white/20 dark:bg-white/5">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Power className={`h-5 w-5 ${conn.status === 'Charging' ? 'text-fotusblue dark:text-blue-400' : 'text-slate-400'}`} />
                    <span className="font-bold text-slate-800 dark:text-white">Conector {conn.connector_number}</span>
                  </div>
                  <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                    conn.status === 'Charging' ? 'bg-fotusblue/10 text-fotusblue dark:text-blue-400' :
                    conn.status === 'Available' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                    'bg-slate-500/10 text-slate-600 dark:text-slate-400'
                  }`}>
                    {conn.status}
                  </span>
                </div>
                <div className="flex gap-2 mt-auto">
                  <button 
                    onClick={() => handleRemoteStart(conn.connector_number)}
                    className="flex-1 bg-fotusblue hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-bold transition-colors shadow-sm"
                  >
                    Remote Start
                  </button>
                </div>
              </div>
            ))}
            {(!charger.connectors || charger.connectors.length === 0) && (
              <div className="col-span-2 text-center py-8 text-slate-500 dark:text-slate-400 font-medium">
                Nenhum conector reportado por este carregador.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Logs Timeline */}
      <div className="glass-panel overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200/50 dark:border-white/10">
          <h3 className="text-lg font-bold leading-6 text-slate-800 dark:text-white flex items-center gap-2">
            <Activity className="h-5 w-5 text-slate-400" />
            Linha do Tempo (Logs OCPP)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200/50 dark:divide-white/10">
            <thead className="bg-slate-50/50 dark:bg-slate-800/50 backdrop-blur-sm">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Data/Hora</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Direção</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Ação</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Payload</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/50 dark:divide-white/10">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-white/40 dark:hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-500 dark:text-slate-400">
                    {format(new Date(log.created_at), 'dd/MM/yyyy HH:mm:ss')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 inline-flex text-[10px] leading-5 font-bold uppercase tracking-wider rounded-full ${
                      log.direction === 'IN' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-fotusblue/10 text-fotusblue dark:text-blue-400'
                    }`}>
                      {log.direction}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800 dark:text-white font-bold">
                    {log.action}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400 font-mono text-xs max-w-md truncate">
                    {log.payload}
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                    Nenhum log registrado para este carregador.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
