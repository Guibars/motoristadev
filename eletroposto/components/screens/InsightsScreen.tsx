import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Store, Home, BatteryCharging, DollarSign, Info, MapPin, Zap, Car, TrendingUp, Unlock, Building, CheckCircle, Gem, Target, Construction } from 'lucide-react';

export const InsightsScreen: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState('carregadores');

  const subTabs = [
    { id: 'estabelecimentos', label: 'Estabelecimentos', icon: Store },
    { id: 'imoveis', label: 'Imóveis', icon: Home },
    { id: 'carregadores', label: 'Carregadores', icon: BatteryCharging },
    { id: 'custo', label: 'Custo de Operação', icon: DollarSign },
  ];

  const renderContent = () => {
    switch (activeSubTab) {
      case 'estabelecimentos':
        return (
          <div className="space-y-8 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm"
            >
              <h3 className="text-slate-800 font-bold text-2xl mb-4 flex items-center gap-3">
                <Target className="text-[#f9b318]" size={28} /> Clusters Estratégicos na Grande Vitória
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                A estratégia de ataque para a implementação de infraestrutura de carregamento deve priorizar as zonas com maior fluxo de veículos e o público com maior poder de aquisição.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Condomínios de Luxo */}
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-[#f9b318]/50 transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-6 shadow-sm">
                    <Home size={28} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-xl mb-3">Condomínios de Luxo</h4>
                  <p className="text-[#f9b318] font-bold text-sm uppercase tracking-wider mb-4">O Porto Seguro</p>
                  <p className="text-slate-600 leading-relaxed">
                    É onde o carro passa 90% do tempo parado. O proprietário exige a comodidade de carregar em casa. Investir aqui garante uma demanda cativa e recorrente. É a base da pirâmide de consumo.
                  </p>
                </div>

                {/* Farmácias */}
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-[#f9b318]/50 transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-6 shadow-sm">
                    <Store size={28} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-xl mb-3">Redes de Farmácias</h4>
                  <p className="text-[#f9b318] font-bold text-sm uppercase tracking-wider mb-4">Recarga de Conveniência</p>
                  <p className="text-slate-600 leading-relaxed">
                    O tempo médio de permanência (20 a 30 min) é o "sweet spot" para uma recarga rápida de oportunidade. O cliente aproveita a compra para ganhar autonomia.
                  </p>
                </div>

                {/* Oficinas */}
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-[#f9b318]/50 transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-6 shadow-sm">
                    <Zap size={28} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-xl mb-3">Centros Automotivos</h4>
                  <p className="text-[#f9b318] font-bold text-sm uppercase tracking-wider mb-4">Confiança e Hub Técnico</p>
                  <p className="text-slate-600 leading-relaxed">
                    VEs exigem revisões específicas. O cliente espera receber o carro carregado após a manutenção, criando um diferencial competitivo enorme.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Deep Dive: Farmácias & Oficinas */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#f9b318] rounded-[2rem] p-10 text-white shadow-xl shadow-[#f9b318]/20 relative overflow-hidden group"
              >
                <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <Store size={250} />
                </div>
                <h3 className="text-white/90 font-bold uppercase tracking-widest text-xs mb-8">Alvos de Capilaridade</h3>
                <h4 className="text-3xl font-black mb-6 relative z-10">Setor Farmacêutico</h4>
                
                <div className="space-y-6 relative z-10">
                  <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/20">
                    <p className="font-bold text-lg mb-2">Rede Farmes</p>
                    <p className="text-white/90 leading-relaxed">Marca regional mais reconhecida e maior rede associativista do ES. Centenas de unidades em franchising, permitindo negociação direta.</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/20">
                    <p className="font-bold text-lg mb-2">Grandes Redes</p>
                    <p className="text-white/90 leading-relaxed">Raia Drogasil e Drogarias Pacheco dominam em faturamento. Santa Lúcia Drogarias tem forte penetração em bairros nobres.</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 shadow-lg">
                    <p className="text-[#f9b318] font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2"><MapPin size={16}/> Pontos Estratégicos</p>
                    <p className="text-slate-700 font-medium">Santa Lúcia (Av. Nossa Sra. da Penha) e Drogarias Pacheco (Coqueiral de Itaparica) possuem alto fluxo contínuo.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm flex flex-col relative overflow-hidden group"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-6">
                  <Car size={32} />
                </div>
                <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">Alvos de Parceria</h3>
                <h4 className="text-3xl font-black text-slate-800 mb-6">Polos Mecânicos</h4>
                
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  Existem centenas de oficinas na Grande Vitória, mas a estratégia deve focar-se nas <strong>grandes avenidas que concentram os centros automotivos de referência</strong>.
                </p>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mt-auto">
                  <p className="text-slate-700 leading-relaxed">
                    É nestes polos que o cliente deixa o carro e muitas vezes já possui perfil para veículos modernos ou híbridos. A recarga torna-se um serviço de valor agregado essencial.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        );
      case 'imoveis':
        return (
          <div className="space-y-8 pb-12">
            {/* Top Section: Boom & Alto Padrão */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Boom Imobiliário */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#f9b318] rounded-[2rem] p-10 text-white shadow-xl shadow-[#f9b318]/20 relative overflow-hidden group"
              >
                <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <Construction size={250} />
                </div>
                <h3 className="text-white/90 font-bold uppercase tracking-widest text-xs mb-8">Boom Imobiliário (Grande Vitória)</h3>

                <div className="relative z-10">
                  <p className="text-7xl font-black tracking-tighter drop-shadow-sm mb-2">18.900</p>
                  <p className="text-xl font-medium text-white/90 mb-6">unidades em construção</p>
                  <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/20">
                    <p className="text-white leading-relaxed">
                      Recorde nos últimos 10 anos. Isso significa <strong>milhares de novas vagas de garagem</strong> que precisarão de infraestrutura para veículos elétricos.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Perfil Alto Padrão */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm flex flex-col justify-center relative overflow-hidden group"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-6">
                  <Gem size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Domínio do Médio e Alto Padrão</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-black text-[#f9b318]">59,7%</span>
                  <span className="text-2xl font-bold text-slate-400">a</span>
                  <span className="text-5xl font-black text-[#f9b318]">66%</span>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Dos imóveis em obras são classificados estritamente como Médio, Alto Padrão e Luxo. Esse perfil evidencia um público de alto poder aquisitivo, formando a <strong>base demográfica ideal para a rápida adoção de VEs</strong>.
                </p>
              </motion.div>
            </div>

            {/* Epicentro: Vila Velha */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
                <div>
                  <h3 className="text-slate-800 font-bold text-2xl mb-3 flex items-center gap-3">
                    <Target className="text-[#f9b318]" size={28} /> O Epicentro do Luxo: Vila Velha
                  </h3>
                  <p className="text-slate-500 text-lg max-w-2xl mb-4">
                    Concentra mais da metade de todas as obras da região metropolitana, liderando o movimento estadual de lançamentos de luxo.
                  </p>
                  <div className="bg-[#f9b318]/10 rounded-xl p-4 border border-[#f9b318]/20">
                    <p className="text-slate-700 font-medium">
                      Acompanhou simetricamente o boom de valorização, onde unidades de alto padrão ancoradas em bairros como Praia da Costa, Itapuã e Jockey de Itaparica ostentam métricas nominais oscilantes entre <strong className="text-[#f9b318]">R$ 18.000 e R$ 19.900/m²</strong>.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Vila Velha</p>
                    <p className="text-3xl font-black text-slate-800">9.801 <span className="text-sm font-medium text-slate-500">obras</span></p>
                    <p className="text-[#f9b318] text-sm font-bold mt-1">+2.540 lançamentos</p>
                  </div>
                  <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Serra</p>
                    <p className="text-3xl font-black text-slate-800">2.310 <span className="text-sm font-medium text-slate-500">obras</span></p>
                  </div>
                </div>
              </div>

              {/* Target 1 Neighborhoods */}
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Zonas "Target 1" para Prospecção</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group p-6 rounded-2xl border border-slate-100 hover:border-[#f9b318]/50 hover:shadow-lg hover:shadow-[#f9b318]/5 transition-all cursor-default flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-lg mb-1">Praia da Costa</h5>
                    <p className="text-slate-500 text-sm leading-relaxed">Reduto tradicional de alto luxo e imóveis de altíssimo valor agregado.</p>
                  </div>
                </div>

                <div className="group p-6 rounded-2xl border border-slate-100 hover:border-[#f9b318]/50 hover:shadow-lg hover:shadow-[#f9b318]/5 transition-all cursor-default flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-lg mb-1">Praia de Itaparica</h5>
                    <p className="text-slate-500 text-sm leading-relaxed">O bairro que mais cresce em volume de novas obras de alto padrão e condomínios "clubes".</p>
                  </div>
                </div>

                <div className="group p-6 rounded-2xl border border-slate-100 hover:border-[#f9b318]/50 hover:shadow-lg hover:shadow-[#f9b318]/5 transition-all cursor-default flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-lg mb-1">Itapuã</h5>
                    <p className="text-slate-500 text-sm leading-relaxed">Alta densidade de edifícios de médio-alto e alto padrão.</p>
                  </div>
                </div>

                <div className="group p-6 rounded-2xl border border-slate-100 hover:border-[#f9b318]/50 hover:shadow-lg hover:shadow-[#f9b318]/5 transition-all cursor-default flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-lg mb-1">Jockey de Itaparica</h5>
                    <p className="text-slate-500 text-sm leading-relaxed">Forte expansão recente de condomínios sofisticados.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-start gap-6 p-8 bg-slate-50 rounded-[2rem] text-slate-600 border border-slate-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm text-[#f9b318]">
                <Info size={28} />
              </div>
              <p className="pt-1 text-lg leading-relaxed">
                <strong>Fonte dos dados:</strong> Informações baseadas no <strong>Censo Imobiliário do Sinduscon-ES (2026)</strong>, refletindo o cenário atual de desenvolvimento urbano e oportunidades de infraestrutura na região metropolitana.
              </p>
            </motion.div>
          </div>
        );
      case 'carregadores':
        return (
          <div className="space-y-8 pb-12">
            {/* Highlight Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Frota Evolution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="xl:col-span-2 bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#f9b318]/5 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-1000 group-hover:scale-110" />

                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div>
                    <h3 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                      <Car size={16} className="text-[#f9b318]"/> Frota de Veículos Elétricos (ES)
                    </h3>
                    <div className="flex items-baseline gap-3">
                      <span className="text-7xl font-black text-slate-800 tracking-tighter">10.386</span>
                      <span className="text-xl text-slate-500 font-medium">em circulação</span>
                    </div>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[#f9b318]/10 flex items-center justify-center text-[#f9b318]">
                    <TrendingUp size={28} />
                  </div>
                </div>

                {/* Interactive Infographic Timeline */}
                <div className="flex items-end gap-6 h-56 mt-16 relative z-10">
                  {/* 2023 */}
                  <div className="flex-1 flex flex-col justify-end group/bar relative h-full">
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-all duration-300 translate-y-2 group-hover/bar:translate-y-0 bg-slate-800 text-white text-sm font-bold py-2 px-4 rounded-xl whitespace-nowrap shadow-xl z-20 pointer-events-none">
                      1.820 vendas
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-800 rotate-45" />
                    </div>
                    <motion.div initial={{height: 0}} animate={{height: '30%'}} transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }} className="bg-slate-100 group-hover/bar:bg-[#f9b318]/30 transition-colors duration-300 rounded-2xl w-full relative overflow-hidden cursor-pointer border border-slate-200 group-hover/bar:border-[#f9b318]/50" />
                    <div className="text-center mt-5 font-bold text-slate-400 group-hover/bar:text-slate-700 transition-colors text-lg">2023</div>
                  </div>

                  {/* 2024 */}
                  <div className="flex-1 flex flex-col justify-end group/bar relative h-full">
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-all duration-300 translate-y-2 group-hover/bar:translate-y-0 bg-slate-800 text-white text-sm font-bold py-2 px-4 rounded-xl whitespace-nowrap shadow-xl z-20 pointer-events-none">
                      3.940 vendas
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-800 rotate-45" />
                    </div>
                    <motion.div initial={{height: 0}} animate={{height: '65%'}} transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }} className="bg-slate-200 group-hover/bar:bg-[#f9b318]/60 transition-colors duration-300 rounded-2xl w-full relative overflow-hidden cursor-pointer border border-slate-300 group-hover/bar:border-[#f9b318]/80" />
                    <div className="text-center mt-5 font-bold text-slate-500 group-hover/bar:text-slate-800 transition-colors text-lg">2024</div>
                  </div>

                  {/* 2025 */}
                  <div className="flex-1 flex flex-col justify-end group/bar relative h-full">
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-all duration-300 translate-y-2 group-hover/bar:translate-y-0 bg-[#f9b318] text-white text-sm font-bold py-2 px-4 rounded-xl whitespace-nowrap shadow-xl z-20 pointer-events-none">
                      +4.230 novos
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#f9b318] rotate-45" />
                    </div>
                    <motion.div initial={{height: 0}} animate={{height: '100%'}} transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }} className="bg-[#f9b318] rounded-2xl w-full relative overflow-hidden cursor-pointer shadow-lg shadow-[#f9b318]/20">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
                      <div className="absolute inset-0 bg-white/20 w-full h-full -translate-x-full group-hover/bar:translate-x-full transition-transform duration-1000" />
                    </motion.div>
                    <div className="text-center mt-5 font-black text-[#f9b318] text-lg">2025 (Proj.)</div>
                  </div>
                </div>
              </motion.div>

              {/* Eletropostos Total */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#f9b318] rounded-[2rem] p-10 text-white shadow-xl shadow-[#f9b318]/20 relative overflow-hidden flex flex-col justify-between group"
              >
                <div className="absolute -right-16 -bottom-16 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <Zap size={300} />
                </div>

                <div className="relative z-10">
                  <h3 className="text-white/90 font-bold uppercase tracking-widest text-xs mb-3">Total de Eletropostos</h3>
                  <span className="text-8xl font-black tracking-tighter drop-shadow-sm">248</span>
                </div>

                <div className="space-y-5 relative z-10 mt-10">
                  <div className="flex justify-between items-center border-b border-white/20 pb-4 group/item cursor-default">
                    <span className="font-medium text-white/90 group-hover/item:text-white transition-colors text-lg">Públicos</span>
                    <span className="font-black text-3xl group-hover/item:scale-110 transition-transform origin-right">141</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/20 pb-4 group/item cursor-default">
                    <span className="font-medium text-white/90 group-hover/item:text-white transition-colors text-lg">Uso Restrito</span>
                    <span className="font-black text-3xl group-hover/item:scale-110 transition-transform origin-right">46</span>
                  </div>
                  <div className="flex justify-between items-center group/item cursor-default pt-1">
                    <span className="font-medium text-white/90 group-hover/item:text-white transition-colors text-lg">Carga Rápida</span>
                    <span className="font-black text-3xl group-hover/item:scale-110 transition-transform origin-right">38</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Cities Infrastructure */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm"
            >
              <h3 className="text-slate-800 font-bold text-2xl mb-10 flex items-center gap-3">
                <MapPin className="text-[#f9b318]" size={28} /> Infraestrutura por Cidade
              </h3>
              <div className="space-y-7">
                {[
                  { name: 'Vitória', val: 51, max: 51 },
                  { name: 'Serra', val: 28, max: 51 },
                  { name: 'Vila Velha', val: 24, max: 51 },
                  { name: 'Guarapari', val: 17, max: 51 },
                  { name: 'Linhares', val: 17, max: 51 },
                ].map((city, index) => (
                  <div key={city.name} className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-32 text-right font-bold text-slate-500 group-hover:text-[#f9b318] transition-colors text-xl">
                      {city.name}
                    </div>
                    <div className="flex-1 h-12 bg-slate-50 rounded-2xl overflow-hidden relative border border-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(city.val / city.max) * 100}%` }}
                        transition={{ duration: 1.5, delay: 0.4 + (index * 0.1), ease: "easeOut" }}
                        className="h-full bg-[#f9b318] rounded-2xl relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      </motion.div>
                    </div>
                    <div className="w-16 font-black text-3xl text-slate-800 group-hover:text-[#f9b318] transition-colors">
                      {city.val}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-start gap-6 p-8 bg-slate-50 rounded-[2rem] text-slate-600 border border-slate-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm text-[#f9b318]">
                <Info size={28} />
              </div>
              <p className="pt-1 text-lg leading-relaxed">
                <strong>Fonte dos dados:</strong> Extraídos do portal <a href="https://carragados.com.br" target="_blank" rel="noreferrer" className="text-[#f9b318] font-bold hover:underline">Carragados.com.br</a>,
                plataforma referência que conta com mais de <strong className="text-slate-800">13.587 eletropostos mapeados</strong> e uma comunidade ativa de <strong className="text-slate-800">35 mil usuários</strong>.
              </p>
            </motion.div>
          </div>
        );
      case 'custo':
        return (
          <div className="space-y-8 pb-12">
            {/* Top Section: Cost & Margin vs Hybrid Model */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Custo vs Sugestão */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#f9b318] rounded-[2rem] p-10 text-white shadow-xl shadow-[#f9b318]/20 relative overflow-hidden group"
              >
                <div className="absolute -right-10 -top-10 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <TrendingUp size={250} />
                </div>
                <h3 className="text-white/90 font-bold uppercase tracking-widest text-xs mb-8">Análise de Rentabilidade</h3>

                <div className="flex flex-col gap-6 relative z-10">
                  <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/20">
                    <p className="text-white/80 text-sm font-medium mb-1">Custo Efetivo (Conta de Luz)</p>
                    <p className="text-3xl font-black">R$ 0,90 <span className="text-xl font-medium text-white/70">a</span> R$ 1,10 <span className="text-base font-normal text-white/70">/ kWh</span></p>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-lg transform group-hover:translate-x-2 transition-transform">
                    <p className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Preço Sugerido</p>
                    <p className="text-4xl font-black text-[#f9b318]">R$ 1,90 <span className="text-2xl font-medium text-slate-400">a</span> R$ 2,20 <span className="text-lg font-normal text-slate-400">/ kWh</span></p>
                    <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg text-sm font-bold">
                      <CheckCircle size={16} /> Margem Bruta de ~100%
                    </div>
                    <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                      Garante competitividade e rápida amortização do custo de hardware e manutenção.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Modelo Híbrido */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm flex flex-col justify-center relative overflow-hidden"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#f9b318]/10 flex items-center justify-center text-[#f9b318] mb-6">
                  <Unlock size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Modelo de Cobrança Híbrido</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  A estratégia ideal e mais praticada na região combina uma tarifa variável pelo consumo de energia com uma taxa fixa de destravamento para iniciar a recarga.
                </p>

                <div className="flex items-center gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <div className="flex-1">
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Taxa de Ativação</p>
                    <p className="text-3xl font-black text-slate-800">R$ 2,00</p>
                    <p className="text-slate-500 text-sm mt-1">Valor fixo por recarga</p>
                  </div>
                  <div className="w-px h-16 bg-slate-200"></div>
                  <div className="flex-1">
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Tarifa Variável</p>
                    <p className="text-3xl font-black text-[#f9b318]">R$ 2,00</p>
                    <p className="text-slate-500 text-sm mt-1">Média por kWh consumido</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Benchmarking Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm"
            >
              <h3 className="text-slate-800 font-bold text-2xl mb-8 flex items-center gap-3">
                <Building className="text-[#f9b318]" size={28} /> Benchmarking: Grande Vitória
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Shopping Vitória */}
                <div className="group p-6 rounded-2xl border border-slate-100 hover:border-[#f9b318]/50 hover:shadow-lg hover:shadow-[#f9b318]/5 transition-all cursor-default">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-4">
                    <Store size={24} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg mb-4">Shopping Vitória</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Energia</span>
                      <span className="font-bold text-slate-700">R$ 2,50 <span className="text-sm font-normal text-slate-400">/ kWh</span></span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Ativação</span>
                      <span className="font-bold text-slate-700">R$ 2,00</span>
                    </div>
                  </div>
                </div>

                {/* EDP Charge */}
                <div className="group p-6 rounded-2xl border border-slate-100 hover:border-[#f9b318]/50 hover:shadow-lg hover:shadow-[#f9b318]/5 transition-all cursor-default relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-[#f9b318] text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-bl-xl">Referência</div>
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-4">
                    <Zap size={24} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg mb-1">EDP Charge</h4>
                  <p className="text-xs text-slate-400 mb-4 h-4">Praia de Camburi / Bento Ferreira</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Energia</span>
                      <span className="font-bold text-slate-700">R$ 2,00 <span className="text-sm font-normal text-slate-400">/ kWh</span></span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Ativação</span>
                      <span className="font-bold text-slate-700">R$ 2,00</span>
                    </div>
                  </div>
                </div>

                {/* Quality Hotel */}
                <div className="group p-6 rounded-2xl border border-slate-100 hover:border-[#f9b318]/50 hover:shadow-lg hover:shadow-[#f9b318]/5 transition-all cursor-default">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#f9b318] group-hover:bg-[#f9b318]/10 transition-colors mb-4">
                    <Building size={24} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg mb-4">Quality Hotel</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Energia</span>
                      <span className="font-bold text-slate-700">R$ 1,89 <span className="text-sm font-normal text-slate-400">/ kWh</span></span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Ativação</span>
                      <span className="font-bold text-slate-700">R$ 2,00</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-start gap-6 p-8 bg-slate-50 rounded-[2rem] text-slate-600 border border-slate-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm text-[#f9b318]">
                <Info size={28} />
              </div>
              <p className="pt-1 text-lg leading-relaxed">
                <strong>Fonte dos dados:</strong> Informações extraídas da própria <strong className="text-slate-800">EDP</strong>,
                incluindo dados de operação da sua divisão de mobilidade no ES (EDP Charge).
              </p>
            </motion.div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex -m-6 bg-white rounded-[2.5rem] overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 p-12 overflow-y-auto custom-scrollbar">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-6xl mx-auto"
        >
          <div className="mb-12">
            <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">
              {subTabs.find(t => t.id === activeSubTab)?.label}
            </h1>
            <p className="text-xl text-slate-500 font-medium">
              Apresentação estratégica de dados e infraestrutura.
            </p>
          </div>

          {renderContent()}
        </motion.div>
      </div>

      {/* Right Sidebar for Sub-navigation */}
      <div className="w-80 border-l border-slate-100 bg-slate-50/50 flex flex-col">
        <div className="p-8 flex flex-col gap-3 flex-1">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 px-2">Apresentação</h2>
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-base font-bold transition-all text-left relative group ${
                  isActive
                    ? 'bg-[#f9b318] text-white shadow-xl shadow-[#f9b318]/30 scale-105 origin-left'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800 hover:shadow-sm'
                }`}
              >
                <Icon size={22} className={isActive ? 'text-white relative z-10' : 'text-slate-400 group-hover:text-[#f9b318] transition-colors'} />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
        
        {/* Fontes Utilizadas */}
        <div className="p-8 border-t border-slate-200/60 bg-slate-100/50">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Info size={14} /> Fontes Utilizadas
          </h3>
          <ul className="space-y-3 text-xs text-slate-500">
            <li><strong className="text-slate-700">carregado.com.br</strong><br/>Maior ecossistema de carregadores e veículos do Brasil.</li>
            <li><strong className="text-slate-700">edp.com</strong><br/>Valor do kWh na região e detalhes da plataforma.</li>
            <li><strong className="text-slate-700">plugshare.com</strong><br/>Valor do kWh (custo e venda).</li>
            <li><strong className="text-slate-700">grandevitoria.com</strong><br/>Dados de obras.</li>
            <li><strong className="text-slate-700">sinduscon-es.com.br</strong><br/>Obras e insights de construção na Grande Vitória.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
