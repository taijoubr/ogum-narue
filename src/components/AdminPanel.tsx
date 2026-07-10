/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  Calendar, 
  Megaphone, 
  TrendingUp, 
  Image as ImageIcon,
  FileText, 
  BookOpen, 
  Settings, 
  Shield, 
  LayoutDashboard, 
  LogOut, 
  Globe, 
  User, 
  Menu, 
  X,
  AlertTriangle,
  CreditCard,
  Bell
} from 'lucide-react';

import { 
  UserProfile, 
  Member, 
  Gira, 
  Notice, 
  GalleryItem, 
  FinancialRecord, 
  MemberPayment,
  DocumentItem, 
  LibraryItem, 
  HouseConfig,
  AppNotification
} from '../types';

import Dashboard from './admin/Dashboard';
import Members from './admin/Members';
import AgendaAdmin from './admin/AgendaAdmin';
import NoticesAdmin from './admin/NoticesAdmin';
import GalleryAdmin from './admin/GalleryAdmin';
import FinancialAdmin from './admin/FinancialAdmin';
import DuesAdmin from './admin/DuesAdmin';
import DocumentsAdmin from './admin/DocumentsAdmin';
import LibraryAdmin from './admin/LibraryAdmin';
import UsersAdmin from './admin/UsersAdmin';
import ConfigAdmin from './admin/ConfigAdmin';

interface AdminPanelProps {
  currentUser: UserProfile;
  configs: HouseConfig;
  members: Member[];
  giras: Gira[];
  notices: Notice[];
  gallery: GalleryItem[];
  financials: FinancialRecord[];
  memberPayments: MemberPayment[];
  documents: DocumentItem[];
  library: LibraryItem[];
  users: UserProfile[];

  onAddMember: (item: Member) => void;
  onUpdateMember: (item: Member) => void;
  onDeleteMember: (id: string) => void;

  onAddGira: (item: Gira) => void;
  onUpdateGira: (item: Gira) => void;
  onDeleteGira: (id: string) => void;

  onAddNotice: (item: Notice) => void;
  onUpdateNotice: (item: Notice) => void;
  onDeleteNotice: (id: string) => void;

  onAddGalleryItem: (item: GalleryItem) => void;
  onDeleteGalleryItem: (id: string) => void;

  onAddRecord: (item: FinancialRecord) => void;
  onDeleteRecord: (id: string) => void;
  onUpdatePaymentStatus: (payment: Omit<MemberPayment, 'id'> & { id?: string }) => void;

  onAddDocument: (item: DocumentItem) => void;
  onDeleteDocument: (id: string) => void;

  onAddLibraryItem: (item: LibraryItem) => void;
  onUpdateLibraryItem: (item: LibraryItem) => void;
  onDeleteLibraryItem: (id: string) => void;

  onAddUser: (item: UserProfile) => void;
  onUpdateUser: (item: UserProfile) => void;
  onDeleteUser: (id: string) => void;

  onSaveConfigs: (newConfigs: HouseConfig) => void;
  notifications?: AppNotification[];
  onClearNotifications?: () => void;
  onReadNotification?: (id: string, userLogin: string) => void;

  onLogout: () => void;
  onBackToSite: () => void;
}

