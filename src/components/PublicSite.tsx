/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { 
  Menu,
  X,
  MessageCircle,
  MapPin,
  Phone,
  Instagram,
  Facebook
} from 'lucide-react';
import { Gira, Notice, GalleryItem, LibraryItem, HouseConfig } from '../types';

// Import modular pages
import Home from './public/Home';
import NossaCasa from './public/NossaCasa';
import Agenda from './public/Agenda';
import Avisos from './public/Avisos';
import Galeria from './public/Galeria';
import Biblioteca from './public/Biblioteca';
import Contato from './public/Contato';

interface PublicSiteProps {
  configs: HouseConfig;
  giras: Gira[];
  notices: Notice[];
  gallery: GalleryItem[];
  library: LibraryItem[];
  onNavigateToAdmin: () => void;
}

export default function PublicSite({
  configs,
  giras,
  notices,
  gallery,
  library,
  onNavigateToAdmin
}: PublicSiteProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState<string>('inicio');

  // Filter published content
  const publishedGiras = giras
    .filter(g => g.published && g.scope !== 'internal')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const publishedNotices = notices
    .filter(n => n.published && n.scope !== 'internal')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'casa', label: 'Nossa Casa' },
    { id: 'agenda', label: 'Agenda de Giras' },
    { id: 'avisos', label: 'Quadro de Avisos' },
    { id: 'galeria', label: 'Galeria' },
    { id: 'biblioteca', label: 'Biblioteca' },
    { id: 'contato', label: 'Contato' },
    { id: 'admin', label: 'Administrativo', action: onNavigateToAdmin }
  ];

  const handleNavigatePage = (pageId: string) => {
    const matchedItem = navItems.find(item => item.id === pageId);
    if (matchedItem && matchedItem.action) {
      matchedItem.action();
      setMobileMenuOpen(false);
      return;
    }
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="site-root" className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col selection:bg-brand-medium selection:text-white">
      
      {/* Floating Quick Action Bar */}
      <div className="bg-brand-dark text-white py-2 px-4 sticky top-0 z-50 flex justify-between items-center text-xs shadow-md border-b border-brand-medium/20">
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Centro Ativo & Aberto
          </span>
          <span className="text-gray-300">Giras de Caridade Espiritual</span>
        </div>
      </div>

      {/* Main Header & Navbar */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-[33px] z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          
          {/* Logo container */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavigatePage('inicio')}>
            <div className="h-12 w-12 bg-brand-dark rounded-full flex items-center justify-center text-white overflow-hidden border border-brand-medium">
              {configs.logoUrl ? (
                <img src={configs.logoUrl} alt="Logo" className="h-full w-full object-cover" />
              ) : (
                <span className="font-title font-bold text-lg text-brand-medium">ON</span>
              )}
            </div>
            <div>
              <h1 className="font-title text-brand-dark font-bold text-base leading-tight tracking-wider uppercase sm:text-lg">
                Ogum Naruê
              </h1>
              <p className="text-[10px] sm:text-xs text-brand-medium font-medium tracking-widest uppercase">
                Centro Espírita de Umbanda
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleNavigatePage(item.id)} 
                className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  activePage === item.id 
                    ? 'bg-brand-dark text-brand-medium border border-brand-medium/20 shadow-sm' 
                    : 'text-gray-600 hover:text-brand-medium hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Btn */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 text-gray-600 hover:text-brand-medium focus:outline-none"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 flex flex-col gap-1.5 text-sm font-bold shadow-inner">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleNavigatePage(item.id)} 
                className={`text-left py-2.5 px-3 rounded-lg transition-colors ${
                  activePage === item.id 
                    ? 'bg-brand-light text-brand-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Pages Router with Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activePage === 'inicio' && (
            <Home 
              configs={configs}
              publishedGiras={publishedGiras}
              publishedNotices={publishedNotices}
              onNavigate={handleNavigatePage}
            />
          )}

          {activePage === 'casa' && (
            <NossaCasa 
              configs={configs}
            />
          )}

          {activePage === 'agenda' && (
            <Agenda 
              configs={configs}
              publishedGiras={publishedGiras}
            />
          )}

          {activePage === 'avisos' && (
            <Avisos 
              publishedNotices={publishedNotices}
            />
          )}

          {activePage === 'galeria' && (
            <Galeria 
              gallery={gallery}
            />
          )}

          {activePage === 'biblioteca' && (
            <Biblioteca 
              library={library}
            />
          )}

          {activePage === 'contato' && (
            <Contato 
              configs={configs}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Consistent Footer */}
      <footer className="bg-brand-dark text-white py-12 sm:py-16 relative overflow-hidden border-t border-brand-medium/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12 pb-10 border-b border-white/10">
            
            {/* Column 1: Info */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div>
                <h3 className="font-title text-2xl font-bold tracking-wider text-brand-medium">OGUM NARUÊ</h3>
                <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">Centro Espírita de Umbanda</p>
              </div>

              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed text-justify">
                Nossos portões estão abertos para lhe estender as mãos. Sinta-se convidado a assistir a uma de nossas giras e receber passes benfazejos de nossos amados guias espirituais.
              </p>

              <div className="flex items-center gap-3 mt-2">
                <a 
                  href={`https://instagram.com/${configs.socialInstagram}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-9 w-9 rounded-xl bg-white/5 border border-white/10 text-white hover:text-brand-medium hover:bg-white/10 hover:border-brand-medium/50 flex items-center justify-center transition-all"
                  aria-label="Instagram"
                >
                  <Instagram size={17} />
                </a>
                <a 
                  href={`https://facebook.com/${configs.socialFacebook}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-9 w-9 rounded-xl bg-white/5 border border-white/10 text-white hover:text-brand-medium hover:bg-white/10 hover:border-brand-medium/50 flex items-center justify-center transition-all"
                  aria-label="Facebook"
                >
                  <Facebook size={17} />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <h4 className="font-title text-sm font-bold text-brand-medium uppercase tracking-wider">Acesso Rápido</h4>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-400">
                {navItems.map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => handleNavigatePage(item.id)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 3: Contact & Address overview */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <h4 className="font-title text-sm font-bold text-brand-medium uppercase tracking-wider">Como Encontrar</h4>
              <div className="flex flex-col gap-3 text-xs text-gray-400">
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="text-brand-medium shrink-0 mt-0.5" />
                  <span>
                    {configs.addressStreet}, nº {configs.addressNumber} <br />
                    {configs.addressNeighborhood} - CEP {configs.addressCep} <br />
                    {configs.addressCity} - {configs.addressState}
                  </span>
                </div>
                <div className="flex items-center gap-2 border-t border-white/5 pt-2">
                  <Phone size={14} className="text-brand-medium shrink-0" />
                  <span>{configs.phone}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2026 Centro Espírita Ogum Naruê. Prática incondicional da caridade gratuita e fraternal.</p>
            <div className="flex items-center gap-4">
              <span className="text-[9px] tracking-widest uppercase border border-gray-800 px-2.5 py-0.5 rounded text-brand-medium font-bold">
                Powered By NCodes Technologies
              </span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
