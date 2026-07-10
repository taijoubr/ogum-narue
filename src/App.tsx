/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  INITIAL_MEMBERS, 
  INITIAL_GIRAS, 
  INITIAL_NOTICES, 
  INITIAL_GALLERY, 
  INITIAL_FINANCIAL, 
  INITIAL_DOCUMENTS, 
  INITIAL_LIBRARY, 
  INITIAL_USERS, 
  INITIAL_CONFIG,
  INITIAL_MEMBER_PAYMENTS
} from './mockData';

import { 
  Member, 
  Gira, 
  Notice, 
  GalleryItem, 
  FinancialRecord, 
  DocumentItem, 
  LibraryItem, 
  UserProfile, 
  HouseConfig,
  MemberPayment,
  AppNotification
} from './types';

import PublicSite from './components/PublicSite';
import Login from './components/admin/Login';
import AdminPanel from './components/AdminPanel';

import { db, handleFirestoreError, OperationType } from './firebase';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

export default function App() {
  // 1. Centralized LocalStorage State Synchronization
  const [configs, setConfigs] = useState<HouseConfig>(() => {
    const saved = localStorage.getItem('on_configs');
    return saved ? JSON.parse(saved) : INITIAL_CONFIG;
  });

  // Sync configs with Firestore in real-time
  useEffect(() => {
    const docRef = doc(db, 'configs', 'current');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setConfigs(docSnap.data() as HouseConfig);
      } else {
        // Initialize document with current configs if it doesn't exist
        setDoc(docRef, configs).catch(err => handleFirestoreError(err, OperationType.WRITE, 'configs/current'));
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'configs/current');
    });
    return () => unsubscribe();
  }, []);

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('on_members');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  const [giras, setGiras] = useState<Gira[]>(() => {
    const saved = localStorage.getItem('on_giras');
    return saved ? JSON.parse(saved) : INITIAL_GIRAS;
  });

  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('on_notices');
    return saved ? JSON.parse(saved) : INITIAL_NOTICES;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('on_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [financials, setFinancials] = useState<FinancialRecord[]>(() => {
    const saved = localStorage.getItem('on_financials');
    return saved ? JSON.parse(saved) : INITIAL_FINANCIAL;
  });

  const [memberPayments, setMemberPayments] = useState<MemberPayment[]>(() => {
    const saved = localStorage.getItem('on_member_payments');
    return saved ? JSON.parse(saved) : INITIAL_MEMBER_PAYMENTS;
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const saved = localStorage.getItem('on_documents');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });

  const [library, setLibrary] = useState<LibraryItem[]>(() => {
    const saved = localStorage.getItem('on_library');
    return saved ? JSON.parse(saved) : INITIAL_LIBRARY;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('on_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('on_users');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as UserProfile[];
        if (!parsed.some(u => u.login === 'NCodes')) {
          localStorage.removeItem('on_current_user'); // Clear stale session if present
          return INITIAL_USERS;
        }
        return parsed;
      } catch (e) {
        return INITIAL_USERS;
      }
    }
    return INITIAL_USERS;
  });

  // Authentication & Session States
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('on_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [viewMode, setViewMode] = useState<'visitor' | 'login' | 'admin'>(() => {
    const saved = localStorage.getItem('on_view_mode');
    return saved === 'admin' && localStorage.getItem('on_current_user') 
      ? 'admin' 
      : 'visitor';
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('on_configs', JSON.stringify(configs));
  }, [configs]);

  useEffect(() => {
    localStorage.setItem('on_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('on_giras', JSON.stringify(giras));
  }, [giras]);

  useEffect(() => {
    localStorage.setItem('on_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('on_gallery', JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem('on_financials', JSON.stringify(financials));
  }, [financials]);

  useEffect(() => {
    localStorage.setItem('on_member_payments', JSON.stringify(memberPayments));
  }, [memberPayments]);

  useEffect(() => {
    localStorage.setItem('on_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('on_library', JSON.stringify(library));
  }, [library]);

  useEffect(() => {
    localStorage.setItem('on_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('on_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('on_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('on_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('on_view_mode', viewMode);
  }, [viewMode]);

  // 2. Centralized CRUD Handlers
  // Members CRUD
  const handleAddMember = (item: Member) => setMembers([item, ...members]);
  const handleUpdateMember = (item: Member) => {
    setMembers(members.map(m => m.id === item.id ? item : m));
  };
  const handleDeleteMember = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const handleRegisterMember = (item: Omit<Member, 'id' | 'status'>) => {
    const newMember: Member = {
      ...item,
      id: `m-${Date.now()}`,
      status: 'Pendente'
    };
    setMembers([newMember, ...members]);
  };

  // Agenda / Giras CRUD
  const handleAddGira = (item: Gira) => setGiras([item, ...giras]);
  const handleUpdateGira = (item: Gira) => {
    setGiras(giras.map(g => g.id === item.id ? item : g));
  };
  const handleDeleteGira = (id: string) => {
    setGiras(giras.filter(g => g.id !== id));
  };

  // Notifications helpers
  const triggerNoticeNotification = (notice: Notice) => {
    const totalMembers = members.length;
    const newNotification: AppNotification = {
      id: `notif-${Date.now()}`,
      noticeId: notice.id,
      title: 'Novo Comunicado Interno',
      message: `Novo comunicado publicado no painel interno: "${notice.title}". Acesse o mural para ler o conteúdo completo.`,
      date: new Date().toLocaleDateString('pt-BR'),
      timestamp: Date.now(),
      recipientsCount: totalMembers,
      readBy: []
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleClearNotifications = () => setNotifications([]);
  const handleReadNotification = (id: string, userLogin: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, readBy: n.readBy.includes(userLogin) ? n.readBy : [...n.readBy, userLogin] } : n));
  };

  // Notices CRUD
  const handleAddNotice = (item: Notice) => {
    setNotices([item, ...notices]);
    if (item.published && item.scope === 'internal') {
      triggerNoticeNotification(item);
    }
  };
  const handleUpdateNotice = (item: Notice) => {
    const previous = notices.find(n => n.id === item.id);
    const isTransitioningToInternalPublished = item.published && item.scope === 'internal' && (!previous || !previous.published || previous.scope !== 'internal');
    
    setNotices(notices.map(n => n.id === item.id ? item : n));
    
    if (isTransitioningToInternalPublished) {
      triggerNoticeNotification(item);
    }
  };
  const handleDeleteNotice = (id: string) => {
    setNotices(notices.filter(n => n.id !== id));
  };

  // Gallery CRUD
  const handleAddGalleryItem = (item: GalleryItem) => setGallery([item, ...gallery]);
  const handleDeleteGalleryItem = (id: string) => {
    setGallery(gallery.filter(g => g.id !== id));
  };

  // Financial CRUD
  const handleAddRecord = (item: FinancialRecord) => setFinancials([item, ...financials]);
  const handleDeleteRecord = (id: string) => {
    setFinancials(financials.filter(f => f.id !== id));
    setMemberPayments(memberPayments.filter(p => p.linkedRecordId !== id));
  };

  const handleUpdatePaymentStatus = (payment: Omit<MemberPayment, 'id'> & { id?: string }) => {
    let updatedPayments = [...memberPayments];
    let updatedFinancials = [...financials];

    if (payment.status === 'Pago') {
      const recordId = payment.linkedRecordId || `f-${Date.now()}`;
      const newRecord: FinancialRecord = {
        id: recordId,
        type: 'Mensalidade',
        category: 'Mensalidade de Médium',
        amount: payment.amount,
        date: payment.date || new Date().toISOString().split('T')[0],
        description: payment.description || `Mensalidade de Médium - Referente a ${payment.month}/${payment.year}`,
        memberId: payment.memberId,
        memberName: payment.memberName
      };

      if (financials.some(f => f.id === recordId)) {
        updatedFinancials = updatedFinancials.map(f => f.id === recordId ? newRecord : f);
      } else {
        updatedFinancials = [newRecord, ...updatedFinancials];
      }

      const paymentId = payment.id || `pay-${Date.now()}`;
      const newPayment: MemberPayment = {
        ...payment,
        id: paymentId,
        linkedRecordId: recordId
      };

      const existingIndex = memberPayments.findIndex(p => p.id === paymentId || (p.memberId === payment.memberId && p.year === payment.year && p.month === payment.month));
      if (existingIndex > -1) {
        updatedPayments[existingIndex] = newPayment;
      } else {
        updatedPayments = [...updatedPayments, newPayment];
      }
    } else if (payment.status === 'Isento') {
      if (payment.linkedRecordId) {
        updatedFinancials = updatedFinancials.filter(f => f.id !== payment.linkedRecordId);
      }

      const paymentId = payment.id || `pay-${Date.now()}`;
      const newPayment: MemberPayment = {
        ...payment,
        id: paymentId,
        linkedRecordId: undefined,
        amount: 0
      };

      const existingIndex = memberPayments.findIndex(p => p.id === paymentId || (p.memberId === payment.memberId && p.year === payment.year && p.month === payment.month));
      if (existingIndex > -1) {
        updatedPayments[existingIndex] = newPayment;
      } else {
        updatedPayments = [...updatedPayments, newPayment];
      }
    } else if (payment.status === 'Pendente') {
      if (payment.linkedRecordId) {
        updatedFinancials = updatedFinancials.filter(f => f.id !== payment.linkedRecordId);
      }
      
      updatedPayments = updatedPayments.filter(p => 
        !(p.memberId === payment.memberId && p.year === payment.year && p.month === payment.month)
      );
    }

    setFinancials(updatedFinancials);
    setMemberPayments(updatedPayments);
  };

  // Documents CRUD
  const handleAddDocument = (item: DocumentItem) => setDocuments([item, ...documents]);
  const handleDeleteDocument = (id: string) => {
    setDocuments(documents.filter(d => d.id !== id));
  };

  // Library CRUD
  const handleAddLibraryItem = (item: LibraryItem) => setLibrary([item, ...library]);
  const handleUpdateLibraryItem = (item: LibraryItem) => {
    setLibrary(library.map(l => l.id === item.id ? item : l));
  };
  const handleDeleteLibraryItem = (id: string) => {
    setLibrary(library.filter(l => l.id !== id));
  };

  // Users CRUD
  const handleAddUser = (item: UserProfile) => setUsers([item, ...users]);
  const handleUpdateUser = (item: UserProfile) => {
    setUsers(users.map(u => u.id === item.id ? item : u));
    if (currentUser && currentUser.id === item.id) {
      setCurrentUser(item);
    }
  };
  const handleDeleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  // Configurations
  const handleSaveConfigs = async (newConfigs: HouseConfig) => {
    setConfigs(newConfigs);
    try {
      const docRef = doc(db, 'configs', 'current');
      await setDoc(docRef, newConfigs);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'configs/current');
    }
  };

  // Authentication Handlers
  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setViewMode('admin');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setViewMode('visitor');
  };

  const handleNavigateToAdmin = () => {
    if (currentUser) {
      setViewMode('admin');
    } else {
      setViewMode('login');
    }
  };

  return (
    <>
      {viewMode === 'visitor' && (
        <PublicSite 
          configs={configs}
          giras={giras}
          notices={notices}
          gallery={gallery}
          library={library}
          onNavigateToAdmin={handleNavigateToAdmin}
        />
      )}

      {viewMode === 'login' && (
        <Login 
          users={users}
          onLoginSuccess={handleLoginSuccess}
          onBackToSite={() => setViewMode('visitor')}
          onRegisterMember={handleRegisterMember}
        />
      )}

      {viewMode === 'admin' && currentUser && (
        <AdminPanel 
          currentUser={currentUser}
          configs={configs}
          members={members}
          giras={giras}
          notices={notices}
          gallery={gallery}
          financials={financials}
          memberPayments={memberPayments}
          documents={documents}
          library={library}
          users={users}
          notifications={notifications}

          onAddMember={handleAddMember}
          onUpdateMember={handleUpdateMember}
          onDeleteMember={handleDeleteMember}

          onAddGira={handleAddGira}
          onUpdateGira={handleUpdateGira}
          onDeleteGira={handleDeleteGira}

          onAddNotice={handleAddNotice}
          onUpdateNotice={handleUpdateNotice}
          onDeleteNotice={handleDeleteNotice}

          onAddGalleryItem={handleAddGalleryItem}
          onDeleteGalleryItem={handleDeleteGalleryItem}

          onAddRecord={handleAddRecord}
          onDeleteRecord={handleDeleteRecord}
          onUpdatePaymentStatus={handleUpdatePaymentStatus}

          onAddDocument={handleAddDocument}
          onDeleteDocument={handleDeleteDocument}

          onAddLibraryItem={handleAddLibraryItem}
          onUpdateLibraryItem={handleUpdateLibraryItem}
          onDeleteLibraryItem={handleDeleteLibraryItem}

          onAddUser={handleAddUser}
          onUpdateUser={handleUpdateUser}
          onDeleteUser={handleDeleteUser}

          onSaveConfigs={handleSaveConfigs}
          onClearNotifications={handleClearNotifications}
          onReadNotification={handleReadNotification}

          onLogout={handleLogout}
          onBackToSite={() => setViewMode('visitor')}
        />
      )}
    </>
  );
}
