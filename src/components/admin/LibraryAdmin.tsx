/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Search, BookOpen, Edit2, Trash2, X, FileText, Music, Heart } from 'lucide-react';
import { LibraryItem } from '../../types';

interface LibraryAdminProps {
  library: LibraryItem[];
  onAddLibraryItem: (item: LibraryItem) => void;
  onUpdateLibraryItem: (item: LibraryItem) => void;
  onDeleteLibraryItem: (id: string) => void;
}

const emptyItem = (): Omit<LibraryItem, 'id'> => ({
  title: '',
  type: 'Ponto Cantado',
  author: '',
  content: '',
  category: 'Ogum'
});

export default function LibraryAdmin({
  library,
  onAddLibraryItem,
  onUpdateLibraryItem,
  onDeleteLibraryItem
}: LibraryAdminProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'Todos' | 'Ponto Cantado' | 'Oração' | 'Estudo' | 'Apostila'>('Todos');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<LibraryItem | null>(null);
  const [formData, setFormData] = useState<Omit<LibraryItem, 'id'>>(emptyItem());

  // Handle support of both props or local names safely
  const deleteHandler = onDeleteLibraryItem;

  const filteredLibrary = library.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'Todos' ? true : item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData(emptyItem());
    setModalOpen(true);
  };

  const handleOpenEdit = (item: LibraryItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      type: item.type,
      author: item.author || '',
      content: item.content,
      category: item.category
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    if (editingItem) {
      onUpdateLibraryItem({
        ...formData,
        id: editingItem.id
      });
    } else {
      onAddLibraryItem({
        ...formData,
        id: `l-${Date.now()}`
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Biblioteca & Curimba</h2>
          <p className="text-xs text-gray-500 mt-1">Acervo de pontos cantados oficiais, preces de mesa espiritual, estudos teológicos e apostilas de formação.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <Plus size={16} /> Adicionar Acervo
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Pesquisar por título, letra, categoria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 w-full md:w-auto justify-end">
          {(['Todos', 'Ponto Cantado', 'Oração', 'Estudo', 'Apostila'] as const).map(type => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                typeFilter === type
                  ? 'bg-brand-dark text-white shadow-sm'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {type === 'Todos' ? 'Todos os Tipos' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Table / List representation */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                <th className="p-4 sm:p-5">Título</th>
                <th className="p-4 sm:p-5">Tipo</th>
                <th className="p-4 sm:p-5">Linha / Categoria</th>
                <th className="p-4 sm:p-5">Autor / Origem</th>
                <th className="p-4 sm:p-5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
              {filteredLibrary.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-400 italic">
                    Nenhum item doutrinário cadastrado.
                  </td>
                </tr>
              ) : (
                filteredLibrary.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 sm:p-5">
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                          item.type === 'Ponto Cantado' ? 'bg-amber-50 text-amber-600' :
                          item.type === 'Oração' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                          {item.type === 'Ponto Cantado' ? <Music size={14} /> :
                           item.type === 'Oração' ? <Heart size={14} /> : <BookOpen size={14} />}
                        </div>
                        <div>
                          <p className="font-bold text-brand-dark leading-snug">{item.title}</p>
                          <p className="text-[10px] text-gray-400 line-clamp-1 mt-0.5 max-w-sm">{item.content}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5">
                      <span className="font-semibold text-gray-500">
                        {item.type}
                      </span>
                    </td>
                    <td className="p-4 sm:p-5 font-bold text-brand-medium uppercase tracking-wider text-[10px]">
                      {item.category}
                    </td>
                    <td className="p-4 sm:p-5 text-gray-500 italic">
                      {item.author || 'Domínio Público / Tradicional'}
                    </td>
                    <td className="p-4 sm:p-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(item)}
                          className="p-1.5 hover:bg-gray-50 hover:text-brand-medium rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-colors"
                          title="Editar"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Excluir ${item.title} do acervo espiritual?`)) {
                              if (deleteHandler) deleteHandler(item.id);
                            }
                          }}
                          className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-400 border border-transparent hover:border-gray-100 transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-lg text-brand-dark">
                {editingItem ? 'Editar Item do Acervo' : 'Adicionar Item ao Acervo'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Tipo do Acervo *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  >
                    <option value="Ponto Cantado">Ponto Cantado (Curimba)</option>
                    <option value="Oração">Oração / Prece</option>
                    <option value="Estudo">Estudo / Artigo Teológico</option>
                    <option value="Apostila">Apostila Formativa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Linha / Orixá / Categoria *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ogum, Caboclo, Oxalá, Doutrina"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Título / Nome do Item *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Hino da Umbanda, Prece de Cáritas..."
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Autor / Origem
                  </label>
                  <input
                    type="text"
                    placeholder="Deixe em branco para Domínio Público"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Letra, Prece ou Conteúdo Completo *
                </label>
                <textarea
                  required
                  placeholder="Insira a letra do ponto dividida por linhas, ou o texto integral da prece/artigo..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={8}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:border-brand-medium transition-colors"
                ></textarea>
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
                  {editingItem ? 'Salvar Item' : 'Criar Item'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
