/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Heart, 
  Compass, 
  BookOpen, 
  Clock, 
  Calendar 
} from 'lucide-react';
import { HouseConfig } from '../../types';

interface NossaCasaProps {
  configs: HouseConfig;
}

export default function NossaCasa({ configs }: NossaCasaProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="py-12 bg-gray-50 flex flex-col gap-16"
    >
      {/* 1. História Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="absolute -top-4 -left-4 w-40 h-40 bg-brand-medium/10 rounded-3xl -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-brand-dark/10 rounded-3xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=800&h=600" 
              alt="Altar e Velas Sagradas" 
              className="rounded-2xl shadow-xl w-full object-cover aspect-video sm:aspect-[4/3] border-4 border-white"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Quem Somos</span>
            <h3 className="font-title text-2xl sm:text-4xl text-brand-dark font-bold mt-2 mb-6 leading-tight">
              A Força de Nossos Caminhos
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 whitespace-pre-line text-justify">
              {configs.historyText}
            </p>
            <div className="border-l-4 border-brand-medium pl-4 py-2 italic text-gray-500 text-sm sm:text-base bg-brand-light/40 rounded-r-lg pr-4">
              "A Umbanda é a manifestação do espírito para a caridade." <br />
              <span className="font-semibold block mt-1 not-italic text-xs text-brand-dark uppercase tracking-wider">
                — Caboclo das Sete Encruzilhadas
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Missão / Pilares Section */}
      <section className="bg-brand-dark text-white relative py-16 sm:py-20 w-full overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1E73D8_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Nossa Missão</span>
          <h3 className="font-title text-2xl sm:text-4xl text-white font-bold mt-2 mb-4">
            Nossos Pilares Sagrados
          </h3>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mb-16">
            Valores fundamentais que orientam nossos médiuns e trabalhos mediúnicos de caridade, amor e luz.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Pilar 1 */}
            <div className="bg-white/5 border border-white/10 hover:border-brand-medium/50 hover:bg-white/10 p-8 rounded-2xl transition-all duration-300 flex flex-col items-center group text-center">
              <div className="h-14 w-14 rounded-full bg-brand-medium/20 text-brand-medium flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart size={28} />
              </div>
              <h4 className="font-title font-bold text-lg mb-3">Caridade</h4>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Prática incondicional do bem. Oferecemos passes, conselhos e acolhimento material e espiritual gratuitamente a quem necessita.
              </p>
            </div>

            {/* Pilar 2 */}
            <div className="bg-white/5 border border-white/10 hover:border-brand-medium/50 hover:bg-white/10 p-8 rounded-2xl transition-all duration-300 flex flex-col items-center group text-center">
              <div className="h-14 w-14 rounded-full bg-brand-medium/20 text-brand-medium flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Compass size={28} />
              </div>
              <h4 className="font-title font-bold text-lg mb-3">Fé</h4>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Crença fervorosa em Deus (Olorum), Orixás e Guias protetores, iluminando nossas ações diárias e provações terrenas.
              </p>
            </div>

            {/* Pilar 3 */}
            <div className="bg-white/5 border border-white/10 hover:border-brand-medium/50 hover:bg-white/10 p-8 rounded-2xl transition-all duration-300 flex flex-col items-center group text-center">
              <div className="h-14 w-14 rounded-full bg-brand-medium/20 text-brand-medium flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BookOpen size={28} />
              </div>
              <h4 className="font-title font-bold text-lg mb-3">Respeito</h4>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Acolhimento de toda e qualquer pessoa sem distinção de raça, credo, sexualidade ou classe, valorizando a tolerância religiosa.
              </p>
            </div>

            {/* Pilar 4 */}
            <div className="bg-white/5 border border-white/10 hover:border-brand-medium/50 hover:bg-white/10 p-8 rounded-2xl transition-all duration-300 flex flex-col items-center group text-center">
              <div className="h-14 w-14 rounded-full bg-brand-medium/20 text-brand-medium flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <h4 className="font-title font-bold text-lg mb-3">Evolução Espiritual</h4>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Educação contínua da alma e desenvolvimento mediúnico ético, promovendo o autoconhecimento e a reforma íntima dos filhos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Nossos Trabalhos Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="text-center mb-12">
          <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Atividades</span>
          <h3 className="font-title text-2xl sm:text-4xl text-brand-dark font-bold mt-2">
            Nossas Atividades Espirituais
          </h3>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mt-2">
            Conheça as frentes de atuação de caridade e ensino do nosso centro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Trabalho 1 */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex gap-6 hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-brand-medium/10 text-brand-medium flex items-center justify-center shrink-0">
              <Calendar size={24} />
            </div>
            <div>
              <h4 className="font-title font-bold text-lg text-brand-dark mb-2">Giras Públicas</h4>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Trabalhos de atendimento público com guias espirituais (Caboclos, Pretos Velhos, Baianos, Exus). Passes de cura, desobsessão e passes de energia com doutrinas acolhedoras.
              </p>
            </div>
          </div>

          {/* Trabalho 2 */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex gap-6 hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-brand-medium/10 text-brand-medium flex items-center justify-center shrink-0">
              <Compass size={24} />
            </div>
            <div>
              <h4 className="font-title font-bold text-lg text-brand-dark mb-2">Desenvolvimento Mediúnico</h4>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Treinamento, doutrina e sintonização energética de médiuns. Trabalhos voltados para a sustentação, firmeza e desabrochar ético dos dons mediúnicos da corrente.
              </p>
            </div>
          </div>

          {/* Trabalho 3 */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex gap-6 hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-brand-medium/10 text-brand-medium flex items-center justify-center shrink-0">
              <Heart size={24} />
            </div>
            <div>
              <h4 className="font-title font-bold text-lg text-brand-dark mb-2">Atendimento Fraterno</h4>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Acolhimento individualizado focado na escuta carinhosa e orientação para consulentes que buscam direcionamento emocional, familiar ou espiritual antes das sessões públicas.
              </p>
            </div>
          </div>

          {/* Trabalho 4 */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex gap-6 hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-brand-medium/10 text-brand-medium flex items-center justify-center shrink-0">
              <BookOpen size={24} />
            </div>
            <div>
              <h4 className="font-title font-bold text-lg text-brand-dark mb-2">Cursos & Estudos Teológicos</h4>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Grupos de estudos contínuos sobre teologia de Umbanda, orixás, ervas de poder, história das religiões e leis espirituais. Aberto para médiuns e interessados em conhecer a doutrina.
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
