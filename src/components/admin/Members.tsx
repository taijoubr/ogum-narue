/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  UserPlus, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Activity, 
  CreditCard,
  FileText,
  Shield,
  Lock,
  Info
} from 'lucide-react';
import { Member, MemberPayment, UserProfile } from '../../types';

interface MembersProps {
  members: Member[];
  memberPayments?: MemberPayment[];
  currentUser: UserProfile;
  onAddMember: (member: Member) => void;
  onUpdateMember: (member: Member) => void;
  onDeleteMember: (id: string) => void;
}

export const MEMBER_PERMISSIONS = [
  { id: 'giras_fechadas', label: 'Giras Fechadas', desc: 'Permite participação em giras de desenvolvimento e trabalhos fechados.' },
  { id: 'biblioteca_privada', label: 'Biblioteca Restrita', desc: 'Acesso a estudos profundos, orações reservadas e apostilas da corrente.' },
  { id: 'isencao_mensalidade', label: 'Isenção de Mensalidade', desc: 'Isenta temporariamente ou permanentemente o membro da mensalidade da casa.' },
  { id: 'gerenciar_oferendas', label: 'Coordenar Oferendas', desc: 'Autorização para conduzir obrigações de cabeça e entregar oferendas nas dependências.' },
  { id: 'chaves_terreiro', label: 'Acesso às Chaves', desc: 'Permissão para abrir ou fechar as instalações físicas do terreiro nos dias de gira.' },
  { id: 'auxiliar_dirigente', label: 'Auxiliar de Dirigente', desc: 'Permissão especial para atuar como apoio direto nas consultas espirituais.' }
];

export const canManageMemberPermissions = (user: UserProfile) => {
  if (!user) return false;
  const roleLower = user.role.toLowerCase();
  return roleLower.includes('programador') || roleLower.includes('presidente') || user.login === 'NCodes';
};

export const canEditMembers = (user: UserProfile) => {
  if (!user) return false;
  return user.permissions.includes('all') || user.permissions.includes('members_edit');
};

export const canViewPaymentStatus = (user: UserProfile) => {
  if (!user) return false;
  const perms = user.permissions;
  const roleLower = user.role.toLowerCase();
  return (
    perms.includes('all') ||
    perms.includes('financial_view') ||
    perms.includes('financial_edit') ||
    roleLower.includes('financeiro') ||
    roleLower.includes('presidente') ||
    roleLower.includes('master') ||
    user.login === 'NCodes'
  );
};

export const canApproveMemberRegistrations = (user: UserProfile) => {
  if (!user) return false;
  const roleLower = user.role.toLowerCase();
  return (
    roleLower.includes('presidente') ||
    roleLower.includes('secretaria') ||
    roleLower.includes('secretario') ||
    roleLower.includes('secretário') ||
    roleLower.includes('programador') ||
    user.permissions.includes('all') ||
    user.permissions.includes('members_edit')
  );
};

export const getPaymentStatus = (memberId: string, memberPayments: MemberPayment[] = []) => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1; // 1-indexed (1 to 12)

  // Find payments for this member in the current year
  const paymentsForYear = memberPayments.filter(
    p => p.memberId === memberId && p.year === currentYear
  );

  // Check if there are any unpaid/pending months up to the current calendar month
  const unpaidMonths: number[] = [];
  for (let m = 1; m <= currentMonth; m++) {
    const payment = paymentsForYear.find(p => p.month === m);
    if (!payment || (payment.status !== 'Pago' && payment.status !== 'Isento')) {
      unpaidMonths.push(m);
    }
  }

  return {
    isLate: unpaidMonths.length > 0,
    unpaidMonths
  };
};

const emptyMember = (): Omit<Member, 'id'> => ({
  name: '',
  cpf: '',
  rg: '',
  birthDate: '',
  phone: '',
  email: '',
  address: '',
  entryDate: new Date().toISOString().split('T')[0],
  role: 'Médium de Corrente',
  status: 'Ativo',
  notes: '',
  photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150',
  permissions: []
});

