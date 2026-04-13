import React, { useState } from 'react';
import { 
  Hotel, ShoppingBag, Fuel, ShoppingCart, 
  Building, Building2, Hospital, GraduationCap, 
  Truck, MapPin, Target, Lightbulb, CheckCircle2, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = [
  {
    id: 'supermercados',
    title: 'Supermercados e Atacarejos',
    icon: ShoppingCart,
    searchQuery: 'Supermercados',
    why: 'É um nicho excelente para recarga durante compras de 30 a 90 minutos. O cliente resolve duas coisas ao mesmo tempo, e a loja pode usar isso como diferencial de fidelização.',
    where: ['Supermercados premium', 'Redes regionais', 'Atacarejos com grande estacionamento']
  },
  {
    id: 'hoteis',
    title: 'Hotéis e Pousadas',
    icon: Hotel,
    searchQuery: 'Hotéis e Pousadas',
    why: 'Hóspedes de VEs priorizam locais com recarga para pernoite (recarga de destino). É um diferencial competitivo enorme para o estabelecimento atrair clientes de alto poder aquisitivo.',
    where: ['Hotéis de luxo e resorts', 'Pousadas em rotas turísticas', 'Hotéis executivos próximos a aeroportos']
  },
  {
    id: 'shoppings',
    title: 'Shoppings',
    icon: ShoppingBag,
    searchQuery: 'Shopping Centers',
    why: 'Tempo de permanência ideal (1 a 3 horas). Atrai clientes e aumenta o tempo de permanência no local, gerando mais consumo nas lojas.',
    where: ['Shoppings centers de grande porte', 'Shoppings premium', 'Centros comerciais a céu aberto (strip malls)']
  },
  {
    id: 'postos',
    title: 'Postos de Combustíveis',
    icon: Fuel,
    searchQuery: 'Postos de Combustíveis',
    why: 'Transição natural do modelo de negócio. Essencial para recarga rápida (DC) em rodovias e recarga de conveniência em vias urbanas de grande fluxo.',
    where: ['Postos em rodovias de grande movimento', 'Postos urbanos com conveniência premium', 'Redes de postos com foco em inovação']
  },
  {
    id: 'condominios',
    title: 'Condomínios Residenciais',
    icon: Building,
    searchQuery: 'Condomínios Residenciais',
    why: 'A maior parte das recargas ocorre em casa. A adequação de condomínios antigos e a infraestrutura em novos empreendimentos é uma demanda crescente e obrigatória.',
    where: ['Condomínios de alto padrão', 'Novos empreendimentos imobiliários', 'Condomínios horizontais (casas)']
  },
  {
    id: 'corporativos',
    title: 'Prédios Corporativos',
    icon: Building2,
    searchQuery: 'Prédios Comerciais e Corporativos',
    why: 'Recarga de destino durante o horário de trabalho. Ajuda nas metas ESG das empresas e serve como benefício para funcionários e diretores.',
    where: ['Prédios comerciais de alto padrão (Triple A)', 'Centros empresariais', 'Sedes de grandes corporações']
  },
  {
    id: 'hospitais',
    title: 'Hospitais e Centros Médicos',
    icon: Hospital,
    searchQuery: 'Hospitais e Clínicas',
    why: 'Locais com tempo de permanência previsível (consultas, exames, visitas). Oferece comodidade para médicos (que adotam VEs rapidamente) e pacientes.',
    where: ['Hospitais privados de grande porte', 'Complexos médicos e clínicas premium', 'Laboratórios de excelência']
  },
  {
    id: 'universidades',
    title: 'Universidades',
    icon: GraduationCap,
    searchQuery: 'Universidades',
    why: 'Público jovem e inovador, além de professores e funcionários que passam grande parte do dia no campus. Reforça o compromisso da instituição com a sustentabilidade.',
    where: ['Universidades privadas', 'Campi com grandes áreas de estacionamento', 'Centros de pesquisa e tecnologia']
  },
  {
    id: 'frotas',
    title: 'Frotas e Locadoras',
    icon: Truck,
    searchQuery: 'Locadoras de Veículos e Logística',
    why: 'A eletrificação de frotas reduz drasticamente os custos operacionais (TCO). Precisam de infraestrutura dedicada em seus pátios para recarga noturna.',
    where: ['Locadoras de veículos', 'Empresas de logística e last-mile', 'Frotas corporativas e de serviços públicos']
  }
];

export const MarketOpportunitiesScreen: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [location, setLocation] = useState('São Paulo, SP');
  const [searchInput, setSearchInput] = useState('São Paulo, SP');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setLocation(searchInput);
    }
  };

  const mapQuery = `${activeCategory.searchQuery} em ${location}`;

  return (
    <div className="h-full flex flex-col animate-fade-in-up">
      <div className="mb-6 flex items-center gap-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-slate-50 transition-colors text-slate-500 shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Plataforma de Prospecção</h2>
          <p className="text-slate-500 mt-1">Descubra e mapeie oportunidades de negócios para instalação de eletropostos.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Sidebar Categories */}
        <div className="w-full lg:w-80 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
          <div className="glass-panel p-4 sticky top-0 z-10">
            <form onSubmit={handleSearch} className="relative">
              <input 
                type="text" 
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Buscar cidade ou região..."
                className="w-full pl-10 pr-4 py-2 bg-white/50 backdrop-blur-sm border border-slate-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-fotusblue/50 focus:border-fotusblue transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            </form>
          </div>

          <div className="space-y-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory.id === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${
                    isActive 
                      ? 'bg-fotusblue/90 backdrop-blur-md text-white shadow-lg shadow-fotusblue/30 border border-fotusblue/50' 
                      : 'glass-panel text-slate-600 hover:bg-white/60'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-white/20' : 'bg-slate-100/50 text-slate-500'}`}>
                    <Icon size={18} />
                  </div>
                  <span className="font-semibold text-sm">{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col gap-6 min-h-0">
          {/* Info Cards */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 shrink-0"
            >
              {/* Por que buscar? */}
              <div className="glass-panel p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-fotusorange/20 rounded-bl-full -z-0 filter blur-xl" />
                <div className="flex items-center gap-2 mb-3 relative z-10">
                  <Lightbulb className="text-fotusorange" size={20} />
                  <h3 className="font-bold text-slate-800">Por que buscar?</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed relative z-10">
                  {activeCategory.why}
                </p>
              </div>

              {/* Onde buscar? */}
              <div className="glass-panel p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/20 rounded-bl-full -z-0 filter blur-xl" />
                <div className="flex items-center gap-2 mb-3 relative z-10">
                  <Target className="text-emerald-500" size={20} />
                  <h3 className="font-bold text-slate-800">Onde buscar? (Ideal para)</h3>
                </div>
                <ul className="space-y-2 relative z-10">
                  {activeCategory.where.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Map Area */}
          <div className="flex-1 glass-panel overflow-hidden relative min-h-[400px] p-1">
            <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/50 shadow-lg flex items-center gap-2">
              <MapPin className="text-fotusblue" size={18} />
              <span className="text-sm font-bold text-slate-800">
                Buscando: {activeCategory.title} em {location}
              </span>
            </div>
            <div className="w-full h-full rounded-[20px] overflow-hidden">
                <iframe
                title="Google Maps Prospecting"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
