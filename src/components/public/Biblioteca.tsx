/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Heart, ChevronRight, Music, ArrowLeft } from 'lucide-react';
import { LibraryItem } from '../../types';

interface BibliotecaProps {
  library: LibraryItem[];
}

export default function Biblioteca({ library }: BibliotecaProps) {
  const [activeLibraryTab, setActiveLibraryTab] = useState<'Pontos' | 'Orações' | 'Estudos'>('Pontos');
  const [viewingLibraryItem, setViewingLibraryItem] = useState<LibraryItem | null>(null);

  // Library categorization
  const publicPoints = library.filter(item => item.type === 'Ponto Cantado');
  const publicPrayers = library.filter(item => item.type === 'Oração');
  const publicStudies = library.filter(item => item.type === 'Estudo' || item.type === 'Apostila');

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center mb-12">
        <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Estudos e Oração</span>
        <h3 className="font-title text-2xl sm:text-4xl text-brand-dark font-bold mt-2">
          Biblioteca e Curimba Sagrada
        </h3>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mt-2">
          Consulte as letras de pontos cantados, preces consoladoras e artigos teológicos da nossa religião.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Navigation tabs */}
        <div className="lg:col-span-3 flex flex-col gap-2">
          <button
            onClick={() => { setActiveLibraryTab('Pontos'); setViewingLibraryItem(null); }}
            className={`text-left px-4 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2.5 cursor-pointer ${
              activeLibraryTab === 'Pontos' 
                ? 'bg-brand-dark text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
            }`}
          >
            <Music size={16} className={activeLibraryTab === 'Pontos' ? 'text-brand-medium' : 'text-gray-400'} /> 
            Pontos Cantados
          </button>
          
          <button
            onClick={() => { setActiveLibraryTab('Orações'); setViewingLibraryItem(null); }}
            className={`text-left px-4 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2.5 cursor-pointer ${
              activeLibraryTab === 'Orações' 
                ? 'bg-brand-dark text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
            }`}
          >
            <Heart size={16} className={activeLibraryTab === 'Orações' ? 'text-brand-medium' : 'text-gray-400'} /> 
            Orações & Preces
          </button>
          
          <button
            onClick={() => { setActiveLibraryTab('Estudos'); setViewingLibraryItem(null); }}
            className={`text-left px-4 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2.5 cursor-pointer ${
              activeLibraryTab === 'Estudos' 
                ? 'bg-brand-dark text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
            }`}
          >
            <BookOpen size={16} className={activeLibraryTab === 'Estudos' ? 'text-brand-medium' : 'text-gray-400'} /> 
            Apostilas e Doutrina
          </button>
        </div>

        {/* Right Side: List or Detail View */}
        <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm min-h-[450px]">
          {!viewingLibraryItem ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="font-title font-bold text-lg text-brand-dark mb-4 pb-2 border-b border-gray-100">
                {activeLibraryTab === 'Pontos' && 'Curimba Sagrada - Pontos de Força'}
                {activeLibraryTab === 'Orações' && 'Preces e Clamores da Doutrina'}
                {activeLibraryTab === 'Estudos' && 'Apostilas, Estudos e Artigos Teológicos'}
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeLibraryTab === 'Pontos' && (
                  publicPoints.length === 0 ? (
                    <p className="col-span-2 text-center text-sm text-gray-400 py-12 italic">Nenhum ponto cadastrado no momento.</p>
                  ) : (
                    publicPoints.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => setViewingLibraryItem(item)}
                        className="bg-gray-50 hover:bg-brand-light hover:border-brand-medium/50 p-4 rounded-xl border border-gray-100 transition-all cursor-pointer flex justify-between items-center group"
                      >
                        <div>
                          <h5 className="font-bold text-sm text-brand-dark group-hover:text-brand-medium transition-colors">{item.title}</h5>
                          <span className="text-[10px] text-brand-medium font-bold uppercase mt-0.5 block">{item.category}</span>
                        </div>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-brand-medium group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))
                  )
                )}

                {activeLibraryTab === 'Orações' && (
                  publicPrayers.length === 0 ? (
                    <p className="col-span-2 text-center text-sm text-gray-400 py-12 italic">Nenhuma oração cadastrada no momento.</p>
                  ) : (
                    publicPrayers.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => setViewingLibraryItem(item)}
                        className="bg-gray-50 hover:bg-brand-light hover:border-brand-medium/50 p-4 rounded-xl border border-gray-100 transition-all cursor-pointer flex justify-between items-center group"
                      >
                        <div>
                          <h5 className="font-bold text-sm text-brand-dark group-hover:text-brand-medium transition-colors">{item.title}</h5>
                          <span className="text-[10px] text-gray-400 mt-0.5 block">{item.author || 'Domínio Público'}</span>
                        </div>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-brand-medium group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))
                  )
                )}

                {activeLibraryTab === 'Estudos' && (
                  publicStudies.length === 0 ? (
                    <p className="col-span-2 text-center text-sm text-gray-400 py-12 italic">Nenhum estudo ou apostila cadastrado no momento.</p>
                  ) : (
                    publicStudies.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => setViewingLibraryItem(item)}
                        className="bg-gray-50 hover:bg-brand-light hover:border-brand-medium/50 p-4 rounded-xl border border-gray-100 transition-all cursor-pointer flex justify-between items-center group"
                      >
                        <div>
                          <h5 className="font-bold text-sm text-brand-dark group-hover:text-brand-medium transition-colors">{item.title}</h5>
                          <span className="text-[10px] text-brand-medium font-bold uppercase mt-0.5 block">{item.category}</span>
                        </div>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-brand-medium group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))
                  )
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <button 
                onClick={() => setViewingLibraryItem(null)}
                className="text-brand-medium hover:text-brand-dark font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer bg-brand-light px-3 py-1.5 rounded-lg transition-colors"
              >
                <ArrowLeft size={14} /> Voltar para a Lista
              </button>
              
              <div className="bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-100 shadow-inner">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-4 border-b border-gray-200 mb-6">
                  <div>
                    <h4 className="font-title font-bold text-xl sm:text-2xl text-brand-dark leading-snug">{viewingLibraryItem.title}</h4>
                    <p className="text-xs text-gray-400 mt-1.5 font-medium">
                      {viewingLibraryItem.author && `Por: ${viewingLibraryItem.author} | `} Categoria: {viewingLibraryItem.category}
                    </p>
                  </div>
                  <span className="bg-brand-dark text-brand-medium text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shrink-0 w-max border border-brand-medium/20">
                    {viewingLibraryItem.type}
                  </span>
                </div>

                <div className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap font-mono text-center max-w-xl mx-auto italic bg-white p-6 sm:p-8 rounded-lg border border-gray-150/50 shadow-sm">
                  {viewingLibraryItem.content}
                </div>
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </motion.div>
  );
}
