/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Search, Megaphone, Edit2, Trash2, Globe, EyeOff, X, FileText, Calendar } from 'lucide-react';
import { Notice } from '../../types';

interface NoticesAdminProps {
  notices: Notice[];
  onAddNotice: (notice: Notice) => void;
  onUpdateNotice: (notice: Notice) => void;
  onDeleteNotice: (id: string) => void;
  canEdit?: boolean;
}

const emptyNotice = (): Omit<Notice, 'id'> => ({
  title: '',
  content: '',
  date: new Date().toISOString().split('T')[0],
  category: 'Geral',
  published: true,
  scope: 'public'
});

export default function NoticesAdmin({
  notices,
  onAddNotice,
  onUpdateNotice,
  onDeleteNotice,
  canEdit = false
}: NoticesAdminProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  const [formData, setFormData] = useState<Omit<Notice, 'id'>>(emptyNotice());

  const filteredNotices = notices.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingNotice(null);
    setFormData(emptyNotice());
    setModalOpen(true);
  };

  const handleOpenEdit = (notice: Notice) => {
    setEditingNotice(notice);
    setFormData({
      title: notice.title,
      content: notice.content,
      date: notice.date,
      category: notice.category,
      published: notice.published,
      scope: notice.scope || 'public'
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    if (editingNotice) {
      onUpdateNotice({
        ...formData,
        id: editingNotice.id
      });
    } else {
      onAddNotice({
        ...formData,
        id: `n-${Date.now()}`
      });
    }
    setModalOpen(false);
  };

  const handleTogglePublish = (notice: Notice) => {
    if (!notice.published) {
      // De rascunho vai para público
      onUpdateNotice({
        ...notice,
        published: true,
        scope: 'public'
      });
    } else if (notice.scope !== 'internal') {
      // De público vai para interno
      onUpdateNotice({
        ...notice,
        published: true,
        scope: 'internal'
      });
    } else {
      // De interno vai para rascunho
      onUpdateNotice({
        ...notice,
        published: false
      });
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Quadro de Avisos e Notícias</h2>
          <p className="text-xs text-gray-500 mt-1">Gerenciamento de comunicados, campanhas de caridade e circulares internas.</p>
        </div>
        {canEdit && (
          <button
            onClick={handleOpenAdd}
            className="bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <Plus size={16} /> Novo Comunicado
          </button>
        )}
      </div>

      {/* Filter search bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Pesquisar aviso por título ou conteúdo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors"
          />
        </div>
      </div>

      {/* Notices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotices.length === 0 ? (
          <div className="md:col-span-2 lg:col-span-3 bg-white p-12 text-center text-gray-400 rounded-2xl border border-gray-100 shadow-sm">
            <Megaphone size={40} className="mx-auto text-gray-300 mb-2" />
            <p className="text-xs">Nenhum aviso encontrado na base de dados.</p>
          </div>
        ) : (
          filteredNotices.map((notice) => (
            <div 
              key={notice.id} 
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-medium/20 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-center text-xs text-gray-400 mb-3">
                  <span className="bg-brand-medium/10 text-brand-medium font-bold px-2.5 py-1 rounded-full uppercase tracking-wider text-[9px]">
                    {notice.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {formatDate(notice.date)}
                  </span>
                </div>
                
                <h4 className="font-title font-bold text-base text-brand-dark mb-2.5 leading-snug line-clamp-2">
                  {notice.title}
                </h4>
                
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 whitespace-pre-line line-clamp-4">
                  {notice.content}
                </p>
              </div>

              {/* Status and Actions footer */}
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                {canEdit ? (
                  <button
                    onClick={() => handleTogglePublish(notice)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                      !notice.published 
                        ? 'bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100' 
                        : notice.scope === 'internal'
                        ? 'bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100'
                    }`}
                    title="Clique para alternar o status (Público -> Interno -> Rascunho)"
                  >
                    {!notice.published ? (
                      <>
                        <EyeOff size={10} /> Rascunho
                      </>
                    ) : notice.scope === 'internal' ? (
                      <>
                        <FileText size={10} /> Interno
                      </>
                    ) : (
                      <>
                        <Globe size={10} /> Público
                      </>
                    )}
                  </button>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      !notice.published 
                        ? 'bg-amber-50 text-amber-700 border border-amber-100' 
                        : notice.scope === 'internal'
                        ? 'bg-blue-50 text-blue-700 border border-blue-100'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    }`}
                  >
                    {!notice.published ? (
                      <>
                        <EyeOff size={10} /> Rascunho
                      </>
                    ) : notice.scope === 'internal' ? (
                      <>
                        <FileText size={10} /> Interno
                      </>
                    ) : (
                      <>
                        <Globe size={10} /> Público
                      </>
                    )}
                  </span>
                )}

                {canEdit && (
                  <div className="flex items-center gap-1.5 opacity-85 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleOpenEdit(notice)}
                      className="p-1.5 hover:bg-gray-50 hover:text-brand-medium rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-colors"
                      title="Editar"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Remover permanentemente este aviso?`)) {
                          onDeleteNotice(notice.id);
                        }
                      }}
                      className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-lg text-brand-dark">
                {editingNotice ? 'Editar Comunicado' : 'Escrever Novo Comunicado'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Data do Aviso *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Categoria do Comunicado *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  >
                    <option value="Geral">Geral (Avisos Gerais)</option>
                    <option value="Trabalhos">Trabalhos (Informativos Giras/Corrente)</option>
                    <option value="Eventos">Eventos (Festa, Mutirões, Campanhas)</option>
                    <option value="Avisos Internos">Avisos Internos (Reuniões de Corrente)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Título do Comunicado *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Arrecadação de Mantimentos para Cestas Básicas"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Conteúdo / Mensagem Completa *
                </label>
                <textarea
                  required
                  placeholder="Escreva aqui as diretrizes detalhadas do comunicado. Ofereça informações claras de datas, responsáveis e locais se necessário..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={6}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                ></textarea>
              </div>

              <div className="border-t border-gray-100 pt-4 mt-2">
                <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Configurações de Publicação
                </span>
                
                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                      className="h-4 w-4 text-brand-medium border-gray-300 rounded focus:ring-brand-medium"
                    />
                    <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Publicar Comunicado
                    </span>
                  </label>

                  {formData.published && (
                    <div className="pl-6.5 animate-fade-in flex flex-col gap-2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Alcance de Publicação
                      </label>
                      <div className="flex flex-col sm:flex-row gap-4 mt-0.5">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          <input
                            type="radio"
                            name="notice-scope"
                            value="public"
                            checked={formData.scope !== 'internal'}
                            onChange={() => setFormData({ ...formData, scope: 'public' })}
                            className="h-4 w-4 text-brand-medium border-gray-300 focus:ring-brand-medium"
                          />
                          <span>Público (Site)</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          <input
                            type="radio"
                            name="notice-scope"
                            value="internal"
                            checked={formData.scope === 'internal'}
                            onChange={() => setFormData({ ...formData, scope: 'internal' })}
                            className="h-4 w-4 text-brand-medium border-gray-300 focus:ring-brand-medium"
                          />
                          <span>Interno (Painel)</span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 flex justify-end gap-3 mt-4">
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
                  {editingNotice ? 'Salvar Aviso' : 'Criar Aviso'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
