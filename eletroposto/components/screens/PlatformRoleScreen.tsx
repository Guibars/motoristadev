import React from 'react';
import { motion } from 'motion/react';
import { Target, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';

export const PlatformRoleScreen: React.FC = () => {
  return (
    <div className="h-full flex flex-col p-8 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
          O Papel da Plataforma
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-3xl">
          Entenda como nossa solução digital transforma a proposta de investimento, 
          elevando o modelo de negócios além da distribuição tradicional.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
        {/* Card 1: Valor Estratégico */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800/50 rounded-3xl p-8 border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-900/20 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
          <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-8 relative z-10">
            <Target size={28} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 relative z-10">
            Valor Estratégico
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed relative z-10">
            A plataforma não é apenas um canal de vendas, mas um ecossistema centralizado que retém o usuário. Ela captura dados valiosos de comportamento, permitindo personalização em escala e fidelização do cliente a longo prazo.
          </p>
        </motion.div>

        {/* Card 2: Receita Futura */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800/50 rounded-3xl p-8 border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 dark:bg-emerald-900/20 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
          <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-8 relative z-10">
            <TrendingUp size={28} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 relative z-10">
            Receita Futura
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed relative z-10">
            Além das transações iniciais, a plataforma habilita modelos de receita recorrente (SaaS/assinaturas), cross-selling automatizado e monetização de dados, garantindo um LTV (Lifetime Value) muito superior ao modelo tradicional.
          </p>
        </motion.div>

        {/* Card 3: Diferencial Competitivo */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800/50 rounded-3xl p-8 border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 dark:bg-purple-900/20 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
          <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-8 relative z-10">
            <ShieldCheck size={28} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 relative z-10">
            Diferencial Competitivo
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed relative z-10">
            Enquanto distribuidores tradicionais focam apenas na logística de entrega ou repasse de produtos, nossa plataforma integra a jornada completa. Oferecemos uma experiência digital contínua, proprietária e orientada a dados.
          </p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 p-6 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 flex items-center justify-between"
      >
        <div>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">Resumo da Proposta</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Transformamos uma simples transação em um relacionamento contínuo.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-fotusblue text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
          Ver Projeções
          <ArrowRight size={18} />
        </button>
      </motion.div>
    </div>
  );
};
