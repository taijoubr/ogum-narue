/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Search, Shield, ShieldAlert, X, ShieldCheck, Mail, Check, AlertTriangle, Edit2, Lock } from 'lucide-react';
import { UserProfile, UserRole } from '../../types';

interface UsersAdminProps {
  users: UserProfile[];
  currentUser: UserProfile;
  onAddUser: (user: UserProfile) => void;
  onUpdateUser: (user: UserProfile) => void;
  onDeleteUser: (id: string) => void;
}

const emptyUser = (): Omit<UserProfile, 'id'> => ({
  name: '',
  email: '',
  login: '',
  role: 'Visitante',
  permissions: ['library_view'],
  active: true
});

const ALL_PERMISSION_KEYS = [
  { key: 'all', label: 'Acesso Geral e Irrestrito (Superuser)', desc: 'Garante acesso absoluto para modificar configurações, apagar registros e gerenciar usuários.' },
  { key: 'members_view', label: 'Visualizar Membros', desc: 'Permite buscar e ler a ficha detalhada de médiuns e assistidos.' },
  { key: 'members_edit', label: 'Cadastrar/Editar Membros', desc: 'Permite adicionar, atualizar ficha cadastral ou afastar membros.' },
  { key: 'financial_view', label: 'Visualizar Finanças', desc: 'Permite ver fluxo de caixa, mensalidades e balancetes da tesouraria.' },
  { key: 'financial_edit', label: 'Lançar Finanças', desc: 'Permite registrar receitas, despesas, doações e mensalidades no livro caixa.' },
  { key: 'agenda_edit', label: 'Organizar Agenda', desc: 'Permite criar, suspender ou reagendar giras públicas e sessões.' },
  { key: 'notices_edit', label: 'Publicar Avisos', desc: 'Permite escrever, alterar e postar informativos no mural público do site.' },
  { key: 'gallery_edit', label: 'Gerenciar Imagens', desc: 'Permite criar álbuns e fazer upload de novos momentos na galeria.' },
  { key: 'documents_edit', label: 'Gerenciar Documentos', desc: 'Permite carregar novos regimentos internos ou estatutos na nuvem.' }
];

const isMasterUser = (user: UserProfile) => {
  return user.role === 'Programador (master)' || user.login === 'NCodes';
};

const canManagePermissions = (user: UserProfile) => {
  if (!user) return false;
  const roleLower = user.role.toLowerCase();
  return roleLower.includes('programador') || roleLower.includes('presidente') || user.login === 'NCodes';
};

