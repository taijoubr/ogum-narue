/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Member, Gira, Notice, GalleryItem, FinancialRecord, DocumentItem, LibraryItem, UserProfile, HouseConfig, MemberPayment } from './types';

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'm-1',
    name: 'José Carlos de Alencar',
    cpf: '123.456.789-00',
    rg: '12.345.678-9',
    birthDate: '1975-04-23',
    phone: '(11) 98765-4321',
    email: 'jose.carlos@email.com',
    address: 'Av. das Nações, 450 - Tatuapé, São Paulo - SP',
    entryDate: '2015-01-15',
    role: 'Dirigente Espiritual',
    status: 'Ativo',
    notes: 'Pai de Santo e fundador do terreiro. Responsável pelas giras e aconselhamentos.',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'm-2',
    name: 'Maria Helena Silva',
    cpf: '234.567.890-11',
    rg: '23.456.789-0',
    birthDate: '1982-08-12',
    phone: '(11) 97654-3210',
    email: 'maria.helena@email.com',
    address: 'Rua das Flores, 123 - Mooca, São Paulo - SP',
    entryDate: '2017-06-10',
    role: 'Mãe Pequena (Dirigente Adjunta)',
    status: 'Ativo',
    notes: 'Responsável pelo desenvolvimento mediúnico e organização das obrigações.',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'm-3',
    name: 'Rodrigo Medeiros Souza',
    cpf: '345.678.901-22',
    rg: '34.567.890-1',
    birthDate: '1990-11-30',
    phone: '(11) 96543-2109',
    email: 'rodrigo.medeiros@email.com',
    address: 'Rua Pamplona, 880 - Bela Vista, São Paulo - SP',
    entryDate: '2019-03-22',
    role: 'Ogã Calofé (Responsável pelo Atabaque)',
    status: 'Ativo',
    notes: 'Responsável pela curimba, cantos sagrados e ensinamento dos novos ogãs.',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'm-4',
    name: 'Aline Barbosa Oliveira',
    cpf: '456.789.012-33',
    rg: '45.678.901-2',
    birthDate: '1995-02-14',
    phone: '(11) 95432-1098',
    email: 'aline.barbosa@email.com',
    address: 'Rua Augusta, 1500 - Consolação, São Paulo - SP',
    entryDate: '2021-08-05',
    role: 'Cambona Chefe',
    status: 'Ativo',
    notes: 'Coordena o atendimento fraterno e auxilia os consulentes e as entidades durante a gira.',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'm-5',
    name: 'Fernando Guimarães Santos',
    cpf: '567.890.123-44',
    rg: '56.789.012-3',
    birthDate: '1988-07-04',
    phone: '(11) 94321-0987',
    email: 'fernando.g@email.com',
    address: 'Av. Paulista, 2100 - Cerqueira César, São Paulo - SP',
    entryDate: '2020-10-12',
    role: 'Médium de Incorporação',
    status: 'Ativo',
    notes: 'Médium de corrente ativa, participante dos trabalhos de cura e caridade.',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const INITIAL_GIRAS: Gira[] = [
  {
    id: 'g-1',
    date: '2026-07-11',
    time: '19:30',
    type: 'Gira de Caboclo e Passes',
    dirigente: 'Pai José de Alencar',
    notes: 'Trabalho de cura espiritual, desobsessão e passes de energia. Portas abrem às 18:45 para distribuição de senhas.',
    published: true
  },
  {
    id: 'g-2',
    date: '2026-07-18',
    time: '19:30',
    type: 'Gira de Baianos e Boiadeiros',
    dirigente: 'Mãe Maria Helena',
    notes: 'Linha de alegria, força e limpeza espiritual. Aconselhamentos individuais e passes de descarrego.',
    published: true
  },
  {
    id: 'g-3',
    date: '2026-07-25',
    time: '19:30',
    type: 'Gira de Preto Velho (Celebração das Almas)',
    dirigente: 'Pai José de Alencar',
    notes: 'Linha de sabedoria, paciência e acolhimento familiar. Atendimento fraterno com vovôs e vovós.',
    published: true
  },
  {
    id: 'g-4',
    date: '2026-08-01',
    time: '18:00',
    type: 'Homenagem Especial a Ogum (Festa da Casa)',
    dirigente: 'Pai José de Alencar',
    notes: 'Gira solene em louvor ao nosso Orixá patrono Ogum. Abertura com procissão, coroação e cânticos de força.',
    published: true
  },
  {
    id: 'g-5',
    date: '2026-07-15',
    time: '20:00',
    type: 'Desenvolvimento Mediúnico (Apenas Corrente)',
    dirigente: 'Mãe Maria Helena',
    notes: 'Trabalho interno de desenvolvimento, firmeza e doutrinação. Presença obrigatória para os médiuns da casa.',
    published: false
  }
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'n-1',
    title: 'Campanha do Agasalho e Alimentos de Inverno',
    content: 'Estamos iniciando nossa tradicional campanha de inverno. Estaremos arrecadando cobertores, agasalhos em bom estado e alimentos não perecíveis para doação às famílias assistidas pela nossa casa. As doações podem ser entregues nos dias de gira diretamente na secretaria ou na recepção.',
    date: '2026-07-01',
    category: 'Eventos',
    published: true
  },
  {
    id: 'n-2',
    title: 'Nova Turma de Estudos de Doutrina Umbandista',
    content: 'As inscrições para o Curso de Introdução à Doutrina e Teologia de Umbanda estão abertas! O curso terá duração de 3 meses, com aulas presenciais quinzenais às quartas-feiras, das 20h às 21h30. Público-alvo: médiuns novos e simpatizantes da religião. Inscrições com Aline na secretaria.',
    date: '2026-07-05',
    category: 'Trabalhos',
    published: true
  },
  {
    id: 'n-3',
    title: 'Manutenção do Telhado do Congá (Mutirão)',
    content: 'Atenção, irmãos da corrente! No próximo domingo (12/07), a partir das 09:00, faremos um mutirão de limpeza e pequena manutenção no telhado dos fundos e no conga. Quem puder ajudar com ferramentas, material de limpeza ou sua força de trabalho será muito bem-vindo. Almoço comunitário por conta da casa!',
    date: '2026-07-08',
    category: 'Avisos Internos',
    published: true
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    album: 'Festa de Ogum',
    caption: 'Altar ornamentado em homenagem a Ogum, nosso patrono protetor.',
    imageUrl: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=600&h=400',
    uploadDate: '2026-04-23'
  },
  {
    id: 'gal-2',
    album: 'Festa de Ogum',
    caption: 'Corimba tocando os pontos cantados de abertura da festividade.',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600&h=400',
    uploadDate: '2026-04-23'
  },
  {
    id: 'gal-3',
    album: 'Ações Sociais',
    caption: 'Entrega de cestas básicas para a comunidade carente local.',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600&h=400',
    uploadDate: '2026-05-15'
  },
  {
    id: 'gal-4',
    album: 'Trabalhos na Natureza',
    caption: 'Amaci sagrado realizado nas matas para firmeza espiritual.',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=600&h=400',
    uploadDate: '2026-06-21'
  }
];

