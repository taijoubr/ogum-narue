/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Megaphone, Calendar } from 'lucide-react';
import { Notice } from '../../types';

interface AvisosProps {
  publishedNotices: Notice[];
}

export default function Avisos({ publishedNotices }: AvisosProps) {
  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center mb-12">
        <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Quadro de Notícias</span>
        <h3 className="font-title text-2xl sm:text-4xl text-brand-dark font-bold mt-2">
          Comunicados e Avisos Oficiais
        </h3>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mt-2">
          Mantenha-se informado sobre nossas campanhas, reuniões internas e eventos comemorativos.
        </p>
      </div>

      {publishedNotices.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl text-center border border-gray-150 text-gray-400 shadow-sm max-w-lg mx-auto">
          <Megaphone className="mx-auto mb-4 text-gray-300" size={40} />
          <p className="text-sm font-medium">Nenhum aviso ou comunicado publicado recentemente.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedNotices.map((notice) => (
            <div 
              key={notice.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow flex flex-col justify-between border-t-2 border-brand-medium/35"
            >
              <div>
                <div className="flex justify-between items-center text-xs text-gray-400 mb-4">
                  <span className="bg-brand-medium/10 text-brand-medium font-bold px-2.5 py-1 rounded-full uppercase tracking-wider text-[10px]">
                    {notice.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {formatDate(notice.date)}
                  </span>
                </div>
                <h4 className="font-title font-bold text-lg text-brand-dark mb-3 leading-snug">
                  {notice.title}
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 whitespace-pre-line text-justify">
                  {notice.content}
                </p>
              </div>
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                <span>Centro Espírita Ogum Naruê</span>
                <span className="text-brand-medium">Comunidade</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
