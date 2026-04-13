import React, { useEffect, useState } from 'react';
import { Activity, Battery, Clock, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { fetchApi } from '../api';

interface Session {
  id: string;
  charger_name: string;
  charge_point_id: string;
  connector_id: string;
  transaction_id: number;
  started_at: string;
  ended_at: string | null;
  energy_kwh: number;
  duration_minutes: number;
  status: string;
  charger_id: string;
}

export default function Transactions() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setError(null);
      const data = await fetchApi('/api/sessions');
      setSessions(data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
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

  const handleRemoteStop = async (chargerId: string, transactionId: number) => {
    if (!window.confirm('Tem certeza que deseja parar esta recarga remotamente?')) return;
    try {
      await fetchApi(`/api/chargers/${chargerId}/remote-stop`, {
        method: 'POST',
        body: JSON.stringify({ transactionId })
      });
      alert('Comando Remote Stop enviado');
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
        <Activity className="w-12 h-12 mb-4 text-red-400" />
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Transações</h1>
        <button 
          onClick={fetchData}
          className="flex items-center gap-2 px-4 py-2 glass-panel hover:bg-white/60 dark:hover:bg-white/10 text-sm font-bold text-slate-700 dark:text-slate-300 transition-all"
        >
          <RefreshCw size={16} />
          Atualizar
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200/50 dark:divide-white/10">
            <thead className="bg-slate-50/50 dark:bg-slate-800/50 backdrop-blur-sm">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Transaction ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Carregador</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Início / Fim</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Energia (kWh)</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/50 dark:divide-white/10">
              {sessions.map((session) => (
                <tr key={session.id} className="hover:bg-white/40 dark:hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800 dark:text-white">
                    #{session.transaction_id || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                    <div className="font-bold text-slate-800 dark:text-white">{session.charge_point_id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1 font-medium">
                        <Clock size={14} className="text-slate-400" />
                        {format(new Date(session.started_at), 'dd/MM/yyyy HH:mm:ss')}
                      </div>
                      {session.ended_at && (
                        <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
                          <Clock size={14} className="text-slate-300 dark:text-slate-600" />
                          {format(new Date(session.ended_at), 'dd/MM/yyyy HH:mm:ss')}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800 dark:text-white font-bold">
                    <div className="flex items-center gap-1">
                      <Battery size={16} className="text-fotusorange dark:text-orange-400" />
                      {session.energy_kwh.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 inline-flex text-[10px] leading-5 font-bold uppercase tracking-wider rounded-full ${
                      session.status === 'Charging' ? 'bg-fotusblue/10 text-fotusblue dark:text-blue-400' :
                      session.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                      'bg-slate-500/10 text-slate-600 dark:text-slate-400'
                    }`}>
                      {session.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold">
                    {session.status === 'Charging' && (
                      <button 
                        onClick={() => handleRemoteStop(session.charger_id, session.transaction_id)}
                        className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 border border-red-200 dark:border-red-500/30 px-3 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                      >
                        Stop
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {sessions.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                    Nenhuma transação registrada.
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
