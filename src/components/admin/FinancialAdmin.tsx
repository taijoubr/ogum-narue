/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Trash2, 
  X, 
  FileText, 
  Download, 
  Printer, 
  User, 
  Calendar,
  Layers,
  Check,
  Award,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  HelpCircle,
  Info
} from 'lucide-react';
import { FinancialRecord, Member, MemberPayment, UserProfile } from '../../types';

interface FinancialAdminProps {
  financials: FinancialRecord[];
  memberPayments: MemberPayment[];
  members: Member[];
  onAddRecord: (record: FinancialRecord) => void;
  onDeleteRecord: (id: string) => void;
  onUpdatePaymentStatus: (payment: Omit<MemberPayment, 'id'> & { id?: string }) => void;
  currentUser?: UserProfile;
}

const emptyRecord = (): Omit<FinancialRecord, 'id'> => ({
  type: 'Despesa',
  category: 'Manutenção',
  amount: 0,
  date: new Date().toISOString().split('T')[0],
  description: '',
  memberId: '',
  memberName: ''
});

const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function FinancialAdmin({
  financials,
  memberPayments = [],
  members,
  onAddRecord,
  onDeleteRecord,
  onUpdatePaymentStatus,
  currentUser
}: FinancialAdminProps) {
  // Navigation tabs
  const activeSubTab = 'caixa';

  // Search & Filter (Cash Book)
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'Todos' | 'Mensalidade' | 'Doação' | 'Receita' | 'Despesa'>('Todos');
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState<Omit<FinancialRecord, 'id'>>(emptyRecord());

  // Mensalidades states
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [memberSearchTerm, setMemberSearchTerm] = useState('');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{
    member: Member;
    month: number;
    year: number;
    existingPayment?: MemberPayment;
  } | null>(null);

  const [paymentForm, setPaymentForm] = useState({
    status: 'Pago' as 'Pago' | 'Isento',
    amount: 50.00,
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  // Verify if current user is of financial level (Tesouraria or Programador/Presidente with full admin permissions)
  const canEdit = currentUser
    ? (currentUser.permissions.includes('financial_edit') || currentUser.permissions.includes('all'))
    : true;

  // Search & Filter logic for general financials ledger
  const filteredRecords = financials.filter(rec => {
    const matchesSearch = rec.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          rec.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (rec.memberName && rec.memberName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = typeFilter === 'Todos' ? true : rec.type === typeFilter;
    return matchesSearch && matchesType;
  });

  // Financial ledger summary
  const totalIncome = financials
    .filter(f => f.type === 'Receita' || f.type === 'Mensalidade' || f.type === 'Doação')
    .reduce((sum, f) => sum + f.amount, 0);

  const totalExpense = financials
    .filter(f => f.type === 'Despesa')
    .reduce((sum, f) => sum + f.amount, 0);

  const netBalance = totalIncome - totalExpense;

  // Active members only for dues tracking
  const activeMembers = members.filter(m => m.status === 'Ativo');

  // Member monthly payments computations for Selected Year
  const yearPayments = memberPayments.filter(p => p.year === selectedYear);
  const totalMonthsExpected = activeMembers.length * 12;
  const totalMonthsPaid = yearPayments.filter(p => p.status === 'Pago').length;
  const totalMonthsExempt = yearPayments.filter(p => p.status === 'Isento').length;
  const totalMonthsPending = Math.max(0, totalMonthsExpected - totalMonthsPaid - totalMonthsExempt);
  
  const totalDuesAmountCollected = yearPayments
    .filter(p => p.status === 'Pago')
    .reduce((sum, p) => sum + p.amount, 0);

  const collectionRate = (totalMonthsExpected - totalMonthsExempt) > 0
    ? Math.round((totalMonthsPaid / (totalMonthsExpected - totalMonthsExempt)) * 100)
    : 0;

  // Handlers for general Cash Book ledger
  const handleOpenAdd = () => {
    if (!canEdit) {
      alert('Seu nível de acesso não permite registrar transações financeiras.');
      return;
    }
    setFormData(emptyRecord());
    setModalOpen(true);
  };

  const handleMemberChange = (memberId: string) => {
    const member = members.find(m => m.id === memberId);
    setFormData({
      ...formData,
      memberId: memberId,
      memberName: member ? member.name : ''
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount <= 0) {
      alert('Por favor, informe um valor maior que zero.');
      return;
    }

    onAddRecord({
      ...formData,
      id: `f-${Date.now()}`
    });
    setModalOpen(false);
  };

  // Handlers for individual Monthly Payments (Mensalidades)
  const handleOpenPaymentModal = (member: Member, month: number, year: number) => {
    if (!canEdit) {
      alert('Apenas usuários de nível financeiro (Tesouraria ou Dirigentes) podem dar baixa ou registrar isenção de mensalidade.');
      return;
    }
    const existing = memberPayments.find(p => p.memberId === member.id && p.year === year && p.month === month);
    setSelectedCell({ member, month, year, existingPayment: existing });
    setPaymentForm({
      status: existing ? (existing.status === 'Isento' ? 'Isento' : 'Pago') : 'Pago',
      amount: existing && existing.status === 'Pago' ? existing.amount : 50.00,
      date: existing && existing.date ? existing.date : new Date().toISOString().split('T')[0],
      description: existing && existing.description ? existing.description : `Mensalidade de Médium - Referente a ${MONTH_NAMES[month - 1]}/${year}`
    });
    setPaymentModalOpen(true);
  };

  const handleSavePaymentStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCell) return;

    const { member, month, year, existingPayment } = selectedCell;

    onUpdatePaymentStatus({
      id: existingPayment?.id,
      memberId: member.id,
      memberName: member.name,
      year,
      month,
      status: paymentForm.status,
      amount: paymentForm.status === 'Pago' ? paymentForm.amount : 0,
      date: paymentForm.date,
      description: paymentForm.description || `Mensalidade de Médium - Referente a ${MONTH_NAMES[month - 1]}/${year}`,
      linkedRecordId: existingPayment?.linkedRecordId
    });

    setPaymentModalOpen(false);
    setSelectedCell(null);
  };

  const handleRevertPayment = (memberId: string, month: number, year: number, linkedRecordId?: string) => {
    if (window.confirm('Tem certeza de que deseja remover esta baixa/isenção e retornar o mês para Pendente? Isso removerá o registro financeiro correspondente do Livro Caixa.')) {
      onUpdatePaymentStatus({
        memberId,
        memberName: '',
        year,
        month,
        status: 'Pendente',
        amount: 0,
        date: '',
        linkedRecordId
      });
      setPaymentModalOpen(false);
      setSelectedCell(null);
    }
  };

  // CSV Spreadsheet Export (Excel)
  const handleExportCSV = () => {
    const headers = ['ID', 'Tipo', 'Categoria', 'Data', 'Descricao', 'Valor (R$)', 'Membro Vinculado'];
    const rows = filteredRecords.map(rec => [
      rec.id,
      rec.type,
      rec.category,
      rec.date,
      `"${rec.description.replace(/"/g, '""')}"`,
      rec.amount.toFixed(2),
      rec.memberName ? `"${rec.memberName}"` : ''
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Relatorio_Financeiro_Ogum_Narue_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Printing (simulates PDF report download natively)
  const handlePrintPDF = () => {
    window.print();
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  // Filter members search logic for the dues grid
  const filteredDuesMembers = activeMembers.filter(m =>
    m.name.toLowerCase().includes(memberSearchTerm.toLowerCase()) ||
    m.role.toLowerCase().includes(memberSearchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans print:bg-white print:p-8">
      
      {/* Header (Hidden on print) */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 print:hidden">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Controle Financeiro</h2>
          <p className="text-xs text-gray-500 mt-1">Gestão de receitas de caixa, despesas da casa, e controle individualizado de mensalidades de médiuns.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          {activeSubTab === 'caixa' && (
            <button
              onClick={handleOpenAdd}
              disabled={!canEdit}
              className={`font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all ${
                canEdit 
                  ? 'bg-brand-medium hover:bg-brand-medium/95 text-white cursor-pointer hover:scale-[1.02]' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
              }`}
              title={canEdit ? 'Lançar Transação' : 'Acesso somente leitura'}
            >
              <Plus size={16} /> Lançar Transação
            </button>
          )}
        </div>
      </div>

      {/* RENDER TAB 1: CASH BOOK LEDGER */}
      {activeSubTab === 'caixa' && (
        <>
          {/* Summary Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Entradas Totais</span>
                <span className="text-2xl font-black text-emerald-600 block mt-1">{formatCurrency(totalIncome)}</span>
              </div>
              <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Saídas Totais</span>
                <span className="text-2xl font-black text-red-600 block mt-1">{formatCurrency(totalExpense)}</span>
              </div>
              <div className="h-10 w-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                <TrendingDown size={20} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Saldo Consolidado</span>
                <span className={`text-2xl font-black block mt-1 ${netBalance >= 0 ? 'text-brand-medium' : 'text-red-600'}`}>{formatCurrency(netBalance)}</span>
              </div>
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${netBalance >= 0 ? 'bg-blue-50 text-brand-medium' : 'bg-red-50 text-red-600'}`}>
                <DollarSign size={20} />
              </div>
            </div>
          </div>

          {/* Filters and Search Bar (Hidden on print) */}
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between print:hidden">
            <div className="relative w-full md:w-72">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="Buscar por descrição, membro ou categoria..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors font-medium"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
              <div className="flex flex-wrap gap-1 border-r border-gray-200 pr-3 mr-1">
                {(['Todos', 'Mensalidade', 'Doação', 'Receita', 'Despesa'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                      typeFilter === type
                        ? 'bg-brand-dark text-white'
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {type === 'Todos' ? 'Tudo' : type}
                  </button>
                ))}
              </div>

              {/* Export tools */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCSV}
                  className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-600 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Exportar Excel"
                >
                  <Download size={14} /> <span className="hidden sm:inline">Excel (.csv)</span>
                </button>
                <button
                  onClick={handlePrintPDF}
                  className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-600 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Gerar Relatório em PDF"
                >
                  <Printer size={14} /> <span className="hidden sm:inline">Imprimir PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Table representing all financial movements */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <h4 className="font-title font-bold text-sm text-brand-dark">Livro Diário / Movimentações</h4>
              <span className="text-[10px] text-gray-400 font-mono">Exibindo {filteredRecords.length} lançamentos</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                    <th className="p-4 sm:p-5">Data</th>
                    <th className="p-4 sm:p-5">Transação</th>
                    <th className="p-4 sm:p-5">Categoria</th>
                    <th className="p-4 sm:p-5">Vínculo</th>
                    <th className="p-4 sm:p-5 text-right">Valor</th>
                    <th className="p-4 sm:p-5 text-right print:hidden">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-gray-400 italic">
                        Nenhuma movimentação financeira encontrada para os filtros selecionados.
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => {
                      const isExpense = rec.type === 'Despesa';
                      return (
                        <tr key={rec.id} className="hover:bg-gray-50/30 transition-colors">
                          <td className="p-4 sm:p-5 font-medium whitespace-nowrap">
                            <span className="flex items-center gap-1.5 text-gray-500">
                              <Calendar size={13} /> {formatDate(rec.date)}
                            </span>
                          </td>
                          <td className="p-4 sm:p-5">
                            <div>
                              <p className="font-bold text-brand-dark">{rec.description}</p>
                              <p className="text-[10px] text-gray-400 mt-0.5 uppercase tracking-wide font-medium">Ref: {rec.type}</p>
                            </div>
                          </td>
                          <td className="p-4 sm:p-5 font-semibold text-gray-500">
                            <span className="bg-gray-100 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wide">
                              {rec.category}
                            </span>
                          </td>
                          <td className="p-4 sm:p-5 text-gray-500 italic">
                            {rec.memberName ? (
                              <span className="flex items-center gap-1 font-semibold">
                                <User size={12} className="text-gray-400" /> {rec.memberName}
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td className={`p-4 sm:p-5 text-right font-bold text-sm ${isExpense ? 'text-red-600' : 'text-emerald-600'}`}>
                            {isExpense ? '-' : '+'} {formatCurrency(rec.amount)}
                          </td>
                          <td className="p-4 sm:p-5 text-right print:hidden">
                            <button
                              onClick={() => {
                                if (window.confirm('Estornar e excluir esta transação do caixa? Caso seja uma mensalidade vinculada, seu status de pagamento também retornará a pendente.')) {
                                  onDeleteRecord(rec.id);
                                }
                              }}
                              disabled={!canEdit}
                              className={`p-1.5 rounded-lg text-gray-400 transition-colors ${
                                canEdit 
                                  ? 'hover:bg-red-50 hover:text-red-500 cursor-pointer' 
                                  : 'opacity-40 cursor-not-allowed'
                              }`}
                              title={canEdit ? 'Estornar Lançamento' : 'Acesso somente leitura'}
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* LAUNCH GENERAL TRANSACTION MODAL (CASH BOOK) */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col animate-fade-in">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-base text-brand-dark">
                Lançar Transação / Caixa
              </h3>
              <button 
                onClick={() => setModalOpen(false)} 
                className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Tipo de Lançamento *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                  >
                    <option value="Despesa">Despesa (Saída)</option>
                    <option value="Receita">Receita Geral (Entrada)</option>
                    <option value="Mensalidade">Mensalidade (Entrada)</option>
                    <option value="Doação">Doação (Entrada)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Data do Fato *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Categoria da Conta *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                  >
                    {formData.type === 'Despesa' ? (
                      <>
                        <option value="Manutenção">Manutenção / Materiais</option>
                        <option value="Utilidades">Utilidades (Água, Luz)</option>
                        <option value="Aluguel">Aluguel / Impostos</option>
                        <option value="Social">Ação Social / Doação de Alimento</option>
                        <option value="Outros">Outros Gastos</option>
                      </>
                    ) : (
                      <>
                        <option value="Mensalidade de Médium">Mensalidade de Médium</option>
                        <option value="Doação Voluntária">Doação Voluntária</option>
                        <option value="Arrecadação Gira">Caixinha da Gira</option>
                        <option value="Eventos">Arrecadação de Eventos</option>
                        <option value="Outros">Outras Entradas</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Valor Monetário (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={formData.amount || ''}
                    onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {(formData.type === 'Mensalidade' || formData.type === 'Doação') && (
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Vincular a Membro da Casa
                  </label>
                  <select
                    value={formData.memberId}
                    onChange={(e) => handleMemberChange(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                  >
                    <option value="">-- Nenhum Vínculo (Anônimo) --</option>
                    {members.map(m => (
                      <option key={m.id} value={m.id}>{m.name} ({m.role})</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Descrição da Transação *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Fatura de energia ref. Junho/2026, Contribuição de médium..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                />
              </div>

              <div className="pt-4 border-t border-gray-250 flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                >
                  Confirmar Lançamento
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* MEMBER INDIVIDUAL CHECK-OFF / EXEMPTION MODAL */}
      {paymentModalOpen && selectedCell && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-md overflow-hidden flex flex-col animate-fade-in">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div>
                <h3 className="font-title font-bold text-base text-brand-dark">
                  Atualizar Mensalidade
                </h3>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mt-1">
                  Mês ref: <span className="text-brand-medium">{MONTH_NAMES[selectedCell.month - 1]} / {selectedCell.year}</span>
                </p>
              </div>
              <button 
                onClick={() => setPaymentModalOpen(false)} 
                className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSavePaymentStatus} className="p-6 flex flex-col gap-4">
              
              {/* Member detail card inside modal */}
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex items-center gap-3">
                <div className="h-10 w-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {selectedCell.member.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-xs text-brand-dark truncate leading-none">{selectedCell.member.name}</h4>
                  <p className="text-[10px] text-gray-500 mt-1 font-semibold truncate">Função: {selectedCell.member.role}</p>
                </div>
              </div>

              {/* Status Selector (Dar Baixa vs Isentar) */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Ação / Status da Mensalidade
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentForm({ ...paymentForm, status: 'Pago' })}
                    className={`py-3 px-4 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                      paymentForm.status === 'Pago'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <Check size={16} className={paymentForm.status === 'Pago' ? 'text-emerald-600' : 'text-gray-300'} />
                    <span>Confirmar Recebimento (Pago)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentForm({ ...paymentForm, status: 'Isento' })}
                    className={`py-3 px-4 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                      paymentForm.status === 'Isento'
                        ? 'border-amber-500 bg-amber-50/70 text-amber-800'
                        : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <Award size={16} className={paymentForm.status === 'Isento' ? 'text-amber-600' : 'text-gray-300'} />
                    <span>Registrar Isenção (Isento)</span>
                  </button>
                </div>
              </div>

              {/* Conditional Inputs if status is 'Pago' */}
              {paymentForm.status === 'Pago' && (
                <div className="grid grid-cols-2 gap-4 animate-fade-in">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                      Valor Recebido (R$) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={paymentForm.amount}
                      onChange={(e) => setPaymentForm({ ...paymentForm, amount: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                      Data do Pagamento *
                    </label>
                    <input
                      type="date"
                      required
                      value={paymentForm.date}
                      onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* Description Input */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Histórico / Observações
                </label>
                <input
                  type="text"
                  placeholder={paymentForm.status === 'Pago' ? 'Ex: Mensalidade recebida via PIX' : 'Ex: Isenção aprovada pela diretoria'}
                  value={paymentForm.description}
                  onChange={(e) => setPaymentForm({ ...paymentForm, description: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                />
              </div>

              {/* Actions Section */}
              <div className="pt-4 border-t border-gray-150 flex flex-col gap-3 mt-2">
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentModalOpen(false)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                  >
                    Salvar Dados
                  </button>
                </div>

                {/* If there is an existing payment/exemption, display a Revert Button */}
                {selectedCell.existingPayment && (
                  <button
                    type="button"
                    onClick={() => handleRevertPayment(
                      selectedCell.member.id, 
                      selectedCell.month, 
                      selectedCell.year, 
                      selectedCell.existingPayment?.linkedRecordId
                    )}
                    className="w-full py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer text-center mt-1"
                  >
                    Excluir e Reverter para Pendente
                  </button>
                )}
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
