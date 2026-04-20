import React, { useState, useEffect } from 'react';
import { formatCurrency, formatNumber } from '../../utils';
import { Trash2, FileText, Download, Search, Calendar, ArrowLeft } from 'lucide-react';
import { ProposalPrintView } from '../ProposalPrintView';
import { supabase, isSupabaseConfigured } from '../../supabaseClient';

const MOCK_PROPOSALS = [
  {
    id: 1,
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    clientName: 'Supermercado Pague Menos',
    clientPhone: '(11) 98765-4321',
    params: { baseInvestment: 110000, power: 60, pricePerKwh: 2.5, costPerKwh: 0.9, infraCost: 20000, projectCost: 15000, customEquipments: [] },
    results: { monthlyEnergy: 7200, grossRevenue: 18000, totalCosts: 9360, netRevenue: 8640, paybackMonths: 16.7, annualROI: 71.5, totalInvestmentCalc: 145000, annualProfit: 103680 }
  },
  {
    id: 2,
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
    clientName: 'Hotel Ibis',
    clientPhone: '(11) 91234-5678',
    params: { baseInvestment: 130000, power: 80, pricePerKwh: 2.5, costPerKwh: 0.9, infraCost: 25000, projectCost: 15000, customEquipments: [] },
    results: { monthlyEnergy: 9600, grossRevenue: 24000, totalCosts: 12480, netRevenue: 11520, paybackMonths: 14.7, annualROI: 81.3, totalInvestmentCalc: 170000, annualProfit: 138240 }
  },
  {
    id: 3,
    date: new Date(Date.now() - 86400000 * 10).toISOString(),
    clientName: 'Condomínio Alphaville',
    clientPhone: '(11) 99999-8888',
    params: { baseInvestment: 220000, power: 120, pricePerKwh: 2.5, costPerKwh: 0.9, infraCost: 30000, projectCost: 20000, customEquipments: [] },
    results: { monthlyEnergy: 14400, grossRevenue: 36000, totalCosts: 18720, netRevenue: 17280, paybackMonths: 15.6, annualROI: 76.8, totalInvestmentCalc: 270000, annualProfit: 207360 }
  }
];

interface SavedSimulationsScreenProps {
  user?: any;
  isGuest?: boolean;
}

