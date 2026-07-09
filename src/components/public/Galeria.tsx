/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, ZoomIn } from 'lucide-react';
import { GalleryItem } from '../../types';

interface GaleriaProps {
  gallery: GalleryItem[];
}

export default function Galeria({ gallery }: GaleriaProps) {
  const [selectedAlbum, setSelectedAlbum] = useState<string>('Todos');
  const [viewingImage, setViewingImage] = useState<string | null>(null);

  // Gallery albums
  const albums = ['Todos', ...Array.from(new Set(gallery.map(item => item.album)))];
  const filteredGallery = selectedAlbum === 'Todos' 
    ? gallery 
    : gallery.filter(item => item.album === selectedAlbum);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center mb-12">
        <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Registros</span>
        <h3 className="font-title text-2xl sm:text-4xl text-brand-dark font-bold mt-2">
          Nossa Galeria de Memórias
        </h3>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mt-2">
          Momentos especiais, festividades e registros sagrados de nossa caminhada.
        </p>
      </div>

      {/* Album Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {albums.map((album) => (
          <button
            key={album}
            onClick={() => setSelectedAlbum(album)}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              selectedAlbum === album 
                ? 'bg-brand-medium text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            {album}
          </button>
        ))}
      </div>

      {filteredGallery.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl text-center border border-gray-150 text-gray-400 shadow-sm max-w-md mx-auto">
          <Camera className="mx-auto mb-4 text-gray-300" size={40} />
          <p className="text-sm font-medium">Nenhuma imagem cadastrada nesta categoria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div 
              key={item.id}
              onClick={() => setViewingImage(item.imageUrl)}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={item.imageUrl} 
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-brand-dark/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/90 text-brand-dark font-bold px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase flex items-center gap-1">
                    <ZoomIn size={14} /> Ampliar
                  </span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[10px] text-brand-medium font-bold uppercase tracking-wider block mb-1">
                  {item.album}
                </span>
                <p className="text-gray-700 text-xs font-medium line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals for Enlarged Images */}
      <AnimatePresence>
        {viewingImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewingImage(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-pointer"
          >
            <button 
              onClick={() => setViewingImage(null)}
              className="absolute top-6 right-6 text-white hover:text-brand-medium p-2 cursor-pointer bg-white/10 rounded-full"
            >
              <X size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={viewingImage} 
              alt="Ampliada" 
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
