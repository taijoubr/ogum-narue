/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Programador (master)' | 'Presidente (Nível 1)' | 'Secretaria (Nível 2)' | 'Tesouraria (Nível 3)' | 'Procuradoria (nível 2)' | 'Médium' | 'Visitante';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  login: string;
  role: UserRole;
  permissions: string[];
  active: boolean;
  password?: string;
}

export interface Member {
  id: string;
  name: string;
  cpf: string;
  rg: string;
  birthDate: string;
  phone: string;
  email: string;
  address: string;
  entryDate: string;
  role: string; // Função na casa (e.g., Ogã, Cambone, Médium de Incorporação)
  status: 'Ativo' | 'Inativo' | 'Afastado' | 'Pendente';
  notes: string;
  photoUrl: string;
  permissions?: string[];
}

export interface Gira {
  id: string;
  date: string;
  time: string;
  type: string; // Tipo de gira (e.g., Caboclo, Preto Velho, Exu)
  dirigente: string;
  notes: string;
  published: boolean;
  scope?: 'public' | 'internal';
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Geral' | 'Trabalhos' | 'Eventos' | 'Avisos Internos';
  published: boolean;
  scope?: 'public' | 'internal';
}

export interface GalleryItem {
  id: string;
  album: string;
  caption: string;
  imageUrl: string;
  uploadDate: string;
}

export interface FinancialRecord {
  id: string;
  type: 'Receita' | 'Despesa' | 'Mensalidade' | 'Doação';
  category: string; // e.g., Água, Luz, Manutenção, Mensalidade, Oferenda
  amount: number;
  date: string;
  description: string;
  memberId?: string; // Se for Mensalidade ou Doação, pode estar vinculado a um membro
  memberName?: string; // Nome do membro para exibição simplificada
}

export interface MemberPayment {
  id: string;
  memberId: string;
  memberName: string;
  year: number;
  month: number; // 1 to 12
  status: 'Pago' | 'Isento' | 'Pendente';
  amount: number;
  date: string;
  description?: string;
  linkedRecordId?: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: 'Estatuto' | 'Regimento Interno' | 'Fichas' | 'Manuais' | 'Outros';
  fileUrl: string;
  fileType: string; // e.g., PDF, DOCX, ZIP
  fileSize: string; // e.g., 1.2 MB
  uploadDate: string;
}

export interface LibraryItem {
  id: string;
  title: string;
  type: 'Ponto Cantado' | 'Oração' | 'Estudo' | 'Apostila';
  author?: string;
  content: string; // Letra do ponto, texto da oração ou link de leitura
  category: string; // e.g., Oxalá, Ogum, Iemanjá, Doutrina
}

export interface HouseConfig {
  name: string;
  socialWhatsapp: string;
  socialInstagram: string;
  socialFacebook: string;
  phone: string;
  addressStreet: string;
  addressNumber: string;
  addressNeighborhood: string;
  addressCity: string;
  addressState: string;
  addressCep: string;
  googleMapsUrl: string; // Iframe URL para carregar o mapa
  workHours: string;
  logoUrl: string;
  bannerUrl: string;
  historyText: string;
}

export interface AppNotification {
  id: string;
  noticeId: string;
  title: string;
  message: string;
  date: string;
  timestamp: number;
  recipientsCount: number;
  readBy: string[]; // Logins ou IDs dos usuários que leram
}

