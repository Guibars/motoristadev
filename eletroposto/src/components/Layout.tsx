import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Zap, Activity, Settings, Menu } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { name: 'Rede de Clientes', path: '/', icon: LayoutDashboard },
    { name: 'Carregadores', path: '/chargers', icon: Zap },
    { name: 'Suporte', path: '/transactions', icon: Activity },
    { name: 'Configuração', path: '/config', icon: Settings },
  ];

  return (
    <div className="h-full flex gap-6">
      {/* Sidebar */}
      <aside className="w-64 glass-panel flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-200/20">
          <Zap className="text-fotusorange mr-2" />
          <span className="text-lg font-bold text-slate-800 dark:text-white">Portal Fotus</span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                  isActive
                    ? 'bg-fotusorange/10 text-fotusorange'
                    : 'text-slate-600 hover:bg-white/40 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-fotusorange' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden glass-panel">
        <header className="h-16 border-b border-slate-200/20 flex items-center px-8 justify-between">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">
            {navItems.find(i => i.path === location.pathname)?.name || 'Detalhes'}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Admin User</span>
            <div className="h-8 w-8 rounded-full bg-fotusorange flex items-center justify-center text-white font-bold text-sm shadow-sm">
              A
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8 custom-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
