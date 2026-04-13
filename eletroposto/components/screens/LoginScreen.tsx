import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../../supabaseClient';
import { ChevronRight, Shield, FileText } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: any, isGuest: boolean) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showTerms, setShowTerms] = useState(false);
  const [step, setStep] = useState<'login' | 'authenticating'>('login');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // If supabase is not configured properly, we'll simulate a login or show error
      const isPlaceholderUrl = (supabase as any)?.supabaseUrl && (supabase as any).supabaseUrl.includes('sua-url-do-projeto');
      if (isPlaceholderUrl) {
        // Mock login for preview if keys aren't set
        setTimeout(() => {
          setStep('authenticating');
          setTimeout(() => onLogin({ email }, false), 800);
        }, 1000);
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      setStep('authenticating');
      setTimeout(() => onLogin(data.user, false), 800);
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    setShowTerms(true);
  };

  const acceptTermsAndLogin = () => {
    setShowTerms(false);
    setStep('authenticating');
    setTimeout(() => onLogin({ email: 'convidado@fotus.com.br', role: 'guest' }, true), 800);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] animate-blob bg-fotusblue opacity-20"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-2000 bg-fotusorange opacity-20"></div>
      </div>

      <div className="w-full max-w-6xl flex items-center justify-center relative z-10 px-4 h-[600px]">
        
        {/* Logo that moves */}
        <motion.div 
          initial={{ x: 0, opacity: 0, filter: 'blur(10px)' }}
          animate={{ 
            x: step === 'authenticating' ? -500 : -250, 
            opacity: step === 'authenticating' ? 0 : 1,
            filter: 'blur(0px)'
          }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute z-20 flex flex-col items-center"
        >
          <img 
            src="https://res.cloudinary.com/ddtpuucfi/image/upload/v1776090873/CHARGE_4_dif40t.png" 
            alt="Fotus Charge" 
            className="w-80 object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Login Card that slides in */}
        <motion.div 
          initial={{ x: 100, opacity: 0, filter: 'blur(20px)' }}
          animate={{ 
            x: step === 'login' ? 200 : 100, 
            opacity: step === 'login' ? 1 : 0,
            filter: step === 'login' ? 'blur(0px)' : 'blur(20px)'
          }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 absolute z-30"
        >
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-slate-800">Bem-vindo</h2>
            <p className="text-slate-500 text-sm mt-1">Faça login para acessar a plataforma</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl focus:ring-fotusorange focus:border-fotusorange block p-3 shadow-sm"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl focus:ring-fotusorange focus:border-fotusorange block p-3 shadow-sm"
                placeholder="••••••••"
                required
              />
            </div>

            {error && <p className="text-rose-500 text-sm">{error}</p>}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-fotusorange hover:bg-orange-600 text-white rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? 'Entrando...' : 'Entrar'}
              {!loading && <ChevronRight size={18} />}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <button 
              onClick={handleGuestLogin}
              className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <Shield size={18} />
              Entrar como Convidado
            </button>
            <p className="text-xs text-center text-slate-400 mt-3">
              Propostas de convidados são salvas apenas no navegador.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Terms Modal */}
      <AnimatePresence>
        {showTerms && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-fotusorange/10 flex items-center justify-center text-fotusorange">
                  <FileText size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Termos de Uso - Convidado</h3>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 text-sm text-slate-600 space-y-4 mb-6">
                <p>
                  Bem-vindo à plataforma Fotus Charge. Ao acessar como convidado, você concorda com os seguintes termos:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Armazenamento Local:</strong> Suas simulações e dados serão salvos apenas no armazenamento local (cookies/localStorage) do seu navegador atual.</li>
                  <li><strong>Perda de Dados:</strong> Se você limpar o cache do navegador ou acessar de outro dispositivo, seus dados não estarão disponíveis.</li>
                  <li><strong>Funcionalidades Limitadas:</strong> Algumas funcionalidades avançadas de gestão e integração podem estar restritas a usuários registrados.</li>
                  <li><strong>Uso da Calculadora:</strong> Os valores apresentados nas simulações são estimativas baseadas nos dados inseridos e não constituem garantia de retorno financeiro exato.</li>
                </ul>
                <p>
                  Para uma experiência completa e armazenamento seguro na nuvem, recomendamos a criação de uma conta.
                </p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => setShowTerms(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={acceptTermsAndLogin}
                  className="flex-1 py-3 rounded-xl font-bold text-white bg-fotusorange hover:bg-orange-600 transition-colors"
                >
                  Aceitar e Entrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