export const INITIAL_FINANCIAL: FinancialRecord[] = [
  {
    id: 'f-1',
    type: 'Despesa',
    category: 'Manutenção',
    amount: 350.00,
    date: '2026-07-02',
    description: 'Compra de velas brancas, vermelhas e de cera para as giras do mês.'
  },
  {
    id: 'f-2',
    type: 'Receita',
    category: 'Doação',
    amount: 500.00,
    date: '2026-07-03',
    description: 'Doação anônima de benfeitor para reforma do congá.'
  },
  {
    id: 'f-3',
    type: 'Mensalidade',
    category: 'Mensalidade de Médium',
    amount: 50.00,
    date: '2026-07-05',
    description: 'Mensalidade de Médium - Referente a Julho/2026',
    memberId: 'm-3',
    memberName: 'Rodrigo Medeiros Souza'
  },
  {
    id: 'f-4',
    type: 'Mensalidade',
    category: 'Mensalidade de Médium',
    amount: 50.00,
    date: '2026-07-06',
    description: 'Mensalidade de Médium - Referente a Julho/2026',
    memberId: 'm-4',
    memberName: 'Aline Barbosa Oliveira'
  },
  {
    id: 'f-5',
    type: 'Despesa',
    category: 'Utilidades',
    amount: 245.80,
    date: '2026-07-07',
    description: 'Fatura de Energia Elétrica (Terreiro)'
  },
  {
    id: 'f-6',
    type: 'Despesa',
    category: 'Utilidades',
    amount: 110.50,
    date: '2026-07-07',
    description: 'Fatura de Água e Saneamento Básicos'
  },
  {
    id: 'f-7',
    type: 'Receita',
    category: 'Doação',
    amount: 250.00,
    date: '2026-07-08',
    description: 'Arrecadação da caixinha de caridade da gira do dia 04/07'
  }
];

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'd-1',
    title: 'Estatuto Social Fundacional do Centro Espírita Ogum Naruê',
    category: 'Estatuto',
    fileUrl: '#',
    fileType: 'PDF',
    fileSize: '2.4 MB',
    uploadDate: '2015-02-10'
  },
  {
    id: 'd-2',
    title: 'Regimento Interno e Normas de Conduta Mediúnica 2026',
    category: 'Regimento Interno',
    fileUrl: '#',
    fileType: 'PDF',
    fileSize: '1.1 MB',
    uploadDate: '2026-01-05'
  },
  {
    id: 'd-3',
    title: 'Ficha Cadastral e de Anamnese Espiritual para Novos Médiuns',
    category: 'Fichas',
    fileUrl: '#',
    fileType: 'DOCX',
    fileSize: '340 KB',
    uploadDate: '2025-06-18'
  },
  {
    id: 'd-4',
    title: 'Manual do Cambone e Auxiliar de Terreiro - 2ª Edição',
    category: 'Manuais',
    fileUrl: '#',
    fileType: 'PDF',
    fileSize: '1.8 MB',
    uploadDate: '2024-03-12'
  }
];

