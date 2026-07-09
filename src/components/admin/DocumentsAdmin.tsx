/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Search, FileText, Download, Trash2, X } from 'lucide-react';
import { DocumentItem } from '../../types';

interface DocumentsAdminProps {
  documents: DocumentItem[];
  onAddDocument: (doc: DocumentItem) => void;
  onDeleteDocument: (id: string) => void;
}

const emptyDocument = (): Omit<DocumentItem, 'id'> => ({
  title: '',
  category: 'Estatuto',
  fileUrl: '#',
  fileType: 'PDF',
  fileSize: '1.0 MB',
  uploadDate: new Date().toISOString().split('T')[0]
});

export default function DocumentsAdmin({
  documents,
  onAddDocument,
  onDeleteDocument
}: DocumentsAdminProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState<Omit<DocumentItem, 'id'>>(emptyDocument());

  const filteredDocs = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    onAddDocument({
      ...formData,
      id: `d-${Date.now()}`
    });
    setModalOpen(false);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-title text-2xl font-bold text-brand-dark">Área de Documentos</h2>
          <p className="text-xs text-gray-500 mt-1">Estatuto da casa, regimentos de conduta mediúnica, fichas de inscrição e manuais doutrinários.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <Plus size={16} /> Novo Documento
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Pesquisar documentos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium transition-colors"
          />
        </div>
      </div>

      {/* List representation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDocs.length === 0 ? (
          <div className="md:col-span-2 bg-white p-12 text-center text-gray-400 rounded-2xl border border-gray-100 shadow-sm">
            <FileText size={40} className="mx-auto text-gray-300 mb-2" />
            <p className="text-xs">Nenhum documento arquivado.</p>
          </div>
        ) : (
          filteredDocs.map((doc) => (
            <div 
              key={doc.id} 
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-brand-medium/20 transition-all flex items-start gap-4"
            >
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-brand-medium flex items-center justify-center shrink-0">
                <FileText size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                  <span className="bg-brand-medium/10 text-brand-medium font-bold px-2 py-0.5 rounded text-[9px] uppercase tracking-wider">
                    {doc.category}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">
                    {formatDate(doc.uploadDate)}
                  </span>
                </div>
                
                <h4 className="font-bold text-sm text-brand-dark mt-1.5 leading-snug break-words">
                  {doc.title}
                </h4>

                <div className="flex justify-between items-center mt-6 pt-3 border-t border-gray-100 text-[11px] text-gray-400">
                  <span>{doc.fileType} • {doc.fileSize}</span>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => alert(`Iniciando download do arquivo virtual: ${doc.title}`)}
                      className="inline-flex items-center gap-1 text-brand-medium hover:text-brand-dark font-bold hover:underline cursor-pointer"
                    >
                      <Download size={12} /> Baixar
                    </button>
                    <span className="text-gray-300">|</span>
                    <button
                      onClick={() => {
                        if (window.confirm('Excluir este documento de forma permanente?')) {
                          onDeleteDocument(doc.id);
                        }
                      }}
                      className="text-red-500 hover:text-red-700 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 size={12} /> Excluir
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col">
            
            <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-title font-bold text-lg text-brand-dark">
                Cadastrar Arquivo no Acervo
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-brand-dark p-1.5 hover:bg-gray-200 rounded-lg">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Título do Documento *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Estatuto Social - Atualizado 2026"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Categoria *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  >
                    <option value="Estatuto">Estatuto</option>
                    <option value="Regimento Interno">Regimento Interno</option>
                    <option value="Fichas">Fichas e Anamnese</option>
                    <option value="Manuais">Manuais Doutrinários</option>
                    <option value="Outros">Outros Arquivos</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Formato do Arquivo
                  </label>
                  <select
                    value={formData.fileType}
                    onChange={(e) => setFormData({ ...formData, fileType: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  >
                    <option value="PDF">Documento PDF</option>
                    <option value="DOCX">Documento Word (.docx)</option>
                    <option value="ZIP">Arquivo Compactado (.zip)</option>
                    <option value="XLSX">Planilha Excel (.xlsx)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Tamanho Estimado
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 1.5 MB"
                    value={formData.fileSize}
                    onChange={(e) => setFormData({ ...formData, fileSize: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Data de Cadastro
                  </label>
                  <input
                    type="date"
                    value={formData.uploadDate}
                    onChange={(e) => setFormData({ ...formData, uploadDate: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Link Seguro do Arquivo / Nuvem
                </label>
                <input
                  type="text"
                  required
                  placeholder="Link do Google Drive, Dropbox ou Supabase Storage"
                  value={formData.fileUrl}
                  onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-medium transition-colors"
                />
              </div>

              <div className="pt-4 border-t border-gray-200 flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-xs uppercase tracking-wider rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-medium hover:bg-brand-medium/95 text-white font-semibold text-xs uppercase tracking-wider rounded-lg"
                >
                  Confirmar Cadastro
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
