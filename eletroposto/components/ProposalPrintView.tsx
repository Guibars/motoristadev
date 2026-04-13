import React from 'react';
import { formatCurrency, formatNumber } from '../utils';

interface ProposalPrintViewProps {
  clientName: string;
  clientPhone?: string;
  date: string;
  logoUrl?: string | null;
  chargerName: string;
  params: {
    baseInvestment: number;
    power: number;
    pricePerKwh: number;
    costPerKwh: number;
    infraCost: number;
    projectCost: number;
    customEquipments: {id: number, name: string, value: number}[];
  };
  results: {
    monthlyEnergy: number;
    grossRevenue: number;
    totalCosts: number;
    netRevenue: number;
    paybackMonths: number;
    annualROI: number;
    totalInvestmentCalc: number;
    annualProfit: number;
  };
  scenario: string;
}

export const ProposalPrintView: React.FC<ProposalPrintViewProps> = ({
  clientName,
  clientPhone,
  date,
  logoUrl,
  chargerName,
  params,
  results,
  scenario
}) => {
  const totalCustomEq = params.customEquipments?.reduce((acc, eq) => acc + eq.value, 0) || 0;

  return (
    <div className="w-full bg-white text-slate-800 p-8 font-sans">
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-primary pb-6 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Proposta Comercial</h1>
          <h2 className="text-xl text-primary font-medium">Estação de Recarga para Veículos Elétricos</h2>
        </div>
        {logoUrl ? (
          <img src={logoUrl} alt="Logo do Cliente" className="h-20 object-contain" />
        ) : (
          <div className="h-20 w-40 bg-slate-100 rounded flex items-center justify-center text-slate-400 text-sm border border-slate-200">
            Logo do Cliente
          </div>
        )}
      </div>

      {/* Client Info */}
      <div className="grid grid-cols-2 gap-8 mb-10">
        <div>
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Dados do Cliente</h3>
          <p className="text-lg font-bold text-slate-800">{clientName || 'Cliente não informado'}</p>
          {clientPhone && <p className="text-slate-600">{clientPhone}</p>}
        </div>
        <div className="text-right">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Detalhes da Proposta</h3>
          <p className="text-slate-600">Data: <strong className="text-slate-800">{new Date(date).toLocaleDateString('pt-BR')}</strong></p>
          <p className="text-slate-600">Validade: <strong className="text-slate-800">15 dias</strong></p>
        </div>
      </div>

      {/* Investment Summary */}
      <div className="bg-slate-50 rounded-2xl p-6 mb-10 border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">Resumo do Investimento</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Equipamento ({chargerName} - {params.power}kW)</span>
            <span className="font-bold text-slate-800">{formatCurrency(params.baseInvestment)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Infraestrutura Base</span>
            <span className="font-bold text-slate-800">{formatCurrency(params.infraCost)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Projeto de Eng. e Mão de Obra</span>
            <span className="font-bold text-slate-800">{formatCurrency(params.projectCost)}</span>
          </div>
          {params.customEquipments?.map(eq => (
            <div key={eq.id} className="flex justify-between items-center">
              <span className="text-slate-600">{eq.name}</span>
              <span className="font-bold text-slate-800">{formatCurrency(eq.value)}</span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-4 mt-2 border-t border-slate-200">
            <span className="text-lg font-bold text-slate-800">Investimento Total Estimado</span>
            <span className="text-2xl font-bold text-primary">{formatCurrency(results.totalInvestmentCalc)}</span>
          </div>
        </div>
      </div>

      {/* Financial Projections */}
      <div className="mb-10">
        <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">Projeção Financeira ({scenario})</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="border border-slate-200 rounded-xl p-5">
            <span className="text-xs uppercase text-slate-500 font-bold tracking-wider mb-1 block">Faturamento Bruto Mensal</span>
            <span className="text-2xl font-bold text-slate-800">{formatCurrency(results.grossRevenue)}</span>
            <p className="text-xs text-slate-500 mt-2">Venda de {formatNumber(results.monthlyEnergy, 0)} kWh a {formatCurrency(params.pricePerKwh)}/kWh</p>
          </div>
          <div className="border border-slate-200 rounded-xl p-5">
            <span className="text-xs uppercase text-slate-500 font-bold tracking-wider mb-1 block">Custos Operacionais Mensais</span>
            <span className="text-2xl font-bold text-rose-600">- {formatCurrency(results.totalCosts)}</span>
            <p className="text-xs text-slate-500 mt-2">Energia, impostos e taxas de gestão</p>
          </div>
          <div className="col-span-2 bg-primary/10 border border-primary/20 rounded-xl p-6 flex justify-between items-center">
            <div>
              <span className="text-sm uppercase text-primary font-bold tracking-wider mb-1 block">Lucro Líquido Mensal</span>
              <span className="text-4xl font-bold text-primary">{formatCurrency(results.netRevenue)}</span>
            </div>
            <div className="text-right">
              <span className="text-sm uppercase text-primary font-bold tracking-wider mb-1 block">Lucro Anual Estimado</span>
              <span className="text-2xl font-bold text-primary">{formatCurrency(results.annualProfit)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="grid grid-cols-2 gap-6 mb-10">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
          <span className="text-sm text-slate-500 uppercase font-bold block mb-2">Retorno sobre Investimento (ROI)</span>
          <span className="text-4xl font-bold text-brandblue">{formatNumber(results.annualROI, 1)}% <span className="text-lg text-slate-500 font-normal">ao ano</span></span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
          <span className="text-sm text-slate-500 uppercase font-bold block mb-2">Tempo de Retorno (Payback)</span>
          <span className="text-4xl font-bold text-brandblue">
            {results.paybackMonths > 0 && results.paybackMonths < 120 
              ? `${formatNumber(results.paybackMonths, 1)}` 
              : "---"} <span className="text-lg text-slate-500 font-normal">meses</span>
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p>Esta é uma simulação estimativa baseada nos parâmetros fornecidos e não garante resultados futuros.</p>
        <p className="mt-1">Os valores de infraestrutura e instalação podem variar após vistoria técnica no local.</p>
      </div>
    </div>
  );
};
