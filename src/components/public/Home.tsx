/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Compass, 
  MessageCircle, 
  ArrowRight, 
  MapPin, 
  Heart, 
  BookOpen,
  Volume2
} from 'lucide-react';
import { Gira, Notice, HouseConfig } from '../../types';

interface HomeProps {
  configs: HouseConfig;
  publishedGiras: Gira[];
  publishedNotices: Notice[];
  onNavigate: (pageId: string) => void;
}

export default function Home({
  configs,
  publishedGiras,
  publishedNotices,
  onNavigate
}: HomeProps) {
  // Get next upcoming gira (if any)
  const nextGira = publishedGiras.length > 0 ? publishedGiras[0] : null;

  // Get latest notice
  const latestNotice = publishedNotices.length > 0 ? publishedNotices[0] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="flex flex-col min-h-screen"
    >
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center bg-brand-dark overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={configs.bannerUrl} 
            alt="Fundo Ogum Naruê" 
            className="w-full h-full object-cover opacity-20 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/75 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-transparent to-brand-dark/95"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 py-16 text-center flex flex-col items-center">
          <div className="inline-flex items-center justify-center h-28 w-28 rounded-full bg-white/10 backdrop-blur-md p-1 border-2 border-brand-medium shadow-2xl mb-6">
            <img 
              src={configs.logoUrl} 
              alt="Logo Oficial" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <p className="text-brand-medium text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            🛡️ Patacori Ogum! Ogunhê, Meu Pai! 🛡️
          </p>
          
          <h2 className="font-title text-3xl sm:text-5xl md:text-6xl text-white font-extrabold tracking-tight mb-6 leading-tight">
            Centro Espírita <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-medium to-sky-300">
              Ogum Naruê
            </span>
          </h2>
          
          <p className="text-gray-300 text-sm sm:text-lg max-w-2xl mb-10 leading-relaxed font-light">
            Um solo sagrado dedicado à caridade, acolhimento espiritual, amor e evolução mediúnica. Seja bem-vindo à nossa tenda de luz.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button 
              onClick={() => onNavigate('casa')}
              className="bg-white hover:bg-gray-100 text-brand-dark font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer text-xs tracking-wider uppercase"
            >
              Nossa História
            </button>
            <button 
              onClick={() => onNavigate('agenda')}
              className="bg-brand-medium hover:bg-brand-medium/95 text-white font-bold px-8 py-3.5 rounded-full shadow-lg border border-brand-medium/50 transition-all duration-200 hover:scale-105 cursor-pointer text-xs tracking-wider uppercase"
            >
              Agenda de Giras
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-50 to-transparent z-10"></div>
      </section>

      {/* Dynamic Bento Highlights Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Próxima Gira (Dynamic) */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all duration-300 border-t-4 border-t-brand-medium">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-brand-light text-brand-medium text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Trabalho Espiritual
                </span>
                <Calendar className="text-brand-medium h-5 w-5" />
              </div>
              
              <h3 className="font-title font-bold text-lg text-brand-dark mb-1">
                Próxima Gira Pública
              </h3>
              <p className="text-xs text-gray-400 mb-4">Portas abertas para receber passe e auxílio</p>
              
              {nextGira ? (
                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="font-title font-bold text-brand-dark text-base">
                    {nextGira.type}
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs text-gray-600">
                    <span className="flex items-center gap-1.5 font-medium text-brand-medium">
                      <Clock size={13} /> {new Date(nextGira.date).toLocaleDateString('pt-BR')} às {nextGira.time}h
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Compass size={13} /> Dirigente: {nextGira.dirigente}
                    </span>
                  </div>
                  {nextGira.notes && (
                    <p className="text-gray-500 text-[11px] italic line-clamp-2 border-t border-gray-200/50 pt-2">
                      "{nextGira.notes}"
                    </p>
                  )}
                </div>
              ) : (
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center text-xs text-gray-500 italic py-8">
                  Nenhum trabalho cadastrado para esta semana.
                </div>
              )}
            </div>
            
            <button
              onClick={() => onNavigate('agenda')}
              className="mt-6 text-brand-medium hover:text-brand-dark text-xs font-bold uppercase tracking-wider flex items-center gap-1 group self-start cursor-pointer"
            >
              Ver Agenda Completa <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 2: Último Comunicado (Dynamic) */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all duration-300 border-t-4 border-t-brand-dark">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Mural Informativo
                </span>
                <Volume2 className="text-amber-600 h-5 w-5" />
              </div>
              
              <h3 className="font-title font-bold text-lg text-brand-dark mb-1">
                Aviso Importante
              </h3>
              <p className="text-xs text-gray-400 mb-4">Fique por dentro das novidades da nossa corrente</p>
              
              {latestNotice ? (
                <div className="space-y-3 bg-amber-50/30 p-4 rounded-xl border border-amber-100/50">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-amber-700 uppercase">{latestNotice.category}</span>
                    <span className="text-[10px] text-gray-400">{new Date(latestNotice.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <h4 className="font-bold text-sm text-brand-dark line-clamp-1">{latestNotice.title}</h4>
                  <p className="text-gray-600 text-xs line-clamp-3 leading-relaxed">
                    {latestNotice.content}
                  </p>
                </div>
              ) : (
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center text-xs text-gray-500 italic py-8">
                  Nenhum comunicado publicado recentemente.
                </div>
              )}
            </div>
            
            <button
              onClick={() => onNavigate('avisos')}
              className="mt-6 text-brand-medium hover:text-brand-dark text-xs font-bold uppercase tracking-wider flex items-center gap-1 group self-start cursor-pointer"
            >
              Ver Mural de Avisos <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 3: Funcionamento e Recomendações */}
          <div className="bg-brand-dark text-white rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all duration-300">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-white/10 text-brand-medium text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Solo Sagrado
                </span>
                <MapPin className="text-brand-medium h-5 w-5" />
              </div>
              
              <h3 className="font-title font-bold text-lg text-white mb-1">
                Visitação & Conduta
              </h3>
              <p className="text-xs text-gray-400 mb-4">Recomendações e respeito à doutrina de Umbanda</p>
              
              <div className="space-y-3.5 text-xs text-gray-300">
                <div className="flex items-start gap-2.5">
                  <Clock size={15} className="text-brand-medium shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white text-xs">Atendimento</h5>
                    <p className="text-[11px] text-gray-400 mt-0.5">{configs.workHours}</p>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-3 flex items-start gap-2.5">
                  <Heart size={15} className="text-brand-medium shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white text-xs">Vestimenta Adequada</h5>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
                      Recomenda-se trajes claros. Não é permitida a entrada de roupas escuras/pretas, decotadas, regatas ou bermudas muito curtas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => onNavigate('contato')}
              className="mt-6 text-brand-medium hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 group self-start cursor-pointer"
            >
              Como Chegar / Contato <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* Welcome Message / Purpose */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Fraternidade e Fé</span>
          <h2 className="font-title text-2xl sm:text-3xl text-brand-dark font-bold mt-2 mb-6">
            A Manifestação do Espírito para a Caridade
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
            No Centro Espírita Ogum Naruê, acreditamos na força do amor fraterno, no auxílio incondicional e na evolução contínua da alma humana. Nossos atendimentos e passes espirituais são totalmente gratuitos, pautados no respeito mútuo e nas leis divinas.
          </p>
          <div className="flex justify-center gap-8 border-t border-gray-100 pt-8">
            <div className="text-center">
              <div className="font-title font-bold text-2xl text-brand-medium">100%</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Caridade Gratuita</div>
            </div>
            <div className="h-10 w-px bg-gray-100"></div>
            <div className="text-center">
              <div className="font-title font-bold text-2xl text-brand-medium">Luz</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Sustentação Espiritual</div>
            </div>
            <div className="h-10 w-px bg-gray-100"></div>
            <div className="text-center">
              <div className="font-title font-bold text-2xl text-brand-medium">Amor</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Acolhimento Fraterno</div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
