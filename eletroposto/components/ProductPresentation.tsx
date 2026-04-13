import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft, Rocket, Briefcase, ShieldCheck, Map, Smartphone } from 'lucide-react';

const SLIDES = [
  {
    id: 'vision',
    title: 'O Ecossistema Fotus Charge',
    subtitle: 'Uma plataforma unificada para dominar o mercado de eletromobilidade. Conectamos investidores, integradores e clientes finais em um único ambiente escalável e rentável.',
    icon: Rocket,
    color: 'text-fotusorange',
    glow: 'drop-shadow-[0_0_40px_rgba(244,160,9,0.8)]',
    bg: 'bg-gradient-to-br from-slate-900/80 via-slate-800/80 to-black/90'
  },
  {
    id: 'integrator',
    title: 'Empoderando o Integrador',
    subtitle: 'A aba de "Investimento" permite gerar propostas comerciais precisas com ROI e Payback em segundos. Com o recurso White Label (logo própria), garantimos que o integrador sinta confiança e autoridade ao vender nossos produtos.',
    icon: Briefcase,
    color: 'text-emerald-400',
    glow: 'drop-shadow-[0_0_40px_rgba(52,211,153,0.8)]',
    bg: 'bg-gradient-to-br from-slate-900/80 via-emerald-900/40 to-black/90'
  },
  {
    id: 'control',
    title: 'Controle Total e Confiabilidade',
    subtitle: 'Através do "CRM Fotus" e "Gestão OCPP", oferecemos monitoramento em tempo real, gráficos de eficiência e logs técnicos. Isso reduz custos de suporte e prova ao cliente que a infraestrutura é robusta e confiável.',
    icon: ShieldCheck,
    color: 'text-fotusblue',
    glow: 'drop-shadow-[0_0_40px_rgba(1,109,178,0.8)]',
    bg: 'bg-gradient-to-br from-slate-900/80 via-blue-900/40 to-black/90'
  },
  {
    id: 'expansion',
    title: 'Inteligência para Expandir',
    subtitle: 'A aba "Oportunidades de Mercado" usa mapas de calor para mostrar onde a demanda está crescendo. Não vendemos apenas carregadores, entregamos inteligência de dados para o cliente investir no lugar certo.',
    icon: Map,
    color: 'text-purple-400',
    glow: 'drop-shadow-[0_0_40px_rgba(192,132,252,0.8)]',
    bg: 'bg-gradient-to-br from-slate-900/80 via-purple-900/40 to-black/90'
  },
  {
    id: 'enduser',
    title: 'A Ponta da Linha: O Motorista',
    subtitle: 'Fechamos o ciclo com o App do Cliente Final. Pagamento via QR Code, mapa de estações e carteira digital. Uma experiência fluida que garante a recorrência e a monetização de toda a rede.',
    icon: Smartphone,
    color: 'text-rose-400',
    glow: 'drop-shadow-[0_0_40px_rgba(251,113,133,0.8)]',
    bg: 'bg-gradient-to-br from-slate-900/80 via-rose-900/40 to-black/90'
  }
];

interface Props {
  onClose: () => void;
}

export const ProductPresentation: React.FC<Props> = ({ onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev === SLIDES.length - 1) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 8500); // Increased time for reading longer text
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, SLIDES.length - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  return (
    <motion.div 
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(30px)' }}
      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black/60 text-white"
    >
      {/* Backgrounds */}
      <AnimatePresence mode="wait">
        <motion.div
          key={SLIDES[currentSlide].id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className={`absolute inset-0 ${SLIDES[currentSlide].bg} mix-blend-overlay`}
        />
      </AnimatePresence>

      {/* Liquid Glass Overlay for Spatial UI feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

      {/* Progress Bars */}
      <div className="absolute top-0 left-0 right-0 p-8 flex gap-3 z-50 max-w-5xl mx-auto">
        {SLIDES.map((_, idx) => (
          <div key={idx} className="h-1.5 flex-1 bg-white/10 backdrop-blur-md rounded-full overflow-hidden cursor-pointer" onClick={() => setCurrentSlide(idx)}>
            <motion.div 
              className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              initial={{ width: idx < currentSlide ? "100%" : "0%" }}
              animate={{ 
                width: idx === currentSlide ? "100%" : idx < currentSlide ? "100%" : "0%" 
              }}
              transition={{ 
                duration: idx === currentSlide ? (isPaused ? 0 : 7) : 0.4, 
                ease: "linear" 
              }}
            />
          </div>
        ))}
      </div>

      {/* Close Button */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={onClose}
        className="absolute top-12 right-8 p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 transition-all hover:scale-110 z-50 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
      >
        <X size={24} />
      </motion.button>

      {/* Controls */}
      {currentSlide > 0 && (
        <button 
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 p-5 rounded-full bg-white/5 hover:bg-white/15 backdrop-blur-xl border border-white/10 transition-all hover:scale-110 z-50 hidden md:block shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <ChevronLeft size={32} />
        </button>
      )}
      
      {currentSlide < SLIDES.length - 1 && (
        <button 
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 p-5 rounded-full bg-white/5 hover:bg-white/15 backdrop-blur-xl border border-white/10 transition-all hover:scale-110 z-50 hidden md:block shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <ChevronRight size={32} />
        </button>
      )}

      {/* Content */}
      <div 
        className="relative z-10 max-w-5xl w-full px-8 flex flex-col items-center text-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={SLIDES[currentSlide].id}
            initial={{ opacity: 0, y: 60, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -60, scale: 0.9, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center bg-black/20 p-12 rounded-3xl backdrop-blur-sm border border-white/5 shadow-[0_32px_64px_rgba(0,0,0,0.3)]"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className={`mb-10 p-6 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 ${SLIDES[currentSlide].color} ${SLIDES[currentSlide].glow}`}
            >
              {React.createElement(SLIDES[currentSlide].icon, { size: 100, strokeWidth: 1.2 })}
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70"
            >
              {SLIDES[currentSlide].title}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-3xl text-slate-300 max-w-3xl font-light leading-relaxed"
            >
              {SLIDES[currentSlide].subtitle}
            </motion.p>
            
            {currentSlide === SLIDES.length - 1 && (
              <motion.button
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.6, type: "spring" }}
                onClick={onClose}
                className="mt-14 px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.4)]"
              >
                Começar a Explorar
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