export const SavedSimulationsScreen: React.FC<SavedSimulationsScreenProps> = ({ user, isGuest }) => {
  const [simulations, setSimulations] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [printingProposal, setPrintingProposal] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProposals = async () => {
      setLoading(true);
      let localSaved = JSON.parse(localStorage.getItem('fotus_simulations') || '[]');
      
      // Filter local saved by user if not guest, though local storage might be mixed
      if (user && !isGuest) {
        localSaved = localSaved.filter((sim: any) => sim.user_id === user.id || !sim.user_id);
      }

      if (isSupabaseConfigured && !isGuest && user) {
        try {
          const { data, error } = await supabase
            .from('proposals')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

          if (error) throw error;

          // Map DB fields to local format
          const dbProposals = data.map(item => ({
            id: item.id,
            date: item.created_at,
            clientName: item.client_name,
            clientPhone: item.client_phone,
            logoUrl: item.logo_url,
            params: item.params,
            results: item.results
          }));

          setSimulations([...dbProposals, ...localSaved]);
        } catch (err) {
          console.error('Erro ao buscar propostas do Supabase:', err);
          setSimulations([...localSaved, ...MOCK_PROPOSALS]);
        }
      } else {
        setSimulations([...localSaved, ...MOCK_PROPOSALS]);
      }
      setLoading(false);
    };

    fetchProposals();
  }, [user, isGuest]);

  const handleDelete = async (id: number | string) => {
    // Optimistic update
    const updated = simulations.filter(sim => sim.id !== id);
    setSimulations(updated);

    // If it's a string ID (uuid from Supabase), delete from DB
    if (typeof id === 'string' && !isGuest && user) {
      try {
        await supabase.from('proposals').delete().eq('id', id);
      } catch (err) {
        console.error('Erro ao deletar do Supabase:', err);
      }
    } else {
      // Delete from local storage
      const saved = JSON.parse(localStorage.getItem('fotus_simulations') || '[]');
      const updatedSaved = saved.filter((sim: any) => sim.id !== id);
      localStorage.setItem('fotus_simulations', JSON.stringify(updatedSaved));
    }
  };

  const handleGenerateProposal = (sim: any) => {
    setPrintingProposal(sim);
  };

  const filteredSimulations = simulations.filter(sim => {
    const matchesSearch = sim.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          sim.clientPhone?.includes(searchTerm);
    const matchesDate = dateFilter ? sim.date.startsWith(dateFilter) : true;
    return matchesSearch && matchesDate;
  });

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fotusorange"></div>
      </div>
    );
  }

  if (printingProposal) {
    return (
      <div className="w-full bg-white min-h-screen">
        <div className="print:hidden p-4 bg-slate-100 border-b flex justify-between items-center sticky top-0 z-50">
          <button 
            onClick={() => setPrintingProposal(null)}
            className="px-4 py-2 bg-white border rounded-lg text-slate-700 font-medium hover:bg-slate-50"
          >
            Voltar
          </button>
          <div className="text-slate-500 text-sm">
            Pressione <kbd className="bg-slate-200 px-1 rounded">Ctrl</kbd> + <kbd className="bg-slate-200 px-1 rounded">P</kbd> para imprimir ou salvar como PDF
          </div>
          <button 
            onClick={() => window.print()}
            className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90"
          >
            Imprimir
          </button>
        </div>
        <div className="max-w-4xl mx-auto bg-white shadow-xl my-8 print:shadow-none print:my-0">
          <ProposalPrintView 
            clientName={printingProposal.clientName}
            clientPhone={printingProposal.clientPhone}
            date={printingProposal.date}
            logoUrl={printingProposal.logoUrl}
            chargerName={`Carregador ${printingProposal.params.power}kW`}
            params={printingProposal.params}
            results={printingProposal.results}
            scenario="Realista (2 a 6 carros/dia - 240kWh)"
          />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6 animate-fade-in-up">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Propostas</h2>
              <p className="text-slate-500 mt-1">Gerencie suas propostas comerciais salvas.</p>
            </div>
          </div>
        </div>

      <div className="glass-panel p-4 flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por cliente ou telefone..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/50 backdrop-blur-sm border border-slate-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-fotusblue/50 focus:border-fotusblue transition-all"
          />
        </div>
        <div className="relative w-full md:w-48">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="date" 
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/50 backdrop-blur-sm border border-slate-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-fotusblue/50 focus:border-fotusblue transition-all"
          />
        </div>
      </div>
      
      {filteredSimulations.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-slate-500 glass-panel">
          <FileText size={48} className="mb-4 text-slate-300" />
          <p className="text-lg font-medium">Nenhuma proposta encontrada.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSimulations.map((sim) => (
            <div key={sim.id} className="glass-panel p-6 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    {sim.clientName ? `Cliente: ${sim.clientName}` : 'Simulação'}
                  </h3>
                  {sim.clientPhone && <p className="text-xs text-slate-500 mb-1">{sim.clientPhone}</p>}
                  <p className="text-xs text-slate-400">{new Date(sim.date).toLocaleDateString()}</p>
                </div>
                <button 
                  onClick={() => handleDelete(sim.id)}
                  className="text-slate-400 hover:text-rose-500 transition-colors"
                  title="Excluir"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Investimento:</span>
                  <span className="font-bold text-slate-800">{formatCurrency(sim.params.baseInvestment)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Potência:</span>
                  <span className="font-bold text-slate-800">{sim.params.power} kW</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Lucro Líquido:</span>
                  <span className="font-bold text-primary">{formatCurrency(sim.results.netRevenue)}/mês</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">ROI:</span>
                  <span className="font-bold text-brandblue">{formatNumber(sim.results.annualROI, 1)}% a.a.</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Payback:</span>
                  <span className="font-bold text-primary">{formatNumber(sim.results.paybackMonths, 1)} meses</span>
                </div>
              </div>

              <button 
                onClick={() => handleGenerateProposal(sim)}
                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-xl text-sm font-bold transition-colors"
              >
                <Download size={16} />
                Gerar Proposta
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
};
