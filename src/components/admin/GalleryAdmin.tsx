/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Search, Image as ImageIcon, Trash2, X, Globe, Calendar } from 'lucide-react';
import { GalleryItem } from '../../types';

interface GalleryAdminProps {
  gallery: GalleryItem[];
  onAddGalleryItem: (item: GalleryItem) => void;
  onDeleteGalleryItem: (id: string) => void;
}

const emptyGalleryItem = (): Omit<GalleryItem, 'id'> => ({
  album: 'Geral',
  caption: '',
  imageUrl: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=600&h=400',
  uploadDate: new Date().toISOString().split('T')[0]
});

export default function GalleryAdmin({
  gallery,
  onAddGalleryItem,
  onDeleteGalleryItem
}: GalleryAdminProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState<Omit<GalleryItem, 'id'>>(emptyGalleryItem());
  const [newAlbumName, setNewAlbumName] = useState('');

  // Extract unique albums
  const existingAlbums = Array.from(new Set(gallery.map(item => item.album)));

  const filteredGallery = gallery.filter(item => 
    item.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.album.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setFormData(emptyGalleryItem());
    setNewAlbumName('');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageUrl) return;

    const albumToSave = formData.album === 'NEW_ALBUM' ? (newAlbumName || 'Novo Álbum') : formData.album;

    onAddGalleryItem({
      ...formData,
      album: albumToSave,
      id: `gal-${Date.now()}`
    });
    setModalOpen(false);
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
          <h2 className="font-title text-2xl font-bold text-brand-dark">Galeria de Memórias</h2>
          <p className="text-xs text-gray-500 mt-1">Organize álbuns fotográficos das celebrações, festividades e mutirões sociais no site oficial.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <Plus size={16} /> Adicionar Foto
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Pesquisar fotos por legenda ou álbum..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors"
          />
        </div>
      </div>

      {/* Grid of items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredGallery.length === 0 ? (
          <div className="sm:col-span-2 lg:col-span-4 bg-white p-12 text-center text-gray-400 rounded-2xl border border-gray-100 shadow-sm">
            <ImageIcon size={40} className="mx-auto text-gray-300 mb-2" />
            <p className="text-xs">Nenhum registro de imagem encontrado.</p>
          </div>
        ) : (
          filteredGallery.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="h-44 relative bg-gray-50 overflow-hidden shrink-0">
                <img 
                  src={item.imageUrl} 
                  alt={item.caption} 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 bg-brand-dark/80 text-white font-bold text-[9px] px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {item.album}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <p className="text-gray-700 text-xs font-semibold leading-relaxed line-clamp-2 mb-4">
                  {item.caption || 'Sem legenda cadastrada.'}
                </p>

                <div className="pt-3 border-t border-gray-50 flex items-center justify-between text-[10px] text-gray-400">
                  <span className="flex items-center gap-1 font-mono">
                    <Calendar size={11} /> {formatDate(item.uploadDate)}
                  </span>
                  <button
                    onClick={() => {
                      if (window.confirm('Excluir esta foto da galeria pública do site?')) {
                        onDeleteGalleryItem(item.id);
                      }
                    }}
                    className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-md text-gray-400 border border-transparent hover:border-gray-100 transition-colors"
                    title="Excluir"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-lg text-brand-dark">
                Adicionar Registro Fotográfico
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Álbum Fotográfico *
                </label>
                <select
                  value={formData.album}
                  onChange={(e) => setFormData({ ...formData, album: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors mb-2"
                >
                  {existingAlbums.map(album => (
                    <option key={album} value={album}>{album}</option>
                  ))}
                  <option value="NEW_ALBUM">+ Criar Novo Álbum...</option>
                </select>

                {formData.album === 'NEW_ALBUM' && (
                  <input
                    type="text"
                    required
                    placeholder="Nome do Novo Álbum"
                    value={newAlbumName}
                    onChange={(e) => setNewAlbumName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Link / URL da Imagem *
                </label>
                <input
                  type="text"
                  required
                  placeholder="https://images.unsplash.com/photo-..."
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                />
                <p className="text-[10px] text-gray-400 mt-1">
                  Insira um link de imagem pública (ex: Unsplash, Imgur) para carregar instantaneamente.
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Legenda Descritiva *
                </label>
                <textarea
                  required
                  placeholder="Escreva uma legenda sucinta relatando o momento registrado nesta imagem..."
                  value={formData.caption}
                  onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                ></textarea>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Data de Registro/Upload
                </label>
                <input
                  type="date"
                  value={formData.uploadDate}
                  onChange={(e) => setFormData({ ...formData, uploadDate: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                />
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
                  Adicionar Foto
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
