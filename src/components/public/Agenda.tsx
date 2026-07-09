/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Clock, Compass, AlertCircle, Calendar } from 'lucide-react';
import { Gira, HouseConfig } from '../../types';

interface AgendaProps {
  configs: HouseConfig;
  publishedGiras: Gira[];
}

export default function Agenda({ configs, publishedGiras }: AgendaProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: schedule rules & hours */}
        <div className="lg:col-span-4 space-y-6">
          <div>
            <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Programação</span>
            <h3 className="font-title text-2xl sm:text-4xl text-brand-dark font-bold mt-2 mb-4 leading-tight">
              Nossa Agenda de Atendimentos
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Consulte as datas de nossas giras e eventos públicos. Os portões abrem 45 minutos antes de cada sessão para acolhimento e retirada de senhas gratuitas.
            </p>
          </div>

          <div className="bg-brand-dark text-white p-6 rounded-2xl border border-brand-medium/20 shadow-lg">
            <div className="flex gap-3 mb-4">
              <Clock className="text-brand-medium shrink-0" />
              <div>
                <h5 className="font-bold text-sm tracking-wide uppercase">Horário de Funcionamento</h5>
                <p className="text-xs text-gray-300 mt-1">{configs.workHours}</p>
              </div>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed border-t border-white/10 pt-4">
              *A distribuição de senhas é inteiramente gratuita e ocorre por ordem de chegada. Os passes são individuais e administrados pelos guias espirituais incorporados.
            </p>
          </div>

          {/* Guidelines Banner */}
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex gap-3">
            <AlertCircle className="text-amber-700 shrink-0 mt-0.5" size={18} />
            <div className="text-xs text-amber-900 leading-relaxed">
              <h5 className="font-bold text-amber-800 mb-1 uppercase tracking-wide">Diretrizes de Conduta e Vestuário</h5>
              <p className="text-amber-700">
                Para manter a vibração pacífica e respeitosa do terreiro, solicitamos a colaboração de todos:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-[11px] text-amber-800">
                <li>Dê preferência a <strong>trajes claros ou brancos</strong>.</li>
                <li>Evite roupas pretas, decotadas, transparentes ou regatas.</li>
                <li>Não é permitida a entrada portando shorts/bermudas curtos.</li>
                <li>Mantenha o silêncio e o respeito em nossa área interna.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right column: Giras List */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <h4 className="font-title font-bold text-lg text-brand-dark flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
            <Calendar size={18} className="text-brand-medium" /> Próximas Sessões Confirmadas
          </h4>

          {publishedGiras.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl text-center border border-gray-150 text-gray-400 shadow-sm py-16">
              Nenhuma gira pública cadastrada ou agendada no momento.
            </div>
          ) : (
            publishedGiras.map((gira) => {
              const giraDate = new Date(gira.date);
              const isFuture = giraDate.getTime() >= new Date().setHours(0,0,0,0);
              
              return (
                <div 
                  key={gira.id}
                  className="bg-white hover:bg-gray-50/50 p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 hover:border-brand-medium/20 hover:shadow-md"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="h-14 w-14 shrink-0 rounded-xl bg-brand-dark text-white flex flex-col items-center justify-center font-bold shadow-sm border border-brand-medium/30">
                      <span className="text-[10px] uppercase text-brand-medium font-bold">
                        {new Date(gira.date).toLocaleDateString('pt-BR', { month: 'short' }).slice(0,3)}
                      </span>
                      <span className="text-lg leading-none mt-0.5">
                        {gira.date.split('-')[2]}
                      </span>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-title font-bold text-base sm:text-lg text-brand-dark leading-tight">
                          {gira.type}
                        </h4>
                        {isFuture && (
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase shrink-0">
                            Confirmada
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-500 mt-1.5 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock size={13} className="text-brand-medium" /> {gira.time}h
                        </span>
                        <span className="flex items-center gap-1">
                          <Compass size={13} className="text-brand-medium" /> Dirigente: {gira.dirigente}
                        </span>
                      </div>
                      {gira.notes && (
                        <p className="text-gray-500 text-[11px] sm:text-xs mt-2 italic max-w-xl leading-relaxed">
                          "{gira.notes}"
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </motion.div>
  );
}