export default function AdminPanel({
  currentUser,
  configs,
  members,
  giras,
  notices,
  gallery,
  financials,
  memberPayments,
  documents,
  library,
  users,
  notifications = [],

  onAddMember,
  onUpdateMember,
  onDeleteMember,
  onAddGira,
  onUpdateGira,
  onDeleteGira,
  onAddNotice,
  onUpdateNotice,
  onDeleteNotice,
  onAddGalleryItem,
  onDeleteGalleryItem,
  onAddRecord,
  onDeleteRecord,
  onUpdatePaymentStatus,
  onAddDocument,
  onDeleteDocument,
  onAddLibraryItem,
  onUpdateLibraryItem,
  onDeleteLibraryItem,
  onAddUser,
  onUpdateUser,
  onDeleteUser,
  onSaveConfigs,
  onClearNotifications,
  onReadNotification,
  onLogout,
  onBackToSite
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState('Resumo');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Personal Profile states
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    login: '',
    password: '',
  });

  const handleOpenProfileModal = () => {
    setProfileForm({
      name: currentUser.name,
      email: currentUser.email || '',
      login: currentUser.login || '',
      password: currentUser.password || '',
    });
    setProfileModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm.name.trim() || !profileForm.login.trim()) {
      alert('Nome e Login são obrigatórios.');
      return;
    }
    onUpdateUser({
      ...currentUser,
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      login: profileForm.login.trim(),
      password: profileForm.password || '123456',
    });
    setProfileModalOpen(false);
    alert('Perfil pessoal atualizado com sucesso!');
  };

  // Enterprise RBAC security check
  const hasPermission = (tabName: string): boolean => {
    const perms = currentUser.permissions;
    if (perms.includes('all')) return true;

    switch (tabName) {
      case 'Resumo':
        return true;
      case 'Membros':
        return perms.includes('members_view') || perms.includes('members_edit');
      case 'Agenda':
        return true;
      case 'Avisos':
        return true;
      case 'Galeria':
        return perms.includes('gallery_edit');
      case 'Financeiro':
        return perms.includes('financial_view') || perms.includes('financial_edit');
      case 'Mensalidades':
        return true;
      case 'Documentos':
        return perms.includes('documents_edit') || perms.includes('documents_view') || perms.includes('library_view');
      case 'Biblioteca':
        return perms.includes('library_view') || perms.includes('all');
      case 'Usuários':
        return currentUser.role.toLowerCase().includes('programador') || currentUser.role.toLowerCase().includes('presidente');
      case 'Configurações':
        return currentUser.role.toLowerCase().includes('programador') || currentUser.role.toLowerCase().includes('presidente');
      default:
        return false;
    }
  };

  const navItems = [
    { name: 'Resumo', icon: LayoutDashboard },
    { name: 'Membros', icon: Users },
    { name: 'Agenda', icon: Calendar },
    { name: 'Avisos', icon: Megaphone },
    { name: 'Galeria', icon: ImageIcon },
    { name: 'Financeiro', icon: TrendingUp },
    { name: 'Mensalidades', icon: CreditCard },
    { name: 'Documentos', icon: FileText },
    { name: 'Biblioteca', icon: BookOpen },
    { name: 'Usuários', icon: Shield },
    { name: 'Configurações', icon: Settings },
  ];

  const renderActiveComponent = () => {
    // If user lacks permission, display standard access denied screen
    if (!hasPermission(activeTab)) {
      return (
        <div className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm text-center max-w-xl mx-auto mt-12 animate-fade-in">
          <AlertTriangle size={48} className="mx-auto text-amber-500 mb-4 animate-bounce" />
          <h3 className="font-title font-bold text-lg text-brand-dark mb-2">Acesso Restrito</h3>
          <p className="text-xs text-gray-500 leading-relaxed mb-6">
            Seu usuário com perfil <span className="font-bold text-brand-medium">({currentUser.role})</span> não possui privilégios de segurança para visualizar ou alterar esta área de controle. Entre em contato com o Dirigente Espiritual da casa.
          </p>
          <button
            onClick={() => setActiveTab('Resumo')}
            className="bg-brand-dark text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl"
          >
            Voltar ao Resumo
          </button>
        </div>
      );
    }

    switch (activeTab) {
      case 'Resumo':
        return (
          <Dashboard 
            members={members}
            giras={giras}
            notices={notices}
            financials={financials}
            onNavigateToTab={(tab) => {
              if (hasPermission(tab)) setActiveTab(tab);
            }}
            hasPermission={hasPermission}
          />
        );
      case 'Membros':
        return (
          <Members 
            members={members}
            memberPayments={memberPayments}
            currentUser={currentUser}
            onAddMember={onAddMember}
            onUpdateMember={onUpdateMember}
            onDeleteMember={onDeleteMember}
          />
        );
      case 'Agenda':
        return (
          <AgendaAdmin 
            giras={giras}
            onAddGira={onAddGira}
            onUpdateGira={onUpdateGira}
            onDeleteGira={onDeleteGira}
            canEdit={currentUser.permissions.includes('all') || currentUser.permissions.includes('agenda_edit')}
          />
        );
      case 'Avisos':
        return (
          <NoticesAdmin 
            notices={notices}
            onAddNotice={onAddNotice}
            onUpdateNotice={onUpdateNotice}
            onDeleteNotice={onDeleteNotice}
            canEdit={currentUser.permissions.includes('all') || currentUser.permissions.includes('notices_edit')}
          />
        );
      case 'Galeria':
        return (
          <GalleryAdmin 
            gallery={gallery}
            onAddGalleryItem={onAddGalleryItem}
            onDeleteGalleryItem={onDeleteGalleryItem}
          />
        );
      case 'Financeiro':
        return (
          <FinancialAdmin 
            financials={financials}
            memberPayments={memberPayments}
            members={members}
            onAddRecord={onAddRecord}
            onDeleteRecord={onDeleteRecord}
            onUpdatePaymentStatus={onUpdatePaymentStatus}
            currentUser={currentUser}
          />
        );
      case 'Mensalidades':
        return (
          <DuesAdmin 
            memberPayments={memberPayments}
            members={members}
            onUpdatePaymentStatus={onUpdatePaymentStatus}
            currentUser={currentUser}
          />
        );
      case 'Documentos':
        return (
          <DocumentsAdmin 
            documents={documents}
            onAddDocument={onAddDocument}
            onDeleteDocument={onDeleteDocument}
          />
        );
      case 'Biblioteca':
        return (
          <LibraryAdmin 
            library={library}
            onAddLibraryItem={onAddLibraryItem}
            onUpdateLibraryItem={onUpdateLibraryItem}
            onDeleteLibraryItem={onDeleteLibraryItem}
          />
        );
      case 'Usuários':
        return (
          <UsersAdmin 
            users={users}
            currentUser={currentUser}
            onAddUser={onAddUser}
            onUpdateUser={onUpdateUser}
            onDeleteUser={onDeleteUser}
          />
        );
      case 'Configurações':
        return (
          <ConfigAdmin 
            configs={configs}
            onSaveConfigs={onSaveConfigs}
          />
        );
      default:
        return <div>Em breve</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      
      {/* 1. Sidebar Navigation (Left - Desktop) */}
      <aside className={`bg-brand-dark text-white w-64 border-r border-brand-medium/20 flex-col shrink-0 sticky top-0 h-screen justify-between z-30 transition-transform duration-300 ${
        sidebarOpen 
          ? 'translate-x-0 absolute inset-y-0 left-0 z-30 flex' 
          : 'max-md:hidden md:flex md:translate-x-0'
      }`}>
        <div>
          {/* Sidebar Header */}
          <div className="h-20 flex items-center gap-3 px-6 border-b border-white/5 bg-black/10">
            <div className="h-10 w-10 bg-brand-medium rounded-lg flex items-center justify-center text-white overflow-hidden border border-brand-medium/30">
              {configs.logoUrl ? (
                <img src={configs.logoUrl} alt="Logo" className="h-full w-full object-cover" />
              ) : (
                <span className="font-title font-bold text-base">ON</span>
              )}
            </div>
            <div>
              <h2 className="font-title font-bold text-xs tracking-wider uppercase leading-tight text-white">
                Ogum Naruê
              </h2>
              <span className="text-[10px] text-brand-medium font-bold uppercase tracking-widest">
                Painel Interno
              </span>
            </div>
          </div>

          {/* Nav list */}
          <nav className="p-4 flex flex-col gap-1.5 overflow-y-auto max-h-[calc(100vh-140px)]">
            {navItems
              .filter((item) => item.name === 'Resumo' || hasPermission(item.name))
              .map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.name;
                const allowed = hasPermission(item.name);
                
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setActiveTab(item.name);
                      setSidebarOpen(false);
                    }}
                    disabled={!allowed && item.name !== 'Resumo'}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isSelected 
                        ? 'bg-brand-medium text-white shadow-md' 
                        : allowed
                          ? 'text-gray-400 hover:text-white hover:bg-white/5'
                          : 'text-gray-600 cursor-not-allowed opacity-40'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.name}</span>
                  </button>
                );
              })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5 bg-black/10 flex items-center justify-between">
          <button 
            onClick={handleOpenProfileModal}
            className="flex items-center gap-2 max-w-[160px] hover:bg-white/5 p-1.5 rounded-xl transition-all text-left cursor-pointer group border border-transparent hover:border-white/10 shrink-0"
            title="Editar dados do meu perfil"
          >
            <div className="h-8 w-8 rounded-full bg-white/5 group-hover:bg-brand-medium/20 group-hover:text-brand-medium flex items-center justify-center text-white text-xs border border-white/10 shrink-0 transition-all">
              <User size={14} className="group-hover:scale-110 transition-transform" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-xs text-white truncate leading-none group-hover:text-brand-medium transition-colors">
                {currentUser.name}
              </p>
              <span className="text-[9px] text-gray-400 font-semibold uppercase mt-1 block truncate">
                {currentUser.role}
              </span>
            </div>
          </button>
          <button 
            onClick={onLogout}
            className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-colors cursor-pointer"
            title="Encerrar Sessão"
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* 2. Main Content Area (Right) */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        
        {/* Top Header navbar */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-20 shadow-sm print:hidden">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 text-gray-500 hover:text-brand-dark hover:bg-gray-100 rounded-lg"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-medium animate-pulse"></span>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider hidden sm:inline">
                Ambiente de Gerenciamento Conectado
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2.5 text-gray-500 hover:text-brand-dark hover:bg-gray-100 rounded-xl relative transition-colors cursor-pointer"
                title="Notificações"
              >
                <Bell size={18} className={notifications.filter(n => !n.readBy?.includes(currentUser.login)).length > 0 ? "text-brand-medium animate-bounce" : ""} />
                {notifications.filter(n => !n.readBy?.includes(currentUser.login)).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white">
                    {notifications.filter(n => !n.readBy?.includes(currentUser.login)).length}
                  </span>
                )}
              </button>
              
              {notificationsOpen && (
                <>
                  {/* Backdrop for easy closing */}
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setNotificationsOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-150 rounded-2xl shadow-xl z-50 overflow-hidden animate-fade-in flex flex-col">
                    <div className="p-3.5 border-b border-gray-150 flex justify-between items-center bg-gray-50/70">
                      <span className="font-bold text-xs text-brand-dark uppercase tracking-wider">Notificações ({notifications.length})</span>
                      {notifications.length > 0 && onClearNotifications && (
                        <button 
                          onClick={() => {
                            onClearNotifications();
                            setNotificationsOpen(false);
                          }}
                          className="text-[10px] text-red-500 hover:text-red-700 font-bold uppercase tracking-wider cursor-pointer"
                        >
                          Limpar Tudo
                        </button>
                      )}
                    </div>
                    
                    <div className="divide-y divide-gray-100 max-h-72 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="text-center py-8 px-4 text-xs text-gray-400 italic">
                          Nenhuma notificação por aqui no momento.
                        </div>
                      ) : (
                        notifications.map((n) => {
                          const isRead = n.readBy?.includes(currentUser.login);
                          return (
                            <div 
                              key={n.id} 
                              onClick={() => {
                                if (onReadNotification) onReadNotification(n.id, currentUser.login);
                              }}
                              className={`p-3.5 text-left transition-colors cursor-pointer flex flex-col gap-1.5 hover:bg-gray-50 ${!isRead ? 'bg-brand-medium/5' : ''}`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <span className={`font-bold text-xs text-brand-dark line-clamp-1 ${!isRead ? 'text-brand-medium' : ''}`}>
                                  {n.title}
                                </span>
                                <span className="text-[9px] text-gray-400 shrink-0 font-medium">{n.date}</span>
                              </div>
                              <p className="text-[11px] text-gray-500 leading-relaxed whitespace-pre-wrap">{n.message}</p>
                              <div className="flex justify-between items-center mt-1 text-[9px] text-gray-400 font-semibold">
                                <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.5 rounded-full uppercase tracking-widest text-[8px]">
                                  Enviado para {n.recipientsCount} membros
                                </span>
                                {!isRead && (
                                  <span className="h-2 w-2 rounded-full bg-brand-medium"></span>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={onBackToSite}
              className="bg-gray-50 hover:bg-gray-100 text-brand-dark border border-gray-200 font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-[1.01]"
            >
              <Globe size={14} /> Ver Site Público
            </button>
          </div>
        </header>

        {/* Dynamic content rendering frame */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto print:p-0">
          {renderActiveComponent()}
        </main>

      </div>

      {/* Personal Profile Modal */}
      {profileModalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-md overflow-hidden flex flex-col animate-fade-in">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2">
                <User className="text-brand-medium" size={20} />
                <h3 className="font-title font-bold text-base text-brand-dark">
                  Meu Perfil Pessoal
                </h3>
              </div>
              <button 
                type="button"
                onClick={() => setProfileModalOpen(false)} 
                className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="p-6 flex flex-col gap-4">
              <div className="bg-brand-light/20 p-3 rounded-xl border border-brand-light/30 flex items-center gap-3">
                <div className="h-10 w-10 bg-brand-medium text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-brand-dark leading-none">{currentUser.name}</h4>
                  <p className="text-[10px] text-gray-500 mt-1 font-semibold">Nível de Acesso: <span className="text-brand-medium font-bold">{currentUser.role}</span></p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  E-mail
                </label>
                <input
                  type="email"
                  required
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Nome de Usuário (Login)
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.login}
                    onChange={(e) => setProfileForm({ ...profileForm, login: e.target.value })}
                    className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Senha de Acesso
                  </label>
                  <input
                    type="password"
                    required
                    value={profileForm.password}
                    onChange={(e) => setProfileForm({ ...profileForm, password: e.target.value })}
                    className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-brand-medium focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-150 flex justify-end gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                >
                  Salvar Perfil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
