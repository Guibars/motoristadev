import React, { useRef, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { X, ChevronDown, Briefcase, Map, Smartphone, BarChart3, Zap, Server, CreditCard, Milestone, CheckCircle2, Terminal, Cpu, LineChart, Car, Timer, BatteryCharging, Search } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string; yOffset?: number }> = ({ children, delay = 0, className = "", yOffset = 40 }) => (
  <motion.div
    initial={{ opacity: 0, y: yOffset, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: false, margin: "-100px" }}
    transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const GlassCard: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, rotateX: 10, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
    viewport={{ once: false, margin: "-50px" }}
    transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, transition: { duration: 0.4 } }}
    className={`relative overflow-hidden rounded-[2.5rem] bg-white/5 backdrop-blur-3xl border-t border-l border-white/20 border-b border-r border-white/5 shadow-[0_30px_60px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.1)] ${className}`}
    style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-50 pointer-events-none" />
    <div className="relative z-10 h-full">
      {children}
    </div>
  </motion.div>
);

const ApplePresentationContent: React.FC<Props> = ({ onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  // Parallax effects for the hero background
  const yBg = useTransform(smoothProgress, [0, 1], ['0%', '50%']);
  const opacityBg = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const scaleBg = useTransform(smoothProgress, [0, 0.2], [1, 1.2]);

  return (
    <motion.div 
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[99999] bg-[#050505] text-white overflow-y-auto overflow-x-hidden selection:bg-fotusorange selection:text-white perspective-[2000px]"
    >
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-fotusorange via-fotusblue to-purple-500 origin-left z-50 shadow-[0_0_20px_rgba(1,109,178,0.8)]"
        style={{ scaleX: smoothProgress }}
      />

      {/* Close Button */}
      <motion.button 
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ delay: 1, duration: 0.8, type: "spring" }}
        onClick={onClose}
        className="fixed top-8 right-8 z-50 p-4 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-2xl border border-white/10 transition-all hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] group"
      >
        <X size={24} className="text-white/70 group-hover:text-white transition-colors" />
      </motion.button>

      {/* Liquid Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            x: ['-10%', '10%', '-10%'],
            y: ['-10%', '10%', '-10%'],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-fotusblue/15 blur-[120px] mix-blend-screen" 
        />
        <motion.div 
          animate={{ 
            x: ['10%', '-10%', '10%'],
            y: ['10%', '-10%', '10%'],
            scale: [1.2, 1, 1.2]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-fotusorange/15 blur-[120px] mix-blend-screen" 
        />
        <motion.div 
          animate={{ 
            x: ['0%', '20%', '0%'],
            y: ['20%', '0%', '20%'],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[30%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[100px] mix-blend-screen" 
        />
      </div>

      {/* HERO SECTION */}
      <section className="relative h-[100svh] flex flex-col items-center justify-center px-6 z-10">
        <motion.div style={{ y: yBg, opacity: opacityBg, scale: scaleBg }} className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <Zap size={500} className="text-white/5 blur-3xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(30px)', rotateX: 20 }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', rotateX: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center relative z-10"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="inline-block mb-6 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-[0_0_30px_rgba(255,255,255,0.05)]"
          >
            <h2 className="text-fotusorange font-bold tracking-[0.2em] uppercase text-xs md:text-sm">Apresentando</h2>
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-none mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/20 drop-shadow-2xl">
            Primeiro Passo.
          </h1>
          <p className="text-2xl md:text-4xl font-light text-slate-400 max-w-3xl mx-auto tracking-tight leading-snug">
            Não é apenas um carregador.<br/>
            <span className="text-white font-medium drop-shadow-lg">É um ecossistema de negócios.</span>
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-4 text-slate-500"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Role para descobrir</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10"
          >
            <ChevronDown size={20} className="text-white/70" />
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 1: THE PROBLEM / THE SOLUTION */}
      <section className="min-h-screen flex items-center justify-center py-32 px-6 relative z-10">
        <div className="max-w-5xl mx-auto w-full text-center">
          <FadeIn yOffset={60}>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12 leading-tight">
              O mercado está crescendo.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-500 to-slate-300">E nossa plataforma simplifica cada etapa da venda.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} yOffset={40}>
            <div className="p-10 md:p-16 rounded-[3rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-fotusblue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <p className="text-2xl md:text-4xl font-light text-slate-300 leading-relaxed relative z-10">
                A plataforma gera a proposta com base nos <strong className="text-white drop-shadow-md">parâmetros definidos pelo cliente</strong>. É possível definir o valor do equipamento, potência do carregador, horas de uso, custo do kWh, valor de venda e o grupo de consumo.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 2: INTEGRATOR (ROI & SCENARIOS) */}
      <section className="min-h-screen flex items-center py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <FadeIn>
              <div className="w-24 h-24 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center mb-10 border border-emerald-500/20 shadow-[0_0_50px_rgba(52,211,153,0.2)] backdrop-blur-xl">
                <Briefcase size={48} className="text-emerald-400" />
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                Ao lado de<br/>quem vende.
              </h2>
              <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed mb-10">
                O integrador pode escolher o perfil e os cenários de uso. Simulando, por exemplo, se <strong className="text-white">3, 6 ou 10 carros</strong> carregassem por dia. Isso traz automaticamente o <strong className="text-white">ROI anual e o Payback</strong>.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-5 text-lg text-slate-300 group">
                  <div className="mt-1 p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors"><BarChart3 size={24} /></div>
                  <span className="leading-relaxed"><strong>Projeções Precisas:</strong> Gráficos e dados financeiros gerados em tempo real junto com a proposta.</span>
                </li>
                <li className="flex items-start gap-5 text-lg text-slate-300 group">
                  <div className="mt-1 p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors"><Cpu size={24} /></div>
                  <span className="leading-relaxed"><strong>Personalização Total:</strong> A proposta sai com a cara da sua empresa, pronta para fechar negócio.</span>
                </li>
              </ul>
            </FadeIn>
          </div>
          <div className="order-1 md:order-2 perspective-[1000px]">
            <GlassCard delay={0.3} className="aspect-square p-8 flex flex-col items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              {/* Mock UI Elements floating */}
              <motion.div 
                initial={{ y: 50, opacity: 0, rotateX: 20 }}
                whileInView={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="w-full p-6 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 mb-6 shadow-2xl"
              >
                <p className="text-xs text-emerald-400 mb-4 uppercase tracking-[0.2em] font-bold">Cenários de Recarga</p>
                <div className="flex gap-3">
                  {[3, 6, 10].map((num, i) => (
                    <motion.div 
                      key={num}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.8 + (i * 0.1), type: "spring", stiffness: 200, damping: 15 }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="flex-1 py-3 text-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-bold text-lg shadow-[0_0_20px_rgba(52,211,153,0.1)] cursor-pointer"
                    >
                      {num} <span className="text-xs font-normal opacity-70 block">carros/dia</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                initial={{ y: 50, opacity: 0, rotateX: 20 }}
                whileInView={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.9, duration: 1 }}
                className="w-full p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 flex items-center justify-between shadow-2xl"
              >
                <div>
                  <p className="text-sm text-slate-400 mb-2 font-medium">Payback Estimado</p>
                  <p className="text-5xl font-bold text-white tracking-tighter">14 <span className="text-2xl text-slate-500 font-normal">Meses</span></p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <LineChart size={40} className="text-emerald-400" />
                </div>
              </motion.div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* SECTION 2.5: CAR CHARGING SIMULATION */}
      <section className="min-h-screen flex items-center py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <FadeIn>
              <div className="w-24 h-24 rounded-[2rem] bg-blue-500/10 flex items-center justify-center mb-10 border border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.2)] backdrop-blur-xl">
                <Car size={48} className="text-blue-400" />
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                Tempo de<br/>Recarga Real.
              </h2>
              <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed mb-8">
                Mostre ao seu cliente o tempo exato de recarga utilizando nossos <strong className="text-white">carregadores Beny</strong>.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                Simulação em tempo real com os <strong className="text-white">20 carros elétricos mais vendidos do Brasil</strong>, baseada em dados oficiais da Neo Charge. Uma ferramenta visual poderosa para fechar vendas.
              </p>
            </FadeIn>
          </div>
          <div>
            <GlassCard delay={0.3} className="aspect-square p-8 flex flex-col items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              {/* Car Simulation Mock UI */}
              <motion.div 
                initial={{ y: 50, opacity: 0, scale: 0.9 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="w-full p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 mb-6 shadow-2xl"
              >
                <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-6">
                  <div>
                    <p className="text-xs text-blue-400 uppercase tracking-[0.2em] font-bold mb-1">Veículo Selecionado</p>
                    <p className="text-3xl font-bold text-white tracking-tight">BYD Dolphin</p>
                  </div>
                  <div className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-xl text-sm font-bold border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                    Top 1 Vendas
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-slate-400 font-medium">Bateria (44.9 kWh)</span>
                      <span className="text-blue-400 font-bold bg-blue-500/10 px-2 py-1 rounded-md">20% → 80%</span>
                    </div>
                    <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px]">
                      <motion.div 
                        initial={{ width: "20%" }}
                        whileInView={{ width: "80%" }}
                        transition={{ duration: 2.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-blue-400 to-emerald-400 shadow-[0_0_10px_rgba(59,130,246,0.5)] relative"
                      >
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] animate-[shimmer_1s_linear_infinite]" />
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 pt-2">
                    <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-colors">
                      <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                        <BatteryCharging size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Carregador Beny</p>
                        <p className="text-lg font-bold text-white">7.4 kW <span className="text-sm font-normal text-slate-500">(AC)</span></p>
                      </div>
                    </div>
                    <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-colors">
                      <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                        <Timer size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Tempo Estimado</p>
                        <p className="text-lg font-bold text-white">3h 40m</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="w-full flex gap-3 overflow-hidden px-2"
              >
                {['GWM Ora 03', 'Volvo EX30', 'BYD Seal'].map((car, i) => (
                  <div key={i} className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-slate-300 whitespace-nowrap hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
                    {car}
                  </div>
                ))}
                <div className="px-4 py-2.5 rounded-xl bg-transparent border border-white/5 text-sm font-medium text-slate-500 whitespace-nowrap">
                  +17 modelos...
                </div>
              </motion.div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* SECTION 3: OCPP & BACKEND TESTS */}
      <section className="min-h-screen flex items-center py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <GlassCard className="aspect-square p-8 flex items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-fotusblue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              {/* Terminal Mock */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, rotateX: -10 }}
                whileInView={{ scale: 1, opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="w-full bg-[#0a0a0a]/90 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 font-mono text-sm text-green-400 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent opacity-50" />
                <div className="flex gap-2 mb-6 border-b border-white/10 pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                </div>
                <div className="space-y-3 text-sm md:text-base opacity-90">
                  <motion.p initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}><span className="text-slate-500">root@fotus:~#</span> ./start_ocpp_server.sh</motion.p>
                  <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-blue-400">{">"} Initializing OCPP 1.6J Core...</motion.p>
                  <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.6 }}>{">"} WebSocket Server: <span className="text-emerald-400 font-bold drop-shadow-[0_0_5px_rgba(52,211,153,0.8)]">ONLINE (Port 9000)</span></motion.p>
                  <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 2.0 }}>{">"} Ping Charger #402: <span className="text-yellow-400 font-bold">12ms</span></motion.p>
                  <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 2.4 }}>{">"} BootNotification: <span className="text-emerald-400 font-bold">ACCEPTED</span></motion.p>
                  <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 2.8 }}>{">"} StartTransaction: <span className="text-emerald-400 font-bold">SUCCESS</span></motion.p>
                  <p className="animate-pulse mt-4 text-slate-500">_</p>
                </div>
              </motion.div>
            </GlassCard>
          </div>
          <div>
            <FadeIn>
              <div className="w-24 h-24 rounded-[2rem] bg-fotusblue/10 flex items-center justify-center mb-10 border border-fotusblue/20 shadow-[0_0_50px_rgba(1,109,178,0.2)] backdrop-blur-xl">
                <Server size={48} className="text-fotusblue" />
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                E isso é só<br/>o começo...
              </h2>
              <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed mb-8">
                Estamos construindo o futuro com o desenvolvimento de um <strong className="text-white drop-shadow-md">servidor backend próprio</strong> para o controle das bombas (OCPP).
              </p>
              <p className="text-lg text-slate-300 leading-relaxed mb-10">
                Apesar de ainda estar em construção, nossos testes iniciais foram um sucesso: a comunicação entre os carregadores e o servidor ocorreu em milissegundos. Essa validação técnica nos guia para criar um produto robusto no futuro.
              </p>
              <div className="inline-flex items-center gap-4 text-fotusblue font-bold bg-fotusblue/10 px-6 py-4 rounded-2xl border border-fotusblue/20 shadow-[0_0_20px_rgba(1,109,178,0.1)] backdrop-blur-md">
                <Terminal size={24} />
                <span>Testes iniciais validados com sucesso</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 4: MARKET INTELLIGENCE */}
      <section className="min-h-screen flex items-center py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <FadeIn>
              <div className="w-24 h-24 rounded-[2rem] bg-purple-500/10 flex items-center justify-center mb-10 border border-purple-500/20 shadow-[0_0_50px_rgba(168,85,247,0.2)] backdrop-blur-xl">
                <Map size={48} className="text-purple-400" />
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                Inteligência<br/>Estratégica.
              </h2>
              <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed mb-8">
                Integração com <strong className="text-white drop-shadow-md">Google Maps</strong> para prospectar os melhores pontos de instalação.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                A ferramenta sugere nichos de alto potencial para o integrador focar suas vendas:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 text-slate-300 group">
                  <div className="mt-1 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                  <span className="leading-relaxed"><strong className="text-white">Supermercados e Atacarejos:</strong> Excelente para recarga durante compras (30 a 90 min). O cliente resolve duas coisas ao mesmo tempo, e a loja usa como diferencial de fidelização.</span>
                </li>
                <li className="flex items-start gap-4 text-slate-300 group">
                  <div className="mt-1 w-2 h-2 rounded-full bg-fotusorange shadow-[0_0_10px_rgba(244,160,9,0.8)]" />
                  <span className="leading-relaxed"><strong className="text-white">Hotéis e Pousadas:</strong> Recarga noturna (overnight). Essencial para hóspedes viajando com VEs.</span>
                </li>
                <li className="flex items-start gap-4 text-slate-300 group">
                  <div className="mt-1 w-2 h-2 rounded-full bg-fotusblue shadow-[0_0_10px_rgba(1,109,178,0.8)]" />
                  <span className="leading-relaxed"><strong className="text-white">Shoppings e Hospitais:</strong> Locais de longa permanência, ideais para carregadores AC de 7.4kW a 22kW.</span>
                </li>
              </ul>
            </FadeIn>
          </div>
          <div className="order-1 md:order-2">
            <GlassCard delay={0.3} className="aspect-square flex flex-col items-center justify-center group overflow-hidden p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none"
              >
                <Map size={400} className="text-purple-400" strokeWidth={0.5} />
              </motion.div>
              
              {/* Heatmap mock */}
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, type: "spring", duration: 2 }}
                className="absolute w-64 h-64 rounded-full bg-purple-500/20 blur-[60px] mix-blend-screen pointer-events-none"
              />
              
              {/* Interactive Map UI Real */}
              <motion.div 
                initial={{ y: 50, opacity: 0, rotateX: 20 }}
                whileInView={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="w-full h-full rounded-3xl bg-[#050505]/80 backdrop-blur-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col"
              >
                {/* Map Header */}
                <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                  <div className="flex items-center gap-3">
                    <Search size={16} className="text-slate-400" />
                    <span className="text-sm text-slate-300 font-medium">Buscando: Supermercados em São Paulo</span>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-bold border border-purple-500/30">
                    Google Maps
                  </div>
                </div>

                {/* Map Content Area */}
                <div className="flex-1 relative">
                  <iframe
                    title="Google Maps Prospecting"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.2)' }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent('Supermercados em São Paulo')}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                  />
                  
                  {/* Floating Overlay Stats */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                    {[
                      { name: 'Supermercados', dist: 'Raio de 5km', count: 12, color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' },
                      { name: 'Hotéis e Pousadas', dist: 'Raio de 10km', count: 8, color: 'text-fotusorange', bg: 'bg-fotusorange/20', border: 'border-fotusorange/30' },
                      { name: 'Shoppings', dist: 'Raio de 15km', count: 3, color: 'text-fotusblue', bg: 'bg-fotusblue/20', border: 'border-fotusblue/30' }
                    ].map((item, i) => (
                      <motion.div 
                        key={i}
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8 + (i * 0.2), type: "spring", stiffness: 100 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className={`p-3 rounded-xl ${item.bg} border ${item.border} backdrop-blur-md flex-shrink-0 min-w-[140px] shadow-lg cursor-pointer`}
                      >
                        <p className={`text-sm font-bold ${item.color} mb-1`}>{item.name}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-[10px] text-slate-300">{item.dist}</p>
                          <span className="text-white font-bold text-xs bg-[#0a0a0a]/50 px-2 py-0.5 rounded-full">{item.count}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* SECTION 5: END USER & STRIPE */}
      <section className="min-h-screen flex items-center justify-center py-32 px-6 relative z-10">
        <div className="max-w-5xl mx-auto w-full text-center">
          <FadeIn>
            <div className="w-28 h-28 rounded-[2.5rem] bg-rose-500/10 flex items-center justify-center mx-auto mb-12 border border-rose-500/20 shadow-[0_0_60px_rgba(244,63,94,0.2)] backdrop-blur-xl">
              <Smartphone size={56} className="text-rose-400" />
            </div>
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-tight">
              A Ponta da Linha.
            </h2>
            <p className="text-2xl md:text-4xl font-light text-slate-300 leading-relaxed mb-16 max-w-4xl mx-auto">
              Após nossos testes e validações com o servidor OCPP finalizarem, integraremos a <strong className="text-white drop-shadow-md">monetização automatizada</strong>.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.3} className="flex flex-col items-center">
            <div className="max-w-3xl w-full p-10 md:p-12 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-3xl text-left relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-rose-500/20 blur-[80px] rounded-full mix-blend-screen" />
              
              <h3 className="text-3xl font-bold text-white mb-6 relative z-10">Integração Financeira Testada</h3>
              <p className="text-slate-300 text-xl font-light leading-relaxed mb-12 relative z-10">
                Realizamos testes de integração via API para garantir que a comunicação financeira flua perfeitamente. A arquitetura permite conectar facilmente plataformas de pagamento, deixando a escolha de qual plataforma usar a critério da empresa.
              </p>

              {/* Stripe & OCPP Mock Animation */}
              <div className="flex flex-col gap-6 relative z-10">
                <motion.div 
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between w-full hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-white/10 rounded-xl shadow-inner">
                      <Smartphone className="text-white" size={28} />
                    </div>
                    <div>
                      <p className="text-base font-bold text-white mb-1">1. Escaneamento de QR Code</p>
                      <p className="text-sm text-slate-400">Usuário lê o código na bomba</p>
                    </div>
                  </div>
                  <CheckCircle2 className="text-emerald-400" size={28} />
                </motion.div>

                <motion.div 
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between w-full hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-rose-500/20 rounded-xl shadow-inner border border-rose-500/20">
                      <CreditCard className="text-rose-400" size={28} />
                    </div>
                    <div>
                      <p className="text-base font-bold text-white mb-1">2. Stripe API Gateway</p>
                      <p className="text-sm text-slate-400">Reserva de saldo autorizada</p>
                    </div>
                  </div>
                  <CheckCircle2 className="text-emerald-400" size={28} />
                </motion.div>

                <motion.div 
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.8, type: "spring", stiffness: 100 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-5 flex items-center justify-between w-full relative overflow-hidden shadow-[0_0_30px_rgba(52,211,153,0.1)]"
                >
                  <motion.div 
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    transition={{ delay: 2.2, duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0"
                  />
                  <div className="flex items-center gap-5 relative z-10">
                    <div className="p-4 bg-emerald-500/20 rounded-xl shadow-inner border border-emerald-500/30">
                      <Zap className="text-emerald-400" size={28} />
                    </div>
                    <div>
                      <p className="text-base font-bold text-white mb-1">3. RemoteStartTransaction (OCPP)</p>
                      <p className="text-sm text-emerald-400 font-bold drop-shadow-md">Bomba liberada para recarga!</p>
                    </div>
                  </div>
                  <CheckCircle2 className="text-emerald-400 relative z-10 drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]" size={28} />
                </motion.div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 6: ROADMAP */}
      <section className="min-h-screen flex items-center justify-center py-32 px-6 relative z-10">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn className="text-center mb-24">
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">O Mapa da Inovação</h2>
            <p className="text-2xl text-slate-400 font-light">O primeiro passo do setor já foi dado. Veja para onde estamos indo.</p>
          </FadeIn>

          <div className="relative ml-4 md:ml-16 space-y-20">
            {/* Animated Line */}
            <motion.div 
              className="absolute left-[15px] top-0 bottom-0 w-1 bg-white/10 origin-top rounded-full"
            />
            <motion.div 
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
              className="absolute left-[15px] top-0 bottom-0 w-1 bg-gradient-to-b from-fotusorange via-fotusblue to-purple-500 origin-top rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            />

            {[
              { title: "Plataforma de Propostas Comerciais", desc: "Geração de ROI, Payback e simulação de investimentos com parâmetros personalizados.", status: "Em Desenvolvimento" },
              { title: "Plataforma de Gestão Fotus", desc: "Monitoramento OCPP, telemetria e controle remoto das bombas.", status: "Em Desenvolvimento" },
              { title: "Plataforma de Gestão do Posto", desc: "Dashboard para o local instalado gerenciar suas redes e receitas.", status: "Em Desenvolvimento" },
              { title: "App do Motorista & Pagamentos", desc: "Aplicativo para o utilizador final encontrar estações e pagar recargas.", status: "Em Desenvolvimento" }
            ].map((step, idx) => (
              <FadeIn key={idx} delay={idx * 0.2} className="relative pl-12 md:pl-24 group">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: (idx * 0.2) + 0.5, type: "spring", stiffness: 200 }}
                  className={`absolute left-0 top-6 w-8 h-8 rounded-full border-4 border-[#050505] z-10 ${idx === 0 ? 'bg-fotusorange shadow-[0_0_30px_rgba(244,160,9,1)]' : 'bg-white/20 backdrop-blur-md group-hover:bg-fotusblue group-hover:shadow-[0_0_20px_rgba(1,109,178,0.8)] transition-all duration-500'}`} 
                />
                <div className="p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] hover:-translate-y-2">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
                    <h3 className={`text-3xl md:text-4xl font-bold tracking-tight ${idx === 0 ? 'text-white drop-shadow-md' : 'text-slate-300 group-hover:text-white transition-colors'}`}>
                      {idx + 1}. {step.title}
                    </h3>
                    <span className="text-sm font-bold px-4 py-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 whitespace-nowrap w-fit">
                      {step.status}
                    </span>
                  </div>
                  <p className="text-xl text-slate-400 font-light leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center py-32 px-6 relative z-10">
        <FadeIn className="text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="px-16 py-8 bg-white text-black rounded-full font-bold text-3xl transition-all shadow-[0_0_80px_rgba(255,255,255,0.5)] hover:shadow-[0_0_120px_rgba(255,255,255,0.8)] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-fotusorange/20 via-fotusblue/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10">Acessar a Plataforma</span>
          </motion.button>
        </FadeIn>
      </section>

    </motion.div>
  );
};

export const ApplePresentation: React.FC<Props> = ({ onClose }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Lock body scroll when presentation is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!mounted) return null;

  return createPortal(<ApplePresentationContent onClose={onClose} />, document.body);
};
