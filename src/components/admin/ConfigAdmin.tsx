/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Save, Settings, Info, Share2, MapPin, Sparkles, Image as ImageIcon } from 'lucide-react';
import { HouseConfig } from '../../types';

interface ConfigAdminProps {
  configs: HouseConfig;
  onSaveConfigs: (newConfigs: HouseConfig) => void;
}

export default function ConfigAdmin({ configs, onSaveConfigs }: ConfigAdminProps) {
  const [formData, setFormData] = useState<HouseConfig>({ ...configs });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfigs(formData);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Configurações Gerais</h2>
          <p className="text-xs text-gray-500 mt-1">Configure o cabeçalho, canais de atendimento, mídias sociais, fotos de capa e o histórico oficial da casa.</p>
        </div>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl text-xs flex items-center gap-2">
          <Sparkles className="text-emerald-600 animate-pulse" size={16} />
          <span className="font-semibold">Configurações gravadas com sucesso! As atualizações foram aplicadas ao site oficial e ao painel.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {/* Card 1: Informações da Casa */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100 mb-6">
            <Info className="text-brand-medium" size={18} />
            <h3 className="font-title font-bold text-base text-brand-dark">Identificação do Templo</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Nome do Templo Espírita *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Horários de Funcionamento Geral *
              </label>
              <input
                type="text"
                required
                value={formData.workHours}
                onChange={(e) => setFormData({ ...formData, workHours: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                placeholder="Ex: Sábados às 19h (Giras públicas)"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
              Texto Histórico Oficial (Sobre Nós) *
            </label>
            <textarea
              required
              rows={5}
              value={formData.historyText}
              onChange={(e) => setFormData({ ...formData, historyText: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors leading-relaxed"
            ></textarea>
          </div>
        </div>

        {/* Card 2: Contatos e Redes Sociais */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100 mb-6">
            <Share2 className="text-brand-medium" size={18} />
            <h3 className="font-title font-bold text-base text-brand-dark">Contatos e Mídias Sociais</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Telefone de Atendimento
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Número do WhatsApp *
              </label>
              <input
                type="text"
                required
                value={formData.socialWhatsapp}
                onChange={(e) => setFormData({ ...formData, socialWhatsapp: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                placeholder="Ex: 5511987654321"
              />
              <p className="text-[10px] text-gray-400 mt-1">DDI + DDD + Número (Apenas dígitos)</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Nome de Usuário Instagram
              </label>
              <input
                type="text"
                value={formData.socialInstagram}
                onChange={(e) => setFormData({ ...formData, socialInstagram: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                placeholder="Ex: ogum.narue.oficial"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Caminho do Facebook
              </label>
              <input
                type="text"
                value={formData.socialFacebook}
                onChange={(e) => setFormData({ ...formData, socialFacebook: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                placeholder="Ex: ogumnarue"
              />
            </div>
          </div>
        </div>

        {/* Card 3: Endereço e Localização */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100 mb-6">
            <MapPin className="text-brand-medium" size={18} />
            <h3 className="font-title font-bold text-base text-brand-dark">Endereço e Mapa Virtual</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-6">
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Logradouro / Rua / Avenida *
              </label>
              <input
                type="text"
                required
                value={formData.addressStreet}
                onChange={(e) => setFormData({ ...formData, addressStreet: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Número *
              </label>
              <input
                type="text"
                required
                value={formData.addressNumber}
                onChange={(e) => setFormData({ ...formData, addressNumber: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Bairro *
              </label>
              <input
                type="text"
                required
                value={formData.addressNeighborhood}
                onChange={(e) => setFormData({ ...formData, addressNeighborhood: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Cidade *
              </label>
              <input
                type="text"
                required
                value={formData.addressCity}
                onChange={(e) => setFormData({ ...formData, addressCity: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Estado (UF) *
              </label>
              <input
                type="text"
                required
                value={formData.addressState}
                onChange={(e) => setFormData({ ...formData, addressState: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                CEP *
              </label>
              <input
                type="text"
                required
                value={formData.addressCep}
                onChange={(e) => setFormData({ ...formData, addressCep: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
              URL de Incorporação do Google Maps (iframe `src`) *
            </label>
            <input
              type="text"
              required
              value={formData.googleMapsUrl}
              onChange={(e) => setFormData({ ...formData, googleMapsUrl: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
            />
            <p className="text-[10px] text-gray-400 mt-1">
              Copie apenas a URL de incorporação presente no código gerado pelo Google Maps (`src="..."`).
            </p>
          </div>
        </div>

        {/* Card 4: Imagens Corporativas */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100 mb-6">
            <ImageIcon className="text-brand-medium" size={18} />
            <h3 className="font-title font-bold text-base text-brand-dark">Imagens Corporativas</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Logotipo Oficial (URL) *
              </label>
              <input
                type="text"
                required
                value={formData.logoUrl}
                onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Banner Principal / Capa (URL) *
              </label>
              <input
                type="text"
                required
                value={formData.bannerUrl}
                onChange={(e) => setFormData({ ...formData, bannerUrl: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end gap-3 mt-2">
          <button
            type="submit"
            className="px-6 py-3 bg-brand-medium hover:bg-brand-medium/95 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <Save size={16} /> Salvar Configurações
          </button>
        </div>

      </form>

    </div>
  );
}
