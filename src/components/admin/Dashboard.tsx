/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  Calendar, 
  Megaphone, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ArrowUpRight, 
  UserPlus 
} from 'lucide-react';
import { Member, Gira, Notice, FinancialRecord } from '../../types';

interface DashboardProps {
  members: Member[];
  giras: Gira[];
  notices: Notice[];
  financials: FinancialRecord[];
  onNavigateToTab: (tab: string) => void;
  hasPermission: (tabName: string) => boolean;
}

export default function Dashboard({ 
  members, 
  giras, 
  notices, 
  financials,
  onNavigateToTab,
  hasPermission
}: DashboardProps) {

  // Metrics calculations
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.status === 'Ativo').length;

  const publishedNoticesCount = notices.filter(n => n.published).length;
  
  const upcomingGiras = giras
    .filter(g => new Date(g.date).getTime() >= new Date().setHours(0,0,0,0))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Cash flow of the current month (or overall in mock data)
  const totalIncome = financials
    .filter(f => f.type === 'Receita' || f.type === 'Mensalidade' || f.type === 'Doação')
    .reduce((sum, f) => sum + f.amount, 0);

  const totalExpense = financials
    .filter(f => f.type === 'Despesa')
    .reduce((sum, f) => sum + f.amount, 0);

  const netBalance = totalIncome - totalExpense;

  // Latest 3 members
  const latestMembers = [...members]
    .sort((a, b) => new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime())
    .slice(0, 3);

  // Latest 3 notices
  const latestNotices = [...notices]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 2);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in font-sans">
      
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Resumo Executivo da Casa</h2>
          <p className="text-xs text-gray-500 mt-1">Visão integrada das atividades espirituais, controle de membros e finanças.</p>
        </div>
        <div className="text-xs text-gray-400 font-mono">
          Última Atualização: Hoje às 23:56
        </div>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Membros */}
        {hasPermission('Membros') && (
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-brand-medium/30 transition-all">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Membros de Corrente</span>
              <span className="text-3xl font-extrabold text-brand-dark block mt-1">{totalMembers}</span>
              <span className="text-[11px] text-emerald-600 font-semibold mt-1 inline-block">
                {activeMembers} médiuns ativos
              </span>
            </div>
            <div className="h-12 w-12 bg-brand-medium/10 text-brand-medium rounded-xl flex items-center justify-center shrink-0">
              <Users size={24} />
            </div>
          </div>
        )}

        {/* Caixa - Receitas */}
        {hasPermission('Financeiro') && (
          <>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-brand-medium/30 transition-all">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Receitas Acumuladas</span>
                <span className="text-3xl font-extrabold text-brand-dark block mt-1">
                  {formatCurrency(totalIncome)}
                </span>
                <span className="text-[11px] text-emerald-600 font-semibold mt-1 inline-block flex items-center gap-0.5">
                  <TrendingUp size={12} /> Mensalidades & Doações
                </span>
              </div>
              <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                <DollarSign size={24} />
              </div>
            </div>

            {/* Caixa - Despesas */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-brand-medium/30 transition-all">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Despesas Acumuladas</span>
                <span className="text-3xl font-extrabold text-brand-dark block mt-1">
                  {formatCurrency(totalExpense)}
                </span>
                <span className="text-[11px] text-red-600 font-semibold mt-1 inline-block flex items-center gap-0.5">
                  <TrendingDown size={12} /> Manutenção & Contas
                </span>
              </div>
              <div className="h-12 w-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center shrink-0">
                <TrendingDown size={24} />
              </div>
            </div>

            {/* Caixa Líquido */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-brand-medium/30 transition-all">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Fluxo de Caixa Líquido</span>
                <span className={`text-3xl font-extrabold block mt-1 ${netBalance >= 0 ? 'text-brand-medium' : 'text-red-600'}`}>
                  {formatCurrency(netBalance)}
                </span>
                <span className="text-[11px] text-gray-400 mt-1 inline-block">
                  Disponível em conta
                </span>
              </div>
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${netBalance >= 0 ? 'bg-blue-50 text-brand-medium' : 'bg-red-50 text-red-600'}`}>
                <TrendingUp size={24} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Próximas Giras (Left - 7 or 12 cols depending on Members permission) */}
        <div className={`${hasPermission('Membros') ? 'lg:col-span-7' : 'lg:col-span-12'} bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between`}>
          <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="text-brand-medium" size={18} />
                  <h4 className="font-title font-bold text-base text-brand-dark">Próximas Giras & Trabalhos</h4>
                </div>
                {hasPermission('Agenda') && (
                  <button 
                    onClick={() => onNavigateToTab('Agenda')}
                    className="text-brand-medium hover:text-brand-dark font-bold text-xs flex items-center gap-0.5 cursor-pointer"
                  >
                    Ver Agenda Completa <ArrowUpRight size={14} />
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-4">
                {upcomingGiras.length === 0 ? (
                  <div className="text-center py-6 text-xs text-gray-400 italic">
                    Nenhuma gira cadastrada ou futura no momento.
                  </div>
                ) : (
                  upcomingGiras.slice(0, 3).map((gira) => (
                    <div 
                      key={gira.id}
                      className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-100 transition-colors flex items-center justify-between"
                    >
                      <div>
                        <h5 className="font-bold text-sm text-brand-dark">{gira.type}</h5>
                        <div className="flex gap-4 text-xs text-gray-400 mt-1.5 font-medium">
                          <span>Data: {formatDate(gira.date)}</span>
                          <span>Horário: {gira.time}h</span>
                          <span>Dirigente: {gira.dirigente}</span>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        !gira.published 
                          ? 'bg-amber-50 text-amber-700' 
                          : gira.scope === 'internal'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {!gira.published ? 'Rascunho' : gira.scope === 'internal' ? 'Interno' : 'Público'}
                      </span>
                    </div>
                  ))
                )}
              </div>
          </div>
        </div>

        {/* Últimos Cadastros (Right - 5 cols) */}
        {hasPermission('Membros') && (
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <UserPlus className="text-brand-medium" size={18} />
                  <h4 className="font-title font-bold text-base text-brand-dark">Últimos Cadastros</h4>
                </div>
                <button 
                  onClick={() => onNavigateToTab('Membros')}
                  className="text-brand-medium hover:text-brand-dark font-bold text-xs flex items-center gap-0.5 cursor-pointer"
                >
                  Gerenciar Membros <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {latestMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all">
                    <div className="flex items-center gap-3">
                      <img 
                        src={member.photoUrl} 
                        alt={member.name} 
                        className="h-10 w-10 rounded-full object-cover border border-gray-200"
                      />
                      <div>
                        <h5 className="font-bold text-xs sm:text-sm text-brand-dark leading-tight">{member.name}</h5>
                        <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
                          {member.role} • Admissão: {formatDate(member.entryDate)}
                        </p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      member.status === 'Ativo' ? 'bg-emerald-5 text-emerald-700' : 'bg-amber-5 text-amber-700'
                    }`}>
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Avisos Publicados (Bottom row) */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Megaphone className="text-brand-medium" size={18} />
            <h4 className="font-title font-bold text-base text-brand-dark">Avisos e Comunicados Ativos</h4>
          </div>
          {hasPermission('Avisos') && (
            <button 
              onClick={() => onNavigateToTab('Avisos')}
              className="text-brand-medium hover:text-brand-dark font-bold text-xs flex items-center gap-0.5 cursor-pointer"
            >
              Gerenciar Avisos <ArrowUpRight size={14} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {latestNotices.map((notice) => (
            <div key={notice.id} className="bg-gray-50 border border-gray-100 p-5 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center text-xs text-gray-400 mb-2">
                  <span className="bg-brand-medium/10 text-brand-medium font-bold px-2 py-0.5 rounded-full uppercase text-[9px]">
                    {notice.category}
                  </span>
                  <span>{formatDate(notice.date)}</span>
                </div>
                <h5 className="font-bold text-sm text-brand-dark mb-1 leading-snug">{notice.title}</h5>
                <p className="text-gray-500 text-xs line-clamp-3 leading-relaxed whitespace-pre-wrap">{notice.content}</p>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200/50 pt-3 mt-3 text-[10px]">
                <span className="text-gray-400">Canal: {notice.scope === 'internal' ? 'Painel Interno' : 'Site Público'}</span>
                <span className={`font-bold ${
                  !notice.published 
                    ? 'text-amber-600' 
                    : notice.scope === 'internal'
                    ? 'text-blue-600'
                    : 'text-emerald-600'
                }`}>
                  {!notice.published ? '○ Rascunho' : notice.scope === 'internal' ? '● Interno' : '● Público'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
