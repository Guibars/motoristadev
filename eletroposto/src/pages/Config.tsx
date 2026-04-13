import React, { useState, useEffect } from 'react';
import { Save, Server, Link as LinkIcon } from 'lucide-react';

export default function Config() {
  const [apiUrl, setApiUrl] = useState('https://fotus-ocpp-production.up.railway.app');
  const [wsUrl, setWsUrl] = useState('wss://fotus-ocpp-production.up.railway.app');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedApi = localStorage.getItem('fotus_api_url');
    const storedWs = localStorage.getItem('fotus_ws_url');
    if (storedApi) setApiUrl(storedApi);
    if (storedWs) setWsUrl(storedWs);
  }, []);

  const handleSave = () => {
    localStorage.setItem('fotus_api_url', apiUrl);
    localStorage.setItem('fotus_ws_url', wsUrl);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Configuração do Servidor</h1>
        <p className="text-slate-500 mt-1">Configure a conexão com o servidor real (Railway) para a API e WebSocket.</p>
      </div>

      <div className="glass-panel p-8 space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">URL da API (HTTP/HTTPS)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LinkIcon className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white/50 dark:bg-slate-800/50 text-slate-800 dark:text-white focus:ring-2 focus:ring-fotusblue focus:border-transparent transition-all"
                placeholder="https://sua-api.up.railway.app"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">Usado para requisições REST (ex: buscar logs, status).</p>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">URL do WebSocket (WS/WSS)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Server className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                value={wsUrl}
                onChange={(e) => setWsUrl(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white/50 dark:bg-slate-800/50 text-slate-800 dark:text-white focus:ring-2 focus:ring-fotusblue focus:border-transparent transition-all"
                placeholder="wss://sua-api.up.railway.app"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">Usado para a conexão OCPP em tempo real com os carregadores.</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {saved ? <span className="text-emerald-500 font-medium">Configurações salvas com sucesso!</span> : 'As alterações são aplicadas imediatamente no navegador.'}
          </p>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-fotusblue text-white rounded-xl font-bold hover:bg-fotusblue/90 transition-all shadow-sm"
          >
            <Save size={18} />
            Salvar Configurações
          </button>
        </div>
      </div>
    </div>
  );
}
