/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Facebook, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { HouseConfig } from '../../types';

interface ContatoProps {
  configs: HouseConfig;
}

export default function Contato({ configs }: ContatoProps) {
  const [formSubmitted, setFormSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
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
        <span className="text-brand-medium font-semibold text-xs tracking-widest uppercase">Fale Conosco</span>
        <h3 className="font-title text-2xl sm:text-4xl text-brand-dark font-bold mt-2">
          Contato & Localização
        </h3>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mt-2">
          Venha nos fazer uma visita ou envie-nos uma mensagem direta. Nossos portões estão sempre abertos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
        
        {/* Contact Info and Socials */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <h4 className="font-title font-bold text-lg text-brand-dark mb-1">Canais de Atendimento</h4>
              <p className="text-xs text-gray-400">Entre em contato para dúvidas sobre giras ou desenvolvimento</p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-brand-light text-brand-medium flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h5 className="font-bold text-brand-dark">Endereço do Terreiro</h5>
                  <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                    {configs.addressStreet}, nº {configs.addressNumber} - {configs.addressNeighborhood} <br />
                    {configs.addressCity} - {configs.addressState} | CEP {configs.addressCep}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-brand-light text-brand-medium flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h5 className="font-bold text-brand-dark">Telefone para Contato</h5>
                  <p className="text-gray-600 text-xs mt-1">{configs.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 mt-8">
            <h5 className="font-bold text-brand-dark text-xs uppercase tracking-wider mb-3">Siga nossas Redes Sociais</h5>
            
            <div className="flex items-center gap-2.5">
              <a 
                href={`https://instagram.com/${configs.socialInstagram}`}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-gray-50 border border-gray-100 text-gray-600 hover:text-brand-medium hover:bg-brand-light hover:border-brand-medium/50 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href={`https://facebook.com/${configs.socialFacebook}`}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-gray-50 border border-gray-100 text-gray-600 hover:text-brand-medium hover:bg-brand-light hover:border-brand-medium/50 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Message form or quick contact box */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
          {formSubmitted ? (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h4 className="font-title font-bold text-xl text-brand-dark mb-2">Mensagem Recebida!</h4>
              <p className="text-gray-500 text-xs max-w-sm">
                Agradecemos pelo contato. Sua mensagem foi direcionada para a administração da nossa tenda. Retornaremos assim que possível.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h4 className="font-title font-bold text-lg text-brand-dark mb-1">Envie uma Mensagem</h4>
                <p className="text-xs text-gray-400">Preencha o formulário e responderemos em breve</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Nome Completo</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Seu nome"
                    className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium/25 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">E-mail ou Telefone</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Contato para retorno"
                    className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium/25 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Assunto</label>
                <select 
                  className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium/25 transition-all bg-white"
                >
                  <option>Dúvidas Gerais</option>
                  <option>Informações sobre Giras</option>
                  <option>Desenvolvimento Mediúnico</option>
                  <option>Campanhas de Caridade</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Mensagem</label>
                <textarea 
                  required 
                  rows={4}
                  placeholder="Escreva sua dúvida ou mensagem fraterna aqui..."
                  className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium/25 transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-dark hover:bg-brand-medium text-white font-bold text-xs uppercase tracking-wider py-3 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send size={14} /> Enviar Mensagem Fraterna
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Google Maps Embed Container */}
      <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-96 relative">
        <iframe 
          src={configs.googleMapsUrl} 
          className="w-full h-full border-0 rounded-xl" 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps do Centro Espírita Ogum Naruê"
        ></iframe>
      </div>
    </motion.div>
  );
}