export default function UsersAdmin({
  users,
  currentUser,
  onAddUser,
  onUpdateUser,
  onDeleteUser
}: UsersAdminProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Profile / Creation Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [formData, setFormData] = useState<Omit<UserProfile, 'id'>>(emptyUser());

  // Dedicated Permissions Modal States
  const [permissionsModalOpen, setPermissionsModalOpen] = useState(false);
  const [permissionTargetUser, setPermissionTargetUser] = useState<UserProfile | null>(null);
  const [tempPermissions, setTempPermissions] = useState<string[]>([]);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    if (!canManagePermissions(currentUser)) {
      alert('Apenas usuários Nível 1 (Presidente) ou Master podem cadastrar novos operadores.');
      return;
    }
    setEditingUser(null);
    setFormData(emptyUser());
    setModalOpen(true);
  };

  const handleOpenEditProfile = (user: UserProfile) => {
    if (!canManagePermissions(currentUser)) {
      alert('Apenas usuários Nível 1 (Presidente) ou Master podem alterar os dados cadastrais.');
      return;
    }
    if (isMasterUser(user) && !isMasterUser(currentUser)) {
      alert('Você não tem permissão para alterar as configurações do usuário Programador (master).');
      return;
    }
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      login: user.login || '',
      role: user.role,
      permissions: user.permissions || [],
      active: user.active
    });
    setModalOpen(true);
  };

  // Open dedicated permissions-only modal
  const handleOpenPermissionsModal = (user: UserProfile) => {
    if (isMasterUser(user) && !isMasterUser(currentUser)) {
      alert('Você não tem permissão para gerenciar as permissões do usuário Programador (master).');
      return;
    }
    setPermissionTargetUser(user);
    setTempPermissions(user.permissions || []);
    setPermissionsModalOpen(true);
  };

  const handlePermissionToggle = (permKey: string) => {
    if (!canManagePermissions(currentUser)) {
      alert('Você não possui privilégios de Nível 1 ou Master para alterar permissões.');
      return;
    }
    let currentPerms = [...tempPermissions];
    if (permKey === 'all') {
      currentPerms = currentPerms.includes('all') ? [] : ['all'];
    } else {
      currentPerms = currentPerms.filter(p => p !== 'all');
      if (currentPerms.includes(permKey)) {
        currentPerms = currentPerms.filter(p => p !== permKey);
      } else {
        currentPerms.push(permKey);
      }
    }
    setTempPermissions(currentPerms);
  };

  const handleSavePermissionsOnly = () => {
    if (!permissionTargetUser) return;
    if (!canManagePermissions(currentUser)) {
      alert('Apenas usuários Nível 1 (Presidente) ou Master podem alterar as permissões.');
      return;
    }
    onUpdateUser({
      ...permissionTargetUser,
      permissions: tempPermissions
    });
    setPermissionsModalOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.login) {
      alert('Por favor, preencha todos os campos obrigatórios (Nome, E-mail e Login).');
      return;
    }

    if (formData.role === 'Programador (master)' && !isMasterUser(currentUser)) {
      alert('Você não tem permissão para atribuir o cargo de Programador (master).');
      return;
    }

    if (editingUser) {
      if (isMasterUser(editingUser) && !isMasterUser(currentUser)) {
        alert('Apenas o Programador (master) pode alterar suas próprias configurações.');
        return;
      }
      onUpdateUser({
        ...formData,
        id: editingUser.id
      });
    } else {
      // Default level 1 to 'all', others starting with library_view
      const initialPerms = formData.role === 'Presidente (Nível 1)' ? ['all'] : ['library_view'];
      onAddUser({
        ...formData,
        permissions: initialPerms,
        id: `u-${Date.now()}`
      });
    }
    setModalOpen(false);
  };

  const handleToggleActive = (user: UserProfile) => {
    if (!canManagePermissions(currentUser)) {
      alert('Apenas usuários Nível 1 (Presidente) ou Master podem alterar o status de operadores.');
      return;
    }
    if (isMasterUser(user) && !isMasterUser(currentUser)) {
      alert('Apenas o Programador (master) pode alterar as configurações do usuário master.');
      return;
    }
    if (user.id === currentUser.id) {
      alert('Você não pode desativar seu próprio usuário em sessão.');
      return;
    }
    onUpdateUser({
      ...user,
      active: !user.active
    });
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Usuários e Permissões</h2>
          <p className="text-xs text-gray-500 mt-1">Gerencie credenciais administrativas da secretaria, tesouraria e as permissões de acesso ao sistema.</p>
        </div>
        {canManagePermissions(currentUser) && (
          <button
            onClick={handleOpenAdd}
            className="bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <Plus size={16} /> Novo Usuário
          </button>
        )}
      </div>

      {/* Filter and search */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Pesquisar usuários por nome, email ou perfil..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors"
          />
        </div>
      </div>

      {/* Grid of Users */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => {
          const isMe = user.id === currentUser.id;
          const hasEditPermission = canManagePermissions(currentUser) && (!isMasterUser(user) || isMasterUser(currentUser));
          
          return (
            <div 
              key={user.id} 
              className={`bg-white rounded-2xl border p-6 shadow-sm flex flex-col justify-between group transition-all duration-300 ${
                isMe ? 'border-brand-medium/50 bg-brand-light/30 ring-1 ring-brand-medium/10' : 'border-gray-100 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                      user.role.includes('Programador') ? 'bg-purple-50 text-purple-600' :
                      user.role.includes('Presidente') ? 'bg-amber-50 text-amber-600' :
                      user.role.includes('Secretaria') ? 'bg-blue-50 text-brand-medium' :
                      user.role.includes('Tesouraria') ? 'bg-emerald-50 text-emerald-600' :
                      user.role.includes('Procuradoria') ? 'bg-cyan-50 text-cyan-600' : 'bg-gray-50 text-gray-500'
                    }`}>
                      <Shield size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-brand-dark flex items-center gap-1.5 leading-none">
                        {user.name} 
                        {isMe && <span className="bg-brand-medium/10 text-brand-medium text-[9px] px-1.5 py-0.5 rounded uppercase font-bold">Você</span>}
                      </h4>
                      <span className="text-[10px] text-gray-400 font-medium block mt-1">
                        Login: <strong className="text-gray-600">{user.login || 'Não cadastrado'}</strong> | {user.email}
                      </span>
                    </div>
                  </div>

                  {/* Edit profile details button */}
                  {hasEditPermission && (
                    <button
                      onClick={() => handleOpenEditProfile(user)}
                      className="p-1.5 hover:bg-gray-50 text-gray-400 hover:text-brand-medium rounded-lg border border-transparent hover:border-gray-100 transition-colors cursor-pointer"
                      title="Editar Dados Cadastrais"
                    >
                      <Edit2 size={13} />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  <span className="bg-brand-dark text-brand-medium text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {user.role}
                  </span>
                  
                  {user.permissions && user.permissions.includes('all') ? (
                    <button 
                      onClick={() => handleOpenPermissionsModal(user)}
                      className="bg-amber-50 text-amber-700 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-0.5 hover:bg-amber-100 transition-colors cursor-pointer"
                      title="Clique para ver ou ajustar permissões"
                    >
                      <ShieldAlert size={10} /> Full Access
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleOpenPermissionsModal(user)}
                      className="bg-gray-100 text-gray-500 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors cursor-pointer animate-pulse"
                      title="Clique para gerenciar permissões"
                    >
                      {(user.permissions || []).length} Permissões
                    </button>
                  )}
                </div>
              </div>

              {/* Status footer and tools */}
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-xs">
                <button
                  onClick={() => handleToggleActive(user)}
                  disabled={isMe || !hasEditPermission}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider transition-colors border ${
                    (isMe || !hasEditPermission)
                      ? 'bg-gray-50 text-gray-400 border-gray-100 cursor-not-allowed opacity-60' :
                    user.active 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100 cursor-pointer' 
                      : 'bg-gray-50 text-gray-400 border-gray-100 hover:bg-gray-100 cursor-pointer'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${user.active ? 'bg-emerald-600' : 'bg-gray-400'}`}></span>
                  {user.active ? 'Ativo' : 'Inativo'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenPermissionsModal(user)}
                    className="font-bold text-xs uppercase text-brand-medium hover:text-brand-dark cursor-pointer"
                  >
                    {canManagePermissions(currentUser) ? 'Editar Permissões' : 'Ver Permissões'}
                  </button>
                  {!isMe && !isMasterUser(user) && canManagePermissions(currentUser) && (
                    <>
                      <span className="text-gray-200">|</span>
                      <button
                        onClick={() => {
                          if (window.confirm(`Tem certeza de que deseja banir/excluir o usuário ${user.name}?`)) {
                            onDeleteUser(user.id);
                          }
                        }}
                        className="text-red-500 hover:text-red-700 font-bold text-xs uppercase cursor-pointer"
                      >
                        Excluir
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Profile/Creation Modal (Only basic data) */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-xl overflow-hidden flex flex-col">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-lg text-brand-dark">
                {editingUser ? 'Ajustar Cadastro' : 'Criar Operador de Sistema'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nome do operador"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Nome de Usuário (Login) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: admin, secretaria"
                    value={formData.login}
                    onChange={(e) => setFormData({ ...formData, login: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    E-mail de Operação *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                      <Mail size={14} />
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="usuario@narue.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-9 pr-3.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Perfil / Função no Sistema *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  >
                    {isMasterUser(currentUser) && (
                      <option value="Programador (master)">Programador (master)</option>
                    )}
                    <option value="Presidente (Nível 1)">Presidente (Nível 1)</option>
                    <option value="Secretaria (Nível 2)">Secretaria (Nível 2)</option>
                    <option value="Tesouraria (Nível 3)">Tesouraria (Nível 3)</option>
                    <option value="Procuradoria (nível 2)">Procuradoria (nível 2)</option>
                    <option value="Médium">Médium (Fichas Internas e Biblioteca)</option>
                    <option value="Visitante">Visitante (Leitura Geral)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Status Cadastral
                  </label>
                  <select
                    value={formData.active ? 'true' : 'false'}
                    onChange={(e) => setFormData({ ...formData, active: e.target.value === 'true' })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  >
                    <option value="true">Operador Ativo e Autorizado</option>
                    <option value="false">Bloqueado / Sem Acesso</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 flex justify-end gap-3 mt-4">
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
                  {editingUser ? 'Salvar Dados' : 'Criar Operador'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* DEDICATED PERMISSIONS-ONLY MODAL (Dar ou tirar permissões) */}
      {permissionsModalOpen && permissionTargetUser && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-xl max-h-[85vh] overflow-hidden flex flex-col animate-fade-in">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2">
                <Shield className="text-brand-medium" size={20} />
                <h3 className="font-title font-bold text-base text-brand-dark">
                  Gerenciar Permissões de Operação
                </h3>
              </div>
              <button 
                onClick={() => setPermissionsModalOpen(false)}
                className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg cursor-pointer animate-pulse"
              >
                <X size={18} />
              </button>
            </div>

            {/* Operator Card Header inside the modal */}
            <div className="px-5 py-4 bg-brand-light/20 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-brand-dark leading-none">{permissionTargetUser.name}</h4>
                <p className="text-[10px] text-gray-400 mt-1 font-semibold">Login: <span className="text-gray-600">{permissionTargetUser.login}</span> | {permissionTargetUser.email}</p>
              </div>
              <span className="bg-brand-dark text-brand-medium text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {permissionTargetUser.role}
              </span>
            </div>

            {/* Warning if not Level 1 or Master */}
            {!canManagePermissions(currentUser) && (
              <div className="p-3 mx-5 mt-4 bg-amber-50 rounded-xl border border-amber-200/50 flex items-start gap-2.5">
                <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={14} />
                <p className="text-[10px] text-amber-800 font-medium">
                  Modo de Leitura: Apenas usuários Nível 1 (Presidente) ou Master podem conceder ou revogar permissões.
                </p>
              </div>
            )}

            {/* Matrix of Permissions with toggles */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-2.5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                Diretrizes e privilégios autorizados:
              </span>
              
              <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden bg-gray-50/20">
                {ALL_PERMISSION_KEYS.map((perm) => {
                  const isChecked = tempPermissions.includes(perm.key);
                  const canToggle = canManagePermissions(currentUser);
                  
                  return (
                    <div 
                      key={perm.key}
                      onClick={() => {
                        if (canToggle) {
                          handlePermissionToggle(perm.key);
                        }
                      }}
                      className={`p-3.5 text-xs flex gap-3 select-none transition-colors ${
                        canToggle ? 'cursor-pointer' : 'cursor-not-allowed opacity-85'
                      } ${
                        isChecked 
                          ? 'bg-brand-light/30 hover:bg-brand-light/40' 
                          : 'bg-white hover:bg-gray-50'
                      }`}
                    >
                      <div className={`h-4.5 w-4.5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                        isChecked ? 'bg-brand-medium border-brand-medium text-white' : 'border-gray-300 bg-white'
                      }`}>
                        {isChecked && <Check size={11} strokeWidth={3} />}
                      </div>
                      <div>
                        <p className={`font-bold ${isChecked ? 'text-brand-dark' : 'text-gray-700'}`}>
                          {perm.label}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">
                          {perm.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-150 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPermissionsModalOpen(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
              >
                {canManagePermissions(currentUser) ? 'Cancelar' : 'Fechar'}
              </button>
              {canManagePermissions(currentUser) && (
                <button
                  type="button"
                  onClick={handleSavePermissionsOnly}
                  className="px-5 py-2 bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer flex items-center gap-1.5 shadow-sm shadow-brand-medium/20"
                >
                  <Shield size={13} /> Salvar Permissões
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
