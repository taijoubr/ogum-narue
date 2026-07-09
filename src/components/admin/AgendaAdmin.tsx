/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Search, Calendar, Edit2, Trash2, Globe, EyeOff, X, Clock, Compass, FileText } from 'lucide-react';
import { Gira } from '../../types';

interface AgendaAdminProps {
  giras: Gira[];
  onAddGira: (gira: Gira) => void;
  onUpdateGira: (gira: Gira) => void;
  onDeleteGira: (id: string) => void;
  canEdit?: boolean;
}

const emptyGira = (): Omit<Gira, 'id'> => ({
  date: new Date().toISOString().split('T')[0],
  time: '19:30',
  type: '',
  dirigente: '',
  notes: '',
  published: true,
  scope: 'public'
});

export default function AgendaAdmin({
  giras,
  onAddGira,
  onUpdateGira,
  onDeleteGira,
  canEdit = false
}: AgendaAdminProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGira, setEditingGira] = useState<Gira | null>(null);
  const [formData, setFormData] = useState<Omit<Gira, 'id'>>(emptyGira());

  const filteredGiras = giras.filter(g => 
    g.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.dirigente.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingGira(null);
    setFormData(emptyGira());
    setModalOpen(true);
  };

  const handleOpenEdit = (gira: Gira) => {
    setEditingGira(gira);
    setFormData({
      date: gira.date,
      time: gira.time,
      type: gira.type,
      dirigente: gira.dirigente,
      notes: gira.notes,
      published: gira.published,
      scope: gira.scope || 'public'
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type) return;

    if (editingGira) {
      onUpdateGira({
        ...formData,
        id: editingGira.id
      });
    } else {
      onAddGira({
        ...formData,
        id: `g-${Date.now()}`
      });
    }
    setModalOpen(false);
  };

  const handleTogglePublish = (gira: Gira) => {
    if (!gira.published) {
      // De rascunho vai para público
      onUpdateGira({
        ...gira,
        published: true,
        scope: 'public'
      });
    } else if (gira.scope !== 'internal') {
      // De público vai para interno
      onUpdateGira({
        ...gira,
        published: true,
        scope: 'internal'
      });
    } else {
      // De interno vai para rascunho
      onUpdateGira({
        ...gira,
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
          <h2 className="font-title text-2xl font-bold text-brand-dark">Agenda de Giras</h2>
          <p className="text-xs text-gray-500 mt-1">Planejamento e publicação de giras públicas e sessões internas de desenvolvimento.</p>
        </div>
        {canEdit && (
          <button
            onClick={handleOpenAdd}
            className="bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <Plus size={16} /> Nova Gira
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
            placeholder="Pesquisar por tipo de gira ou dirigente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors"
          />
        </div>
      </div>

      {/* Table & List representation */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                <th className="p-4 sm:p-5">Data & Horário</th>
                <th className="p-4 sm:p-5">Trabalho / Gira</th>
                <th className="p-4 sm:p-5">Dirigente</th>
                <th className="p-4 sm:p-5 text-center">Status</th>
                {canEdit && <th className="p-4 sm:p-5 text-right">Ações</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
              {filteredGiras.length === 0 ? (
                <tr>
                  <td colSpan={canEdit ? 5 : 4} className="p-12 text-center text-gray-400 italic">
                    Nenhuma gira encontrada.
                  </td>
                </tr>
              ) : (
                filteredGiras.map((gira) => (
                  <tr key={gira.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 sm:p-5 font-semibold">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-brand-medium" />
                        <div>
                          <p className="text-gray-900">{formatDate(gira.date)}</p>
                          <p className="text-[10px] text-gray-400 font-medium mt-0.5">{gira.time}h</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5">
                      <div>
                        <p className="font-bold text-brand-dark">{gira.type}</p>
                        {gira.notes && (
                          <p className="text-[11px] text-gray-400 font-normal line-clamp-1 mt-0.5" title={gira.notes}>
                            {gira.notes}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 font-medium text-gray-600">
                      {gira.dirigente}
                    </td>
                    <td className="p-4 sm:p-5 text-center">
                      {canEdit ? (
                        <button
                          onClick={() => handleTogglePublish(gira)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                            !gira.published 
                              ? 'bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100' 
                              : gira.scope === 'internal'
                              ? 'bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100'
                          }`}
                          title="Clique para alternar o status (Público -> Interno -> Rascunho)"
                        >
                          {!gira.published ? (
                            <>
                              <EyeOff size={10} /> Rascunho
                            </>
                          ) : gira.scope === 'internal' ? (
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
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            !gira.published 
                              ? 'bg-amber-50 text-amber-700 border border-amber-100' 
                              : gira.scope === 'internal'
                              ? 'bg-blue-50 text-blue-700 border border-blue-100'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          }`}
                        >
                          {!gira.published ? (
                            <>
                              <EyeOff size={10} /> Rascunho
                            </>
                          ) : gira.scope === 'internal' ? (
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
                    </td>
                    {canEdit && (
                      <td className="p-4 sm:p-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(gira)}
                            className="p-1.5 hover:bg-gray-50 hover:text-brand-medium rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-colors"
                            title="Editar"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Excluir este trabalho da agenda permanente?`)) {
                                onDeleteGira(gira.id);
                              }
                            }}
                            className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-colors"
                            title="Excluir"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Editor */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-lg text-brand-dark">
                {editingGira ? 'Editar Agenda de Trabalho' : 'Criar Nova Gira na Agenda'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Data do Trabalho *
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
                    Horário de Início *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                      <Clock size={14} />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="19:30"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-9 pr-3.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Tipo de Gira / Nome do Trabalho *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Gira de Pretos Velhos, Homenagem a Ogum..."
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Dirigente Espiritual da Gira *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <Compass size={14} />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Pai José de Alencar, Mãe Helena..."
                    value={formData.dirigente}
                    onChange={(e) => setFormData({ ...formData, dirigente: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-9 pr-3.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Orientações, Observações ou Recomendações aos Consulentes
                </label>
                <textarea
                  placeholder="Ex: Passes de cura e desobsessão. Chegar com antecedência para retirada de senhas..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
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
                      Publicar Gira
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
                            name="gira-scope"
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
                            name="gira-scope"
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
                  {editingGira ? 'Salvar Gira' : 'Criar Gira'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
