import React, { useState, useEffect, useRef } from 'react';
import { SliderInput } from './SliderInput';
import { formatCurrency, formatNumber } from '../utils';
import { Calculator, TrendingUp, Building2, Settings2, Save, BarChart3, Zap, Plus, Trash2, FileText, Image as ImageIcon, Lightbulb } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, ReferenceLine } from 'recharts';
import { ProposalPrintView } from './ProposalPrintView';
import { supabase, isSupabaseConfigured } from '../supabaseClient';

type GroupType = 'B' | 'A' | 'B_OPT';
type ScenarioType = 'conservative' | 'realistic' | 'optimistic';

const CHARGER_MODELS = [
  { id: 'beny_60', name: 'Beny DC 60kW', power: 60, price: 110000 },
  { id: 'beny_80', name: 'Beny DC 80kW', power: 80, price: 130000 },
  { id: 'custom', name: 'Personalizado', power: 60, price: 110000 },
];

interface InvestmentCalculatorProps {
  user?: any;
  isGuest?: boolean;
  onNavigate?: (tab: string) => void;
}

export const InvestmentCalculator: React.FC<InvestmentCalculatorProps> = ({ user, isGuest, onNavigate }) => {
  const [selectedCharger, setSelectedCharger] = useState(CHARGER_MODELS[0].id);
  const [baseInvestment, setBaseInvestment] = useState<number>(110000); 
  const [power, setPower] = useState<number>(60); 
  
  const [pricePerKwh, setPricePerKwh] = useState<number>(2.50); 
  const [costPerKwh, setCostPerKwh] = useState<number>(0.90); 

  const [groupType, setGroupType] = useState<GroupType>('B');
  const [infraCost, setInfraCost] = useState<number>(20000); 
  const [projectCost, setProjectCost] = useState<number>(15000);
  const [customEquipments, setCustomEquipments] = useState<{id: number, name: string, value: number}[]>([]);
  const [newEqName, setNewEqName] = useState('');
  const [newEqValue, setNewEqValue] = useState<number>(0);

  const [contractedDemand, setContractedDemand] = useState<number>(75); 
  const [demandKwPrice, setDemandKwPrice] = useState<number>(40.00); 

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChargerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const chargerId = e.target.value;
    setSelectedCharger(chargerId);
    
    if (chargerId !== 'custom') {
      const charger = CHARGER_MODELS.find(c => c.id === chargerId);
      if (charger) {
        setPower(charger.power);
        setBaseInvestment(charger.price);
      }
    }
  };

  const handleAddEquipment = () => {
    if (newEqName.trim() && newEqValue > 0) {
      setCustomEquipments([...customEquipments, { id: Date.now(), name: newEqName, value: newEqValue }]);
      setNewEqName('');
      setNewEqValue(0);
    }
  };

  const handleRemoveEquipment = (id: number) => {
    setCustomEquipments(customEquipments.filter(eq => eq.id !== id));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const [results, setResults] = useState({
    monthlyEnergy: 0,
    grossRevenue: 0,
    totalCosts: 0,
    netRevenue: 0,
    paybackMonths: 0,
    annualROI: 0,
    totalInvestmentCalc: 0,
    annualProfit: 0
  });

  const [chartData, setChartData] = useState<any[]>([]);
  const [breakdownData, setBreakdownData] = useState<any[]>([]);

  const calculateResults = () => {
    // Fixed realistic scenario: 240kWh/day
    const dailyEnergy = 240;

    const daysInMonth = 30;
    const monthlyEnergy = dailyEnergy * daysInMonth; 
    const grossRevenue = monthlyEnergy * pricePerKwh;
    
    const taxRate = 0.16; 
    const mgmtRate = 0.08; 
    const taxes = grossRevenue * taxRate;
    const managementFee = grossRevenue * mgmtRate;
    const energyCost = monthlyEnergy * costPerKwh;
    
    let additionalMonthlyFixedCost = 0;
    
    const totalCustomEq = customEquipments.reduce((acc, eq) => acc + eq.value, 0);
    const totalInfra = infraCost + projectCost + totalCustomEq;
    let totalInvestmentCalc = baseInvestment + totalInfra;

    if (groupType === 'A') {
        additionalMonthlyFixedCost = contractedDemand * demandKwPrice * 1.45;
    }

    const totalCosts = taxes + managementFee + energyCost + additionalMonthlyFixedCost;
    const netRevenue = grossRevenue - totalCosts;
    
    const paybackMonths = netRevenue > 0 ? totalInvestmentCalc / netRevenue : 0;
    const annualProfit = netRevenue * 12;
    const annualROI = totalInvestmentCalc > 0 ? (annualProfit / totalInvestmentCalc) * 100 : 0;

    return {
      monthlyEnergy,
      grossRevenue,
      totalCosts,
      netRevenue,
      paybackMonths,
      annualROI,
      totalInvestmentCalc,
      annualProfit,
      taxes,
      managementFee,
      energyCost,
      additionalMonthlyFixedCost
    };
  };

  useEffect(() => {
    const currentResults = calculateResults();
    setResults(currentResults);

    const data = [];
    let currentBalance = -currentResults.totalInvestmentCalc;
    for (let year = 0; year <= 5; year++) {
      data.push({
        year: `Ano ${year}`,
        saldo: currentBalance,
        receita: year === 0 ? 0 : currentResults.annualProfit,
        investimento: year === 0 ? -currentResults.totalInvestmentCalc : 0
      });
      currentBalance += currentResults.annualProfit;
    }
    setChartData(data);

    setBreakdownData([
      { name: 'Impostos (16%)', value: currentResults.taxes, fill: '#ef4444' },
      { name: 'Gestão (8%)', value: currentResults.managementFee, fill: '#f97316' },
      { name: 'Custo Energia', value: currentResults.energyCost, fill: '#eab308' },
      ...(currentResults.additionalMonthlyFixedCost > 0 ? [{ name: 'Custo Fixo (Demanda)', value: currentResults.additionalMonthlyFixedCost, fill: '#8b5cf6' }] : []),
      { name: 'Lucro Líquido', value: currentResults.netRevenue, fill: '#10b981' }
    ]);

  }, [power, pricePerKwh, costPerKwh, baseInvestment, groupType, infraCost, projectCost, customEquipments, contractedDemand, demandKwPrice]);

  const handleSaveSimulation = async () => {
    if (!clientName) {
      alert('Por favor, preencha o nome do cliente antes de salvar.');
      return;
    }
    const simulation = {
      id: Date.now(),
      date: new Date().toISOString(),
      clientName,
      clientPhone,
      logoUrl,
      params: { baseInvestment, power, pricePerKwh, costPerKwh, groupType, infraCost, projectCost, customEquipments },
      results: calculateResults(),
      user_id: user?.id || 'guest'
    };

    if (isSupabaseConfigured && !isGuest && user) {
      try {
        const { error } = await supabase.from('proposals').insert([
          {
            user_id: user.id,
            client_name: clientName,
            client_phone: clientPhone,
            logo_url: logoUrl,
            params: simulation.params,
            results: simulation.results,
            created_at: simulation.date
          }
        ]);
        if (error) throw error;
        alert('Proposta salva na nuvem com sucesso!');
        if (onNavigate) onNavigate('saved');
        return;
      } catch (err: any) {
        console.error('Erro ao salvar no Supabase:', err);
        // Fallback silencioso para o localStorage
      }
    }

    // Salva localmente (convidado, modo offline ou fallback)
    const saved = JSON.parse(localStorage.getItem('fotus_simulations') || '[]');
    saved.push(simulation);
    localStorage.setItem('fotus_simulations', JSON.stringify(saved));
    alert('Proposta salva com sucesso!');
    if (onNavigate) onNavigate('saved');
  };

  const handleGenerateProposal = () => {
    if (!clientName) {
      alert('Por favor, preencha o nome do cliente para gerar a proposta.');
      return;
    }
    setIsPrinting(true);
  };

  if (isPrinting) {
    return (
      <div className="w-full bg-white min-h-screen">
        <div className="print:hidden p-4 bg-slate-100 border-b flex justify-between items-center sticky top-0 z-50">
          <button 
            onClick={() => setIsPrinting(false)}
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
            clientName={clientName}
            clientPhone={clientPhone}
            date={new Date().toISOString()}
            logoUrl={logoUrl}
            chargerName={CHARGER_MODELS.find(c => c.id === selectedCharger)?.name || 'Personalizado'}
            params={{
              baseInvestment,
              power,
              pricePerKwh,
              costPerKwh,
              infraCost,
              projectCost,
              customEquipments
            }}
            results={results}
            scenario="Realista (2 a 6 carros/dia - 240kWh)"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left Column: Form */}
      <div className="lg:col-span-5 space-y-8">
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-sm">
                    <Calculator size={24} strokeWidth={2} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight">Parâmetros</h3>
                    <p className="text-sm text-slate-500 font-medium">Ajuste as variáveis do projeto</p>
                </div>
            </div>
            <div className="flex gap-2">
                <button 
                    onClick={handleSaveSimulation}
                    className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm"
                >
                    <Save size={16} />
                    Salvar
                </button>
                <button 
                    onClick={handleGenerateProposal}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm"
                >
                    <FileText size={16} />
                    Gerar Proposta
                </button>
            </div>
        </div>

        <div className="space-y-6">
          
          <div className="glass-panel p-4 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-slate-800">Dados do Cliente</h4>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 text-xs font-bold text-primary hover:text-primary/80 transition-colors"
              >
                <ImageIcon size={14} />
                {logoUrl ? 'Trocar Logo' : 'Adicionar Logo'}
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleLogoUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
            {logoUrl && (
              <div className="mb-4">
                <img src={logoUrl} alt="Logo do Cliente" className="h-12 object-contain rounded-md" />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block uppercase tracking-widest">Nome</label>
                <input 
                  type="text" 
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Nome do cliente"
                  className="w-full bg-white/50 backdrop-blur-sm border border-slate-200/50 text-slate-800 text-sm rounded-xl focus:ring-primary focus:border-primary block p-2.5 shadow-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block uppercase tracking-widest">Telefone</label>
                <input 
                  type="tel" 
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="(00) 00000-0000"
                  className="w-full bg-white/50 backdrop-blur-sm border border-slate-200/50 text-slate-800 text-sm rounded-xl focus:ring-primary focus:border-primary block p-2.5 shadow-sm"
                />
              </div>
            </div>
          </div>

          <div className="glass-panel p-4">
            <label className="text-xs font-bold text-slate-500 mb-3 flex items-center gap-2 uppercase tracking-widest">
              <Zap size={14} className="text-primary"/> Modelo do Carregador
            </label>
            <select 
              value={selectedCharger}
              onChange={handleChargerChange}
              className="w-full bg-white/50 backdrop-blur-sm border border-slate-200/50 text-slate-800 text-sm rounded-xl focus:ring-primary focus:border-primary block p-2.5 shadow-sm mb-4"
            >
              {CHARGER_MODELS.map(charger => (
                <option key={charger.id} value={charger.id}>{charger.name}</option>
              ))}
            </select>

            <SliderInput
              label="Investimento Equipamentos"
              value={baseInvestment}
              min={1000}
              max={500000}
              step={1000}
              onChange={(val) => {
                setBaseInvestment(val);
                setSelectedCharger('custom');
              }}
              formatFn={(v) => formatCurrency(v)}
              inputWidth="w-36" 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <SliderInput label="Venda / kWh" value={pricePerKwh} min={0.50} max={5.00} step={0.10} onChange={setPricePerKwh} formatFn={formatCurrency} inputWidth="w-28" />
              <SliderInput label="Custo / kWh" value={costPerKwh} min={0.10} max={3.00} step={0.05} onChange={setCostPerKwh} formatFn={formatCurrency} inputWidth="w-28" />
          </div>

          <div className="glass-panel p-4 space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-200/50 pb-3">
                <Building2 size={16} className="text-primary"/>
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    Custos de Infraestrutura e Adequação
                </h4>
            </div>

            <SliderInput 
                label="Infraestrutura Base"
                value={infraCost}
                min={0}
                max={200000}
                step={1000}
                onChange={setInfraCost}
                formatFn={formatCurrency}
                inputWidth="w-36"
            />

            <SliderInput 
                label="Projeto de Eng. e Mão de Obra"
                value={projectCost}
                min={0}
                max={100000}
                step={1000}
                onChange={setProjectCost}
                formatFn={formatCurrency}
                inputWidth="w-36"
            />

            <div className="pt-2">
              <label className="text-xs font-bold text-slate-500 mb-2 block uppercase tracking-widest">Equipamentos / Serviços Adicionais</label>
              <div className="flex gap-2 mb-3">
                <input 
                  type="text" 
                  value={newEqName}
                  onChange={(e) => setNewEqName(e.target.value)}
                  placeholder="Nome do item"
                  className="flex-1 bg-white/50 backdrop-blur-sm border border-slate-200/50 text-slate-800 text-sm rounded-xl focus:ring-primary focus:border-primary block p-2 shadow-sm"
                />
                <input 
                  type="number" 
                  value={newEqValue || ''}
                  onChange={(e) => setNewEqValue(Number(e.target.value))}
                  placeholder="Valor"
                  className="w-28 bg-white/50 backdrop-blur-sm border border-slate-200/50 text-slate-800 text-sm rounded-xl focus:ring-primary focus:border-primary block p-2 shadow-sm"
                />
                <button 
                  onClick={handleAddEquipment}
                  className="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-sm shrink-0"
                >
                  <Plus size={18} />
                </button>
              </div>
              
              {customEquipments.length > 0 && (
                <div className="space-y-2">
                  {customEquipments.map(eq => (
                    <div key={eq.id} className="flex items-center justify-between bg-white/40 p-2 rounded-lg border border-slate-200/50">
                      <span className="text-sm text-slate-700">{eq.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-slate-800">{formatCurrency(eq.value)}</span>
                        <button onClick={() => handleRemoveEquipment(eq.id)} className="text-rose-500 hover:text-rose-600">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200/50 mt-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">Total Adicionais</span>
                    <span className="text-sm font-bold text-primary">{formatCurrency(customEquipments.reduce((acc, eq) => acc + eq.value, 0))}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
              <label className="text-xs font-bold text-slate-500 mb-3 flex items-center gap-2 uppercase tracking-widest">
                  <Settings2 size={14} className="text-primary"/> Grupo de Consumo
              </label>
              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                  <button 
                      onClick={() => setGroupType('B')}
                      className={`py-2 rounded-lg text-xs font-bold transition-all duration-300 ${groupType === 'B' ? 'bg-white text-primary shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-200'}`}
                  >
                      Grupo B
                  </button>
                  <button 
                      onClick={() => setGroupType('A')}
                      className={`py-2 rounded-lg text-xs font-bold transition-all duration-300 ${groupType === 'A' ? 'bg-white text-primary shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-200'}`}
                  >
                      Grupo A
                  </button>
                  <button 
                      onClick={() => setGroupType('B_OPT')}
                      className={`py-2 rounded-lg text-xs font-bold transition-all duration-300 ${groupType === 'B_OPT' ? 'bg-white text-primary shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-200'}`}
                  >
                      B Optante
                  </button>
              </div>
          </div>

          {groupType === 'A' && (
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mt-4 animate-fade-in-up">
                  <div className="flex items-center gap-2 mb-6 border-b border-primary/20 pb-3">
                      <Settings2 size={16} className="text-primary"/>
                      <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest">
                          Configuração Grupo A
                      </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <SliderInput 
                          label="Demanda"
                          value={contractedDemand}
                          min={30}
                          max={500}
                          unit="kW"
                          onChange={setContractedDemand}
                          inputWidth="w-24"
                      />
                      <SliderInput 
                          label="Valor kW"
                          value={demandKwPrice}
                          min={10}
                          max={100}
                          step={0.50}
                          onChange={setDemandKwPrice}
                          formatFn={formatCurrency}
                          inputWidth="w-28"
                      />
                  </div>
              </div>
          )}
        </div>
      </div>

      {/* Right Column: Results & Chart */}
      <div className="lg:col-span-7 flex flex-col gap-6">

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-panel p-5 flex flex-col justify-between shadow-sm">
                <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider mb-2">Faturamento Mensal</span>
                <div className="text-xl font-bold text-slate-800 tracking-tight">
                    {formatCurrency(results.grossRevenue)}
                </div>
            </div>

            <div className="glass-panel p-5 flex flex-col justify-between shadow-sm">
                <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider mb-2">Custos Mensais</span>
                <div className="text-xl font-bold text-rose-500 tracking-tight">
                    - {formatCurrency(results.totalCosts)}
                </div>
            </div>

            <div className="col-span-2 sm:col-span-2 glass-panel-accent p-5 flex flex-col justify-between">
                <span className="text-[10px] uppercase text-white/80 font-bold tracking-widest mb-1 block">Lucro Líquido Mensal</span>
                <div className="text-3xl font-bold text-white tracking-tight">
                    {formatCurrency(results.netRevenue)}
                </div>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-4 text-center flex flex-col items-center justify-center">
                <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">ROI Anual</span>
                <span className="text-2xl font-bold text-brandblue">{formatNumber(results.annualROI, 1)}%</span>
            </div>

            <div className="glass-panel p-4 text-center flex flex-col items-center justify-center">
                 <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Payback</span>
                 <span className="text-2xl font-bold text-brandblue">
                    {results.paybackMonths > 0 && results.paybackMonths < 120 
                        ? `${formatNumber(results.paybackMonths, 1)} meses` 
                        : "---"}
                 </span>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-panel p-6 shadow-sm flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <TrendingUp size={18} className="text-primary" />
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Evolução do Capital</h3>
                    </div>
                    {results.paybackMonths > 0 && results.paybackMonths < 120 && (
                        <span className="text-[11px] font-bold text-primary bg-primary/10 px-3 py-1 rounded-full whitespace-nowrap">
                            Payback: {formatNumber(results.paybackMonths, 1)} meses
                        </span>
                    )}
                </div>

                {/* KPI mini-cards */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                    <div className="rounded-xl p-2.5 text-center bg-rose-50 border border-rose-100">
                        <span className="block text-[9px] text-rose-500 uppercase font-bold tracking-wider mb-0.5">Investimento</span>
                        <span className="block text-xs font-bold text-rose-600">{formatCurrency(results.totalInvestmentCalc)}</span>
                    </div>
                    <div className="rounded-xl p-2.5 text-center bg-emerald-50 border border-emerald-100">
                        <span className="block text-[9px] text-emerald-600 uppercase font-bold tracking-wider mb-0.5">Lucro / Ano</span>
                        <span className="block text-xs font-bold text-emerald-600">{formatCurrency(results.annualProfit)}</span>
                    </div>
                    <div className="rounded-xl p-2.5 text-center bg-primary/5 border border-primary/20">
                        <span className="block text-[9px] text-primary uppercase font-bold tracking-wider mb-0.5">Saldo em 5 Anos</span>
                        <span className="block text-xs font-bold text-primary">{formatCurrency(chartData[chartData.length - 1]?.saldo || 0)}</span>
                    </div>
                </div>

                {/* Chart */}
                <div className="w-full" style={{ height: 240 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%"   stopColor="#10b981" stopOpacity={0.30} />
                                    <stop offset="45%"  stopColor="#10b981" stopOpacity={0.06} />
                                    <stop offset="55%"  stopColor="#ef4444" stopOpacity={0.06} />
                                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0.28} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                            <XAxis
                                dataKey="year"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 10 }}
                                tickFormatter={(v) => `${v < 0 ? '-' : ''}R$${Math.abs(v / 1000).toFixed(0)}k`}
                                width={62}
                            />
                            <Tooltip
                                formatter={(value: number) => [formatCurrency(value as number), 'Saldo Acumulado']}
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.15)', padding: '12px 16px', background: 'rgba(255,255,255,0.97)' }}
                                labelStyle={{ fontWeight: 700, color: '#1e293b', marginBottom: 4 }}
                                itemStyle={{ fontWeight: 600 }}
                            />
                            <ReferenceLine
                                y={0}
                                stroke="#F4A009"
                                strokeDasharray="5 4"
                                strokeWidth={2}
                                label={{ value: 'Breakeven', position: 'insideTopRight', fill: '#F4A009', fontSize: 10, fontWeight: 700, dy: -4 }}
                            />
                            <Area
                                type="monotone"
                                dataKey="saldo"
                                name="Saldo Acumulado"
                                stroke="#10b981"
                                strokeWidth={3}
                                fill="url(#areaGradient)"
                                dot={(props: any) => {
                                    const { cx, cy, payload } = props;
                                    const color = payload.saldo >= 0 ? '#10b981' : '#ef4444';
                                    return (
                                        <circle
                                            key={`dot-${payload.year}`}
                                            cx={cx}
                                            cy={cy}
                                            r={5}
                                            fill={color}
                                            stroke="#fff"
                                            strokeWidth={2}
                                        />
                                    );
                                }}
                                activeDot={{ r: 7, stroke: '#fff', strokeWidth: 2 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap justify-center gap-4 mt-3 pt-3 border-t border-slate-200/50">
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-[3px] bg-emerald-500 rounded-full"></div>
                        <span className="text-[10px] text-slate-500 font-bold">Saldo acumulado</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-[2px] rounded-full" style={{ background: 'repeating-linear-gradient(to right, #F4A009 0, #F4A009 4px, transparent 4px, transparent 7px)' }}></div>
                        <span className="text-[10px] text-amber-500 font-bold">Breakeven</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-white shadow-sm"></div>
                        <span className="text-[10px] text-slate-500 font-bold">Prejuízo</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white shadow-sm"></div>
                        <span className="text-[10px] text-slate-500 font-bold">Lucro</span>
                    </div>
                </div>
            </div>

            <div className="glass-panel p-6 shadow-sm flex flex-col min-h-[400px]">
                <div className="flex items-center gap-2 mb-6">
                    <BarChart3 size={18} className="text-brandblue" />
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Composição do Faturamento</h3>
                </div>
                <div className="flex-1 w-full flex items-center justify-center relative min-h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={breakdownData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={110}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {breakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px'}}
                        itemStyle={{fontWeight: 'bold'}}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Custom Legend */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Bruto</span>
                        <span className="block text-sm font-black text-slate-800">{formatCurrency(results.grossRevenue)}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                    {breakdownData.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] font-bold text-slate-600">
                            <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.fill}}></div>
                            <span className="truncate">{item.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};