export const INITIAL_LIBRARY: LibraryItem[] = [
  {
    id: 'l-1',
    title: 'Hino da Umbanda',
    type: 'Oração',
    author: 'J. M. Alves',
    category: 'Doutrina',
    content: 'Refletiu a Luz Divina\nCom todo o seu esplendor\nVem do Reino de Oxalá\nAonde há paz e amor\n\nLuz que refletiu na terra\nLuz que refletiu no mar\nLuz que veio de Aruanda\nPara tudo iluminar\n\nA Umbanda é paz e amor\nUm mundo cheio de luz\nÉ a força que nos une\nÉ a semente que nos conduz\n\nAvante, filhos de fé\nComo a nossa lei não há\nLevando ao mundo inteiro\nA bandeira de Oxalá!'
  },
  {
    id: 'l-2',
    title: 'Ponto de Abertura - Ogum Naruê',
    type: 'Ponto Cantado',
    author: 'Tradicional Umbanda',
    category: 'Ogum',
    content: 'Ele vem de longe\nPara o terreiro saudar\nEle é o General de Linha\nEle veio para trabalhar\n\nOgum Naruê no conga\nBrilha sua espada de ouro\nVem cortando todo o mal\nDefendendo este tesouro\n\nPatacori, meu Pai!\nOgum Naruê é vencedor\nEle segura a demanda\nNo reino de meu Senhor!'
  },
  {
    id: 'l-3',
    title: 'Prece de Cáritas',
    type: 'Oração',
    author: 'Madame d\'Espérance',
    category: 'Doutrina',
    content: 'Deus, nosso Pai, que sois todo poder e bondade, dai a força àquele que passa pela provação; dai a luz àquele que procura a verdade; ponde no coração do homem a compaixão e a caridade.\n\nDeus, dai ao viajante a estrela guia; ao aflito a consolação; ao doente o repouso. Dai ao culpado o arrependimento; ao espírito, a verdade; à criança, o guia; ao órfão, o pai.\n\nSenhor! Que a Vossa bondade se estenda sobre tudo o que criastes. Piedade, Senhor, para aqueles que não Vos conhecem, esperança para aqueles que sofrem. Que a Vossa bondade permita aos espíritos consoladores derramarem por toda parte a paz, a esperança e a caridade.'
  },
  {
    id: 'l-4',
    title: 'Estudo das Sete Linhas de Umbanda',
    type: 'Estudo',
    author: 'Pai José de Alencar',
    category: 'Doutrina',
    content: 'As Sete Linhas de Umbanda representam as vibrações dos Orixás maiores que regem nossa religião. Cada linha congrega falanges de espíritos trabalhadores que atuam em áreas específicas:\n\n1. Linha de Oxalá (Religiosidade, Fé)\n2. Linha de Ogum (Lei, Ordem, Caminho)\n3. Linha de Oxóssi (Conhecimento, Cura)\n4. Linha de Xangô (Justiça, Razão)\n5. Linha de Obaluaiê/Atotô (Evolução, Transformação)\n6. Linha de Iemanjá (Geração, Criatividade, Maternidade)\n7. Linha de Oxum (Amor, União)'
  }
];

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'u-1',
    name: 'NCodes',
    email: 'ncodes@narue.com',
    login: 'NCodes',
    role: 'Programador (master)',
    permissions: ['all'],
    active: true,
    password: 'Taijou13'
  },
  {
    id: 'u-2',
    name: 'Washington',
    email: 'washington@narue.com',
    login: 'Washington',
    role: 'Presidente (Nível 1)',
    permissions: ['all'],
    active: true,
    password: 'was123'
  },
  {
    id: 'u-3',
    name: 'Ana Paula',
    email: 'anapaula@narue.com',
    login: 'Ana Paula',
    role: 'Secretaria (Nível 2)',
    permissions: ['members_view', 'members_edit', 'agenda_edit', 'notices_edit', 'gallery_edit', 'documents_edit'],
    active: true,
    password: 'secretaria123'
  },
  {
    id: 'u-4',
    name: 'Ana Claudia',
    email: 'anaclaudia@narue.com',
    login: 'Ana Claudia',
    role: 'Tesouraria (Nível 3)',
    permissions: ['financial_view', 'financial_edit', 'members_view'],
    active: true,
    password: 'tesouraria123'
  },
  {
    id: 'u-5',
    name: 'Ozana',
    email: 'ozana@narue.com',
    login: 'Ozana',
    role: 'Procuradoria (nível 2)',
    permissions: ['documents_view', 'documents_edit', 'members_view', 'agenda_view'],
    active: true,
    password: 'procuradoria123'
  }
];

