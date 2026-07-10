/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Save, Settings, Info, Share2, MapPin, Sparkles, Image as ImageIcon, Upload, Trash2, Link } from 'lucide-react';
import { HouseConfig } from '../../types';

interface ConfigAdminProps {
  configs: HouseConfig;
  onSaveConfigs: (newConfigs: HouseConfig) => void;
}

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (newValue: string) => void;
  aspectRatio: 'square' | 'video';
  id: string;
}

function ImageUploader({ label, value, onChange, aspectRatio, id }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlValue, setUrlValue] = useState(value);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setUrlValue(value);
  }, [value]);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido (PNG, JPG, WEBP, etc).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onChange(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    onChange('');
    setUrlValue('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center mb-1">
        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-[10px] text-brand-medium hover:text-brand-dark font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
        >
          <Link size={11} /> {showUrlInput ? 'Fazer Upload' : 'Inserir Link (URL)'}
        </button>
      </div>

      {showUrlInput ? (
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Cole a URL da imagem (ex: https://...)"
              value={urlValue}
              onChange={(e) => {
                setUrlValue(e.target.value);
                onChange(e.target.value);
              }}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
            />
            {value && (
              <button
                type="button"
                onClick={handleRemove}
                className="px-3 bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
                title="Limpar imagem"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
          {value && (
            <div className="mt-1 flex items-center justify-center bg-gray-50 border border-gray-150 rounded-xl p-2">
              <div className={`${aspectRatio === 'square' ? 'w-24 h-24 rounded-full' : 'w-full h-24 rounded-lg'} overflow-hidden border border-gray-200 bg-white shadow-sm`}>
                <img src={value} alt="Preview URL" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {value ? (
            <div className="relative group overflow-hidden border border-gray-150 rounded-2xl bg-gray-50 flex items-center justify-center p-3">
              <div className={`${aspectRatio === 'square' ? 'w-32 h-32 rounded-full' : 'w-full h-40 rounded-xl'} relative overflow-hidden shadow-md border border-gray-200 bg-white`}>
                <img
                  src={value}
                  alt={label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2.5 bg-white hover:bg-gray-100 text-brand-dark rounded-full shadow-md transition-transform hover:scale-110 cursor-pointer"
                    title="Carregar nova imagem do dispositivo"
                  >
                    <Upload size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={handleRemove}
                    className="p-2.5 bg-white hover:bg-red-50 text-red-600 rounded-full shadow-md transition-transform hover:scale-110 cursor-pointer"
                    title="Remover imagem"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-2.5 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-brand-medium bg-brand-medium/5'
                  : 'border-gray-200 bg-gray-50/55 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              <div className="p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-400 group-hover:text-brand-medium transition-colors">
                <Upload size={18} className={isDragging ? 'text-brand-medium animate-bounce' : ''} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-700 tracking-wide">
                  Selecionar do Dispositivo
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">
                  Arraste e solte a imagem aqui, ou clique para procurar
                </p>
              </div>
            </div>
          )}
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={onFileChange}
            className="hidden"
            id={id}
          />
        </div>
      )}
    </div>
  );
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploader
              label="Logotipo Oficial *"
              value={formData.logoUrl}
              onChange={(newLogo) => setFormData({ ...formData, logoUrl: newLogo })}
              aspectRatio="square"
              id="upload-logo"
            />

            <ImageUploader
              label="Banner Principal / Capa *"
              value={formData.bannerUrl}
              onChange={(newBanner) => setFormData({ ...formData, bannerUrl: newBanner })}
              aspectRatio="video"
              id="upload-banner"
            />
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
