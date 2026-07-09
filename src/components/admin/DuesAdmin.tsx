/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  User, 
  Calendar,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Info,
  X,
  Clock,
  DollarSign,
  Undo
} from 'lucide-react';
import { Member, MemberPayment, UserProfile } from '../../types';

interface DuesAdminProps {
  memberPayments: MemberPayment[];
  members: Member[];
  onUpdatePaymentStatus: (payment: Omit<MemberPayment, 'id'> & { id?: string }) => void;
  currentUser: UserProfile;
}

const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function DuesAdmin({
  memberPayments = [],
  members = [],
  onUpdatePaymentStatus,
  currentUser
}: DuesAdminProps) {
  // Years selection state
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  // Active members for lookup
  const activeMembers = members.filter(m => m.status === 'Ativo');

  // Find the initial member to display
  const getInitialMemberId = (): string => {
    // If the current user is a regular medium or visitante, lock them to their own member record if found by name
    const isFinancialAdmin = currentUser.permissions.includes('financial_edit') || currentUser.permissions.includes('all');
    if (!isFinancialAdmin) {
      const matched = activeMembers.find(m => m.name.toLowerCase() === currentUser.name.toLowerCase() || m.email.toLowerCase() === currentUser.email.toLowerCase());
      if (matched) return matched.id;
    }
    // Default to the first active member
    return activeMembers.length > 0 ? activeMembers[0].id : '';
  };

  const [selectedMemberId, setSelectedMemberId] = useState<string>(getInitialMemberId);
  const [memberSearchTerm, setMemberSearchTerm] = useState('');

  // Update selection if the matched member or current user changes
  useEffect(() => {
    setSelectedMemberId(getInitialMemberId());
  }, [currentUser, members]);

  // Selected member details
  const selectedMember = activeMembers.find(m => m.id === selectedMemberId);

  // Check if current user is of financial level
  const canEdit = currentUser.permissions.includes('financial_edit') || currentUser.permissions.includes('all');

  // Search filter for administrative search dropdown
  const filteredSearchMembers = activeMembers.filter(m =>
    m.name.toLowerCase().includes(memberSearchTerm.toLowerCase()) ||
    m.role.toLowerCase().includes(memberSearchTerm.toLowerCase())
  );

  // Computed stats for the selected member in the selected year
  const memberPaymentsForYear = memberPayments.filter(p => p.memberId === selectedMemberId && p.year === selectedYear);
  const totalPaidMonths = memberPaymentsForYear.filter(p => p.status === 'Pago').length;
  const totalExemptMonths = memberPaymentsForYear.filter(p => p.status === 'Isento').length;
  const totalPendingMonths = 12 - totalPaidMonths - totalExemptMonths;

  const totalAmountPaid = memberPaymentsForYear
    .filter(p => p.status === 'Pago')
    .reduce((sum, p) => sum + p.amount, 0);

  // Modal payment updating states
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [paymentForm, setPaymentForm] = useState({
    status: 'Pago' as 'Pago' | 'Isento',
    amount: 50.00,
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  // Handlers
  const handleOpenPaymentModal = (month: number) => {
    if (!canEdit) return; // Read-only for regular users
    if (!selectedMember) return;

    const existing = memberPayments.find(p => p.memberId === selectedMember.id && p.year === selectedYear && p.month === month);
    setSelectedMonth(month);
    setPaymentForm({
      status: existing ? (existing.status === 'Isento' ? 'Isento' : 'Pago') : 'Pago',
      amount: existing && existing.status === 'Pago' ? existing.amount : 50.00,
      date: existing && existing.date ? existing.date : new Date().toISOString().split('T')[0],
      description: existing && existing.description ? existing.description : `Mensalidade de Médium - Referente a ${MONTH_NAMES[month - 1]}/${selectedYear}`
    });
    setPaymentModalOpen(true);
  };

  const handleSavePaymentStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember || selectedMonth === null) return;

    const existing = memberPayments.find(p => p.memberId === selectedMember.id && p.year === selectedYear && p.month === selectedMonth);

    onUpdatePaymentStatus({
      id: existing?.id,
      memberId: selectedMember.id,
      memberName: selectedMember.name,
      year: selectedYear,
      month: selectedMonth,
      status: paymentForm.status,
      amount: paymentForm.status === 'Pago' ? paymentForm.amount : 0,
      date: paymentForm.date,
      description: paymentForm.description || `Mensalidade de Médium - Referente a ${MONTH_NAMES[selectedMonth - 1]}/${selectedYear}`,
      linkedRecordId: existing?.linkedRecordId
    });

    setPaymentModalOpen(false);
    setSelectedMonth(null);
  };

  const handleRevertPayment = (monthNum: number, linkedRecordId?: string) => {
    if (!selectedMember) return;
    if (window.confirm(`Tem certeza de que deseja remover esta baixa/isenção de ${MONTH_NAMES[monthNum - 1]} e retornar para Pendente? Isso também removerá o registro financeiro correspondente do Caixa.`)) {
      onUpdatePaymentStatus({
        memberId: selectedMember.id,
        memberName: '',
        year: selectedYear,
        month: monthNum,
        status: 'Pendente',
        amount: 0,
        date: '',
        linkedRecordId
      });
      setPaymentModalOpen(false);
      setSelectedMonth(null);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans">
      
      {/* Title */}
      <div>
        <h2 className="font-title text-2xl font-bold text-brand-dark">Consulta de Mensalidade</h2>
        <p className="text-xs text-gray-500 mt-1">Consulte e dê baixa de mensalidades de médiuns individualmente para manter a privacidade dos dados.</p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Member Search or Quick profile (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Member Selection Section */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
            <h3 className="text-xs uppercase font-bold tracking-wider text-gray-400">Médium Selecionado</h3>
            
            {/* If user is Admin, show search & dropdown */}
            {canEdit ? (
              <div className="flex flex-col gap-3">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    placeholder="Buscar por nome do médium..."
                    value={memberSearchTerm}
                    onChange={(e) => setMemberSearchTerm(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-8.5 pr-3 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium font-semibold"
                  />
                </div>

                <div className="max-h-56 overflow-y-auto border border-gray-150 rounded-xl divide-y divide-gray-100">
                  {filteredSearchMembers.length === 0 ? (
                    <p className="p-4 text-xs text-gray-400 italic text-center">Nenhum médium ativo encontrado.</p>
                  ) : (
                    filteredSearchMembers.map(m => (
                      <button
                        key={m.id}
                        onClick={() => {
                          setSelectedMemberId(m.id);
                          setMemberSearchTerm('');
                        }}
                        className={`w-full p-3 text-left text-xs transition-colors flex items-center justify-between cursor-pointer ${
                          selectedMemberId === m.id
                            ? 'bg-brand-light/35 text-brand-dark font-bold'
                            : 'hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        <div className="truncate pr-2">
                          <p className="truncate font-bold">{m.name}</p>
                          <p className="text-[10px] text-gray-400 font-medium truncate mt-0.5">{m.role}</p>
                        </div>
                        {selectedMemberId === m.id && <Check size={14} className="text-brand-medium shrink-0" />}
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : (
              /* Regular user view locked to their matching member profiles */
              <div className="bg-brand-light/10 border border-brand-medium/5 p-4 rounded-xl flex items-center gap-3">
                <div className="h-10 w-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-xs text-brand-dark truncate">{currentUser.name}</h4>
                  <p className="text-[10px] text-brand-medium font-bold uppercase tracking-wider mt-0.5">{currentUser.role}</p>
                </div>
              </div>
            )}

            {/* Selected Member Mini-Card Detail if present */}
            {selectedMember && (
              <div className="mt-2 pt-4 border-t border-gray-100 flex flex-col gap-3.5">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-brand-medium/10 text-brand-medium rounded-2xl flex items-center justify-center font-black text-base shrink-0">
                    {selectedMember.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-brand-dark leading-none truncate">{selectedMember.name}</h4>
                    <span className="inline-block mt-1 bg-brand-light text-brand-medium font-bold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {selectedMember.role}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-150 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">CPF</span>
                    <p className="font-bold text-gray-700 mt-0.5">{selectedMember.cpf || '—'}</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Telefone</span>
                    <p className="font-bold text-gray-700 mt-0.5">{selectedMember.phone || '—'}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">E-mail</span>
                    <p className="font-bold text-gray-700 truncate mt-0.5">{selectedMember.email || '—'}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Guide */}
          <div className="bg-brand-light/10 border border-brand-medium/10 rounded-2xl p-4.5 flex gap-3 items-start">
            <Info className="text-brand-medium shrink-0 mt-0.5" size={16} />
            <div className="text-xs leading-relaxed text-gray-600">
              <h4 className="font-bold text-brand-dark">Políticas da Casa</h4>
              <p className="mt-1">
                A mensalidade padrão dos médiuns da nossa casa é de <strong>R$ 50,00</strong>.
              </p>
              <p className="mt-1">
                Ao registrar pagamentos, uma receita automática correspondente é adicionada de forma vinculada ao livro caixa geral da casa. 
              </p>
              <p className="mt-1 font-semibold text-gray-500">
                Isenções devem ser concedidas apenas mediante anuência prévia da diretoria financeira da associação.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Individual Month-by-month display (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Dashboard Stats & Year Selection Banner */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row gap-5 justify-between items-center">
            
            {/* Year selector */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Exercício Financeiro</span>
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-1">
                <button
                  onClick={() => setSelectedYear(prev => prev - 1)}
                  className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-500 cursor-pointer"
                  title="Ano Anterior"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="px-4 font-black text-xs text-brand-dark min-w-[50px] text-center">
                  {selectedYear}
                </span>
                <button
                  onClick={() => setSelectedYear(prev => prev + 1)}
                  className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-500 cursor-pointer"
                  title="Próximo Ano"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Individualized mini-summary stats for selected member */}
            <div className="grid grid-cols-4 gap-2 w-full sm:w-auto">
              <div className="bg-emerald-50 border border-emerald-100/50 p-2.5 rounded-xl text-center">
                <span className="text-[8px] font-bold text-emerald-600 uppercase tracking-wider block">Quitados</span>
                <span className="text-sm font-black text-emerald-800 block mt-0.5">{totalPaidMonths}</span>
              </div>
              <div className="bg-amber-50 border border-amber-100/50 p-2.5 rounded-xl text-center">
                <span className="text-[8px] font-bold text-amber-600 uppercase tracking-wider block">Isentos</span>
                <span className="text-sm font-black text-amber-800 block mt-0.5">{totalExemptMonths}</span>
              </div>
              <div className="bg-red-50 border border-red-100/50 p-2.5 rounded-xl text-center">
                <span className="text-[8px] font-bold text-red-600 uppercase tracking-wider block">Abertos</span>
                <span className="text-sm font-black text-red-800 block mt-0.5">{totalPendingMonths}</span>
              </div>
              <div className="bg-blue-50 border border-blue-100/50 p-2.5 rounded-xl text-center">
                <span className="text-[8px] font-bold text-blue-600 uppercase tracking-wider block">Total Pago</span>
                <span className="text-xs font-bold text-blue-900 block mt-1 truncate">{formatCurrency(totalAmountPaid)}</span>
              </div>
            </div>

          </div>

          {/* Dues Grid list - Shown Individually */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
              <h4 className="font-title font-bold text-xs text-brand-dark">Grade de Mensalidades Individuais</h4>
              <span className="text-[9px] bg-brand-light text-brand-medium font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Exibição de Médium Único
              </span>
            </div>

            <div className="divide-y divide-gray-100">
              {!selectedMember ? (
                <div className="p-12 text-center text-gray-400 italic text-xs">
                  Por favor, selecione um médium para visualizar a consulta de mensalidades.
                </div>
              ) : (
                MONTH_NAMES.map((monthName, idx) => {
                  const monthNum = idx + 1;
                  const payment = memberPayments.find(p => p.memberId === selectedMember.id && p.year === selectedYear && p.month === monthNum);
                  
                  return (
                    <div 
                      key={monthNum}
                      className="p-4.5 hover:bg-gray-50/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      {/* Month Name & Indicator */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="h-9 w-9 bg-gray-100 text-gray-600 font-bold text-xs rounded-xl flex items-center justify-center shrink-0">
                          {monthNum.toString().padStart(2, '0')}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-brand-dark text-sm">{monthName}</p>
                          <p className="text-[10px] text-gray-400 font-mono mt-0.5">Exercício de {selectedYear}</p>
                        </div>
                      </div>

                      {/* Status and Detailed Value */}
                      <div className="flex items-center gap-4.5 flex-wrap sm:flex-nowrap justify-between sm:justify-end">
                        
                        {/* Detail Block */}
                        <div className="text-right">
                          {payment ? (
                            payment.status === 'Pago' ? (
                              <div className="flex flex-col items-end">
                                <span className="inline-flex items-center gap-0.5 text-emerald-600 font-bold text-sm">
                                  <Check size={14} className="stroke-[3]" /> {formatCurrency(payment.amount)}
                                </span>
                                <span className="text-[9px] text-gray-400 mt-0.5 font-medium">Pago em {formatDate(payment.date)}</span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-end">
                                <span className="inline-flex items-center gap-0.5 text-amber-600 font-bold text-sm">
                                  <Award size={14} className="stroke-[2]" /> Isento
                                </span>
                                <span className="text-[9px] text-gray-400 mt-0.5 font-medium">{payment.description || 'Isenção aprovada'}</span>
                              </div>
                            )
                          ) : (
                            <div className="flex flex-col items-end">
                              <span className="inline-flex items-center gap-1 text-gray-400 font-bold text-xs">
                                <Clock size={12} /> Pendente
                              </span>
                              <span className="text-[9px] text-red-500 font-bold mt-0.5">Aguardando pagamento</span>
                            </div>
                          )}
                        </div>

                        {/* Interactive edit button for Admin/Financial roles */}
                        {canEdit && (
                          <button
                            onClick={() => handleOpenPaymentModal(monthNum)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                              payment 
                                ? 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                                : 'bg-brand-medium text-white hover:bg-brand-medium/95 shadow-sm hover:scale-[1.02]'
                            }`}
                          >
                            {payment ? 'Alterar' : 'Dar Baixa'}
                          </button>
                        )}

                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>

      </div>

      {/* DETAILED MEMBER CHECK-OFF / EXEMPTION DIALOG MODAL */}
      {paymentModalOpen && selectedMonth !== null && selectedMember && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-md overflow-hidden flex flex-col animate-fade-in">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div>
                <h3 className="font-title font-bold text-base text-brand-dark">
                  Atualizar Mensalidade
                </h3>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mt-1">
                  Mês de referência: <span className="text-brand-medium">{MONTH_NAMES[selectedMonth - 1]} / {selectedYear}</span>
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
              
              {/* Member detail card */}
              <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 flex items-center gap-3">
                <div className="h-10 w-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                  {selectedMember.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-xs text-brand-dark truncate leading-none">{selectedMember.name}</h4>
                  <p className="text-[10px] text-gray-500 mt-1.5 font-semibold truncate">Função: {selectedMember.role}</p>
                </div>
              </div>

              {/* Status Selector (Pago vs Isento) */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Status de Pagamento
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
                    <span>Pago</span>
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
                    <span>Isento</span>
                  </button>
                </div>
              </div>

              {/* Conditional Inputs if status is 'Pago' */}
              {paymentForm.status === 'Pago' && (
                <div className="grid grid-cols-2 gap-4 animate-fade-in">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                      Valor Monetário (R$) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={paymentForm.amount}
                      onChange={(e) => setPaymentForm({ ...paymentForm, amount: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                      Data da Quitação *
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
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium focus:bg-white transition-colors font-medium"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-150 flex flex-col gap-3 mt-2">
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentModalOpen(false)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer animate-fade-in"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer animate-fade-in"
                  >
                    Salvar Dados
                  </button>
                </div>

                {/* Revert Button if the cell already had an entry */}
                {memberPayments.some(p => p.memberId === selectedMember.id && p.year === selectedYear && p.month === selectedMonth) && (
                  <button
                    type="button"
                    onClick={() => {
                      const p = memberPayments.find(pm => pm.memberId === selectedMember.id && pm.year === selectedYear && pm.month === selectedMonth);
                      handleRevertPayment(selectedMonth, p?.linkedRecordId);
                    }}
                    className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-1"
                  >
                    <Undo size={14} /> Excluir e Reverter para Pendente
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