export const INITIAL_CONFIG: HouseConfig = {
  name: 'Templo Espírita Ogum Naruê',
  socialWhatsapp: '5511987654321',
  socialInstagram: 'ogum.narue.oficial',
  socialFacebook: 'ogumnarue.umbanda',
  phone: '(11) 98765-4321',
  addressStreet: 'Rua do Terreiro Sagrado',
  addressNumber: '1000',
  addressNeighborhood: 'Vila da Caridade',
  addressCity: 'São Paulo',
  addressState: 'SP',
  addressCep: '03000-000',
  googleMapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197475151241!2d-46.63330938435805!3d-23.550519884687596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c25f03d5ef%3A0x7d6a5e1d7a8d5f30!2sPra%C3%A7a%20da%20S%C3%A9%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1680000000000!5m2!1spt-BR!2sbr',
  workHours: 'Sábados a partir das 19h (Giras públicas); Quartas às 20h (Estudos)',
  logoUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=300&h=300', // Beautiful spiritual mandala style placeholder
  bannerUrl: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=1200&h=400', // Ocean beach/sunset (Yemanjá style protective vibe)
  historyText: 'O Templo Espírita Ogum Naruê foi fundado em 2015 pelo Dirigente Espiritual José Carlos de Alencar, com o propósito sagrado de praticar a caridade, promover o acolhimento espiritual sob as luzes da Doutrina de Umbanda e incentivar o desenvolvimento e evolução de seus médiuns e assistidos. Sob a égide de nosso amado Orixá Ogum, combatemos as demandas e abrimos os caminhos de todos os que adentram nosso solo sagrado com fé, amor e humildade.'
};

export const INITIAL_MEMBER_PAYMENTS: MemberPayment[] = [
  {
    id: 'pay-1',
    memberId: 'm-3',
    memberName: 'Rodrigo Medeiros Souza',
    year: 2026,
    month: 7,
    status: 'Pago',
    amount: 50.00,
    date: '2026-07-05',
    description: 'Mensalidade de Médium - Referente a Julho/2026',
    linkedRecordId: 'f-3'
  },
  {
    id: 'pay-2',
    memberId: 'm-4',
    memberName: 'Aline Barbosa Oliveira',
    year: 2026,
    month: 7,
    status: 'Pago',
    amount: 50.00,
    date: '2026-07-06',
    description: 'Mensalidade de Médium - Referente a Julho/2026',
    linkedRecordId: 'f-4'
  }
];
