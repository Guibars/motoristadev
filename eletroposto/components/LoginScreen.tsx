import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { GlassCard } from './GlassCard';
import { Mail, Lock, Zap, Loader2, ArrowRight } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        setMessage('Cadastro realizado! Verifique seu email para confirmar.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        if (onLoginSuccess) onLoginSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro na autenticação.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
        {/* Ambient Blobs for Login Screen */}
        <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[128px] animate-blob mix-blend-screen pointer-events-none z-0"></div>
        <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/30 rounded-full blur-[128px] animate-blob animation-delay-2000 mix-blend-screen pointer-events-none z-0"></div>

        <GlassCard className="w-full max-w-md !rounded-[30px] border-white/10 shadow-[0_30px_60px_-12px_rgba(0,0,0,0.6)] animate-fade-in-up">
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center p-4 bg-white/[0.03] rounded-2xl mb-4 border border-white/[0.05] shadow-lg backdrop-blur-xl ring-1 ring-white/10">
                    <Zap className="text-primary w-8 h-8 fill-primary/20 drop-shadow-[0_0_10px_rgba(253,181,21,0.5)]" />
                </div>
                <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
                    {isSignUp ? 'Criar Conta' : 'Bem-vindo'}
                </h1>
                <p className="text-slate-400 text-sm">
                    {isSignUp ? 'Preencha os dados para começar' : 'Entre para acessar a plataforma'}
                </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-5">
                <div className="space-y-4">
                    <div className="group relative">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="email"
                            placeholder="Seu e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-black/20 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/[0.03] transition-all"
                        />
                    </div>
                    
                    <div className="group relative">
                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="password"
                            placeholder="Sua senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                            className="w-full bg-black/20 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/[0.03] transition-all"
                        />
                    </div>
                </div>

                {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 text-xs text-center">
                        {error}
                    </div>
                )}
                
                {message && (
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-200 text-xs text-center">
                        {message}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-xl shadow-[0_0_20px_rgba(253,181,21,0.3)] hover:shadow-[0_0_30px_rgba(253,181,21,0.5)] transform hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <Loader2 className="animate-spin" size={20} />
                    ) : (
                        <>
                            {isSignUp ? 'Cadastrar' : 'Entrar'} <ArrowRight size={18} />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-slate-500 text-xs">
                    {isSignUp ? 'Já tem uma conta?' : 'Ainda não tem conta?'}
                    <button 
                        onClick={() => { setIsSignUp(!isSignUp); setError(null); setMessage(null); }}
                        className="ml-2 text-primary font-bold hover:underline underline-offset-4 decoration-primary/50"
                    >
                        {isSignUp ? 'Fazer Login' : 'Criar grátis'}
                    </button>
                </p>
            </div>
        </GlassCard>
    </div>
  );
};