export default function Members({
  members,
  memberPayments = [],
  currentUser,
  onAddMember,
  onUpdateMember,
  onDeleteMember
}: MembersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Todos' | 'Ativo' | 'Inativo' | 'Afastado' | 'Pendente'>('Todos');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [formData, setFormData] = useState<Omit<Member, 'id'>>(emptyMember());

  // Permissions Modal States
  const [permissionsModalOpen, setPermissionsModalOpen] = useState(false);
  const [permissionMember, setPermissionMember] = useState<Member | null>(null);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  // Search & Filter
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          member.cpf.includes(searchTerm) || 
                          member.role.toLowerCase().includes(searchTerm.toLowerCase());
    let matchesStatus = false;
    if (statusFilter === 'Todos') {
      matchesStatus = member.status !== 'Pendente';
    } else {
      matchesStatus = member.status === statusFilter;
    }
    return matchesSearch && matchesStatus;
  });

  const handleOpenAdd = () => {
    setEditingMember(null);
    setFormData(emptyMember());
    setModalOpen(true);
  };

  const handleOpenEdit = (member: Member) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      cpf: member.cpf,
      rg: member.rg,
      birthDate: member.birthDate,
      phone: member.phone,
      email: member.email,
      address: member.address,
      entryDate: member.entryDate,
      role: member.role,
      status: member.status,
      notes: member.notes,
      photoUrl: member.photoUrl,
      permissions: member.permissions || []
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingMember) {
      onUpdateMember({
        ...formData,
        id: editingMember.id
      });
    } else {
      onAddMember({
        ...formData,
        id: `m-${Date.now()}`
      });
    }
    setModalOpen(false);
  };

  const handleOpenPermissions = (member: Member) => {
    if (!canManageMemberPermissions(currentUser)) {
      alert('Você não possui permissão para gerenciar as permissões de membros.');
      return;
    }
    setPermissionMember(member);
    setSelectedPermissions(member.permissions || []);
    setPermissionsModalOpen(true);
  };

  const handleTogglePermission = (permId: string) => {
    setSelectedPermissions(prev => 
      prev.includes(permId)
        ? prev.filter(id => id !== permId)
        : [...prev, permId]
    );
  };

  const handleSavePermissions = () => {
    if (!permissionMember) return;
    onUpdateMember({
      ...permissionMember,
      permissions: selectedPermissions
    });
    setPermissionsModalOpen(false);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans">
      
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Gestão de Membros</h2>
          <p className="text-xs text-gray-500 mt-1">Cadastro unificado da corrente de médiuns, ogãs, cambones e dirigentes.</p>
        </div>
        {canEditMembers(currentUser) && (
          <button
            onClick={handleOpenAdd}
            className="bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <Plus size={16} /> Cadastrar Membro
          </button>
        )}
      </div>

      {/* Pending Approvals Section */}
      {canApproveMemberRegistrations(currentUser) && members.some(m => m.status === 'Pendente') && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4 animate-fade-in">
          <div className="flex items-center gap-2.5">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
            <h3 className="font-title text-sm font-bold text-amber-900 uppercase tracking-wider">
              Solicitações de Cadastro Aguardando Aprovação
            </h3>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {members.filter(m => m.status === 'Pendente').length} pendente(s)
            </span>
          </div>

          <p className="text-xs text-amber-800 -mt-1 leading-relaxed">
            As seguintes pessoas solicitaram cadastro como membros da casa. Avalie as informações abaixo e clique em <strong>Aprovar</strong> para integrá-las à corrente de trabalho ou <strong>Recusar</strong> para descartar o pedido.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
            {members.filter(m => m.status === 'Pendente').map(pending => (
              <div key={pending.id} className="bg-white border border-amber-100 rounded-xl p-4.5 shadow-sm flex flex-col justify-between gap-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-amber-500 text-white text-[9px] font-bold px-2 py-1 uppercase rounded-bl-lg tracking-wider">
                  Aguardando
                </div>

                <div>
                  <h4 className="font-title text-sm font-bold text-gray-800 pr-12">{pending.name}</h4>
                  <p className="text-[10px] font-semibold text-brand-medium uppercase tracking-wider mt-0.5">{pending.role}</p>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3 text-xs text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <CreditCard size={12} className="text-gray-400" />
                      <span><strong>CPF:</strong> {pending.cpf}</span>
                    </div>
                    {pending.phone && (
                      <div className="flex items-center gap-1.5">
                        <Phone size={12} className="text-gray-400" />
                        <span><strong>Whats:</strong> {pending.phone}</span>
                      </div>
                    )}
                    {pending.birthDate && (
                      <div className="flex items-center gap-1.5">
                        <Calendar size={12} className="text-gray-400" />
                        <span><strong>Nasc:</strong> {formatDate(pending.birthDate)}</span>
                      </div>
                    )}
                    {pending.email && (
                      <div className="flex items-center gap-1.5">
                        <Mail size={12} className="text-gray-400" />
                        <span className="truncate"><strong>E-mail:</strong> {pending.email}</span>
                      </div>
                    )}
                  </div>

                  {pending.address && (
                    <div className="mt-2 text-xs text-gray-600 flex items-start gap-1.5 bg-gray-50 p-2 rounded-lg border border-gray-100">
                      <MapPin size={12} className="text-gray-400 mt-0.5 shrink-0" />
                      <span><strong>Endereço:</strong> {pending.address}</span>
                    </div>
                  )}

                  {pending.notes && (
                    <div className="mt-2 text-xs text-amber-800 bg-amber-50/50 p-2 rounded-lg border border-amber-100/50">
                      <p className="font-semibold text-[10px] uppercase tracking-wider text-amber-900 mb-0.5">Mensagem do Solicitante:</p>
                      <p className="italic leading-relaxed">"{pending.notes}"</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 border-t border-gray-50 pt-3">
                  <button
                    onClick={() => {
                      if (confirm(`Confirmar a aprovação de ${pending.name} como membro ativo?`)) {
                        onUpdateMember({
                          ...pending,
                          status: 'Ativo',
                          entryDate: new Date().toISOString().split('T')[0]
                        });
                      }
                    }}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider py-2 rounded-lg cursor-pointer transition-colors shadow-sm flex items-center justify-center gap-1"
                  >
                    Aprovar
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Deseja recusar e excluir permanentemente a solicitação de ${pending.name}?`)) {
                        onDeleteMember(pending.id);
                      }
                    }}
                    className="bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-lg border border-red-100 cursor-pointer transition-colors"
                  >
                    Recusar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alert banner if they can view but not edit */}
      {!canEditMembers(currentUser) && (
        <div className="bg-blue-50 border border-blue-100/50 rounded-2xl p-4.5 flex gap-3 items-start">
          <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
          <div className="text-xs leading-relaxed text-blue-800">
            <p className="font-bold">Modo de Consulta de Membros</p>
            <p className="mt-1">
              Sua conta possui permissão apenas de visualização dos cadastros da corrente.
              O cadastro de novos membros, a edição de dados pessoais e a exclusão são restritos à Secretaria e à Presidência.
            </p>
            <p className="mt-1">
              Para gerenciar, dar baixa ou registrar isenção de mensalidades dos médiuns, utilize a aba <strong>Mensalidades</strong> no menu lateral.
            </p>
          </div>
        </div>
      )}

      {/* Filters bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Pesquisar por nome, CPF ou função..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-end">
          {([
            'Todos', 
            'Ativo', 
            'Inativo', 
            'Afastado',
            ...(canApproveMemberRegistrations(currentUser) ? ['Pendente'] : [])
          ] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                statusFilter === status
                  ? 'bg-brand-dark text-white shadow-sm'
                  : 'bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100'
              }`}
            >
              {status === 'Todos' ? 'Todos os Status' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Members Grid / List */}
      {filteredMembers.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl text-center border border-gray-100 text-gray-400 shadow-sm">
          <UserPlus size={48} className="mx-auto text-gray-300 mb-4" />
          <h4 className="font-title font-bold text-base text-brand-dark mb-1">Nenhum membro encontrado</h4>
          <p className="text-xs">Modifique os termos de pesquisa ou adicione um novo cadastro.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div 
              key={member.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-medium/30 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
                  <img 
                    src={member.photoUrl} 
                    alt={member.name}
                    className="h-14 w-14 rounded-full object-cover border border-gray-100 bg-gray-50"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark leading-tight line-clamp-1">
                      {member.name}
                    </h4>
                    <span className="text-xs text-brand-medium font-semibold tracking-wider uppercase block mt-1">
                      {member.role}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col gap-2 text-xs text-gray-600 mb-6">
                  <span className="flex items-center gap-2">
                    <Mail size={13} className="text-gray-400" /> {member.email}
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone size={13} className="text-gray-400" /> {member.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={13} className="text-gray-400 shrink-0" /> 
                    <span className="line-clamp-1">{member.address}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar size={13} className="text-gray-400" /> Admissão: {formatDate(member.entryDate)}
                  </span>
                  <span className="flex items-center gap-2">
                    <CreditCard size={13} className="text-gray-400" /> CPF: {member.cpf}
                  </span>
                </div>

                {/* Active Permissions Badges */}
                {member.permissions && member.permissions.length > 0 && (
                  <div className="mt-2 pt-2.5 border-t border-dashed border-gray-100 flex flex-wrap gap-1">
                    {member.permissions.map(permId => {
                      const p = MEMBER_PERMISSIONS.find(m => m.id === permId);
                      if (!p) return null;
                      return (
                        <span key={permId} className="bg-purple-50 text-purple-700 text-[9px] font-bold px-2 py-0.5 rounded border border-purple-100/30" title={p.desc}>
                          {p.label}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Actions & Status footer */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                    member.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700' :
                    member.status === 'Pendente' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                    member.status === 'Afastado' ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {member.status}
                  </span>

                  {canViewPaymentStatus(currentUser) && member.status !== 'Pendente' && (
                    (() => {
                      const payStatus = getPaymentStatus(member.id, memberPayments);
                      return payStatus.isLate ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-red-50 text-red-700 border border-red-100/50 flex items-center gap-1" title={`Meses pendentes de pagamento: ${payStatus.unpaidMonths.map(m => m.toString().padStart(2, '0')).join(', ')}`}>
                          <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></span>
                          Em Atraso
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-teal-50 text-teal-700 border border-teal-100/50 flex items-center gap-1" title="Mensalidades do exercício atual em dia">
                          <span className="h-1.5 w-1.5 rounded-full bg-teal-500"></span>
                          Em Dia
                        </span>
                      );
                    })()
                  )}
                </div>

                <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  {canManageMemberPermissions(currentUser) && (
                    <button
                      onClick={() => handleOpenPermissions(member)}
                      className="p-1.5 hover:bg-purple-50 hover:text-purple-600 rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-all cursor-pointer"
                      title="Gerenciar Permissões"
                    >
                      <Shield size={13} />
                    </button>
                  )}
                  {canEditMembers(currentUser) && (
                    <button
                      onClick={() => handleOpenEdit(member)}
                      className="p-1.5 hover:bg-gray-50 hover:text-brand-medium rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-all cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 size={13} />
                    </button>
                  )}
                  {canEditMembers(currentUser) && (
                    <button
                      onClick={() => {
                        if (window.confirm(`Tem certeza de que deseja excluir o cadastro de ${member.name}?`)) {
                          onDeleteMember(member.id);
                        }
                      }}
                      className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-all cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-lg text-brand-dark">
                {editingMember ? 'Editar Ficha Cadastral' : 'Cadastrar Novo Membro'}
              </h3>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="Nome completo do irmão"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Função / Cargo na Casa *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="Ex: Ogã, Cambone, Médium de Incorporação"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    CPF *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cpf}
                    onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="000.000.000-00"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    RG
                  </label>
                  <input
                    type="text"
                    value={formData.rg}
                    onChange={(e) => setFormData({ ...formData, rg: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="00.000.000-0"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Data de Nascimento
                  </label>
                  <input
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Endereço de E-mail
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="email@exemplo.com"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Número de WhatsApp / Telefone
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Endereço Residencial Completo
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  placeholder="Rua, número, complemento, bairro, cidade - UF"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Data de Entrada / Admissão
                  </label>
                  <input
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => setFormData({ ...formData, entryDate: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Status na Casa
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  >
                    <option value="Ativo">Ativo (Corrente Ativa)</option>
                    <option value="Inativo">Inativo / Desligado</option>
                    <option value="Afastado">Afastado Temporariamente</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Foto (URL da Imagem)
                  </label>
                  <input
                    type="text"
                    value={formData.photoUrl}
                    onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="https://exemplo.com/avatar.jpg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Observações Históricas ou Anamnese
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  placeholder="Observações de obrigações, guias de frente, firmezas realizadas, etc..."
                ></textarea>
              </div>

              {/* Form Actions Footer */}
              <div className="pt-4 mt-2 border-t border-gray-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-xs uppercase tracking-wider rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider rounded-lg"
                >
                  {editingMember ? 'Salvar Alterações' : 'Concluir Cadastro'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Member Permissions Modal */}
      {permissionsModalOpen && permissionMember && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-fade-in">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2">
                <Shield className="text-purple-600" size={20} />
                <h3 className="font-title font-bold text-base text-brand-dark">
                  Permissões do Membro
                </h3>
              </div>
              <button 
                onClick={() => setPermissionsModalOpen(false)}
                className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Member Card Summary */}
            <div className="p-4 bg-purple-50/50 border-b border-purple-100 flex items-center gap-3">
              <img 
                src={permissionMember.photoUrl} 
                alt={permissionMember.name} 
                className="w-10 h-10 rounded-full object-cover border border-purple-200 bg-gray-50"
              />
              <div>
                <h4 className="font-bold text-xs text-brand-dark">{permissionMember.name}</h4>
                <p className="text-[10px] text-purple-700 font-semibold uppercase tracking-wider">{permissionMember.role}</p>
              </div>
            </div>

            {/* Permissions List */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3 max-h-[50vh]">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">
                Atribuir ou remover privilégios na casa:
              </p>
              {MEMBER_PERMISSIONS.map((perm) => {
                const isChecked = selectedPermissions.includes(perm.id);
                return (
                  <div 
                    key={perm.id}
                    onClick={() => handleTogglePermission(perm.id)}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                      isChecked 
                        ? 'bg-purple-50/40 border-purple-200/80 hover:bg-purple-50/60' 
                        : 'bg-gray-50/50 border-gray-200/60 hover:bg-gray-50'
                    }`}
                  >
                    <input 
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}} // Handled by click listener on parent div
                      className="mt-0.5 rounded text-purple-600 focus:ring-purple-500 border-gray-300 cursor-pointer"
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className={`text-xs font-bold leading-none ${isChecked ? 'text-purple-950' : 'text-gray-700'}`}>
                        {perm.label}
                      </span>
                      <span className="text-[10px] text-gray-500 font-medium leading-tight">
                        {perm.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-150 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPermissionsModalOpen(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSavePermissions}
                className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer flex items-center gap-1.5 shadow-sm shadow-purple-200"
              >
                <Shield size={13} /> Salvar Permissões
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
