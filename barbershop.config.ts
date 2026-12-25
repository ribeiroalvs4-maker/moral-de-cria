import {BarbershopConfig} from './types';

/**
 * Configuração comercial central da Moral de Cria.
 * Dados obtidos de listagens públicas (diretórios locais / Linktree) estão sinalizados
 * com `pendingConfirmation: true` para validação final com os responsáveis da barbearia.
 *
 * Para reutilizar esta arquitetura em outra barbearia, crie um novo arquivo seguindo
 * a interface `BarbershopConfig` em `src/config/types.ts`.
 */
export const moralDeCriaConfig: BarbershopConfig = {
  slug: 'moral-de-cria',
  name: 'Moral de Cria',
  legalName: 'Barbearia Moral de Cria',
  // Substitua pelo arquivo PNG/SVG oficial da logo quando disponível em /src/assets/
  logoUrl: undefined,
  tagline: 'A arte da comunidade',
  taglinePendingConfirmation: true,
  heroEyebrow: 'Rio de Janeiro · Cultura urbana & barbearia',
  heroDescription:
    'Precisão de técnica, identidade de raiz e um atendimento direto ao ponto. Escolha seu horário e chegue com calma.',
  instagramHandle: '@moraldecria_mdc',
  instagramUrl: 'https://www.instagram.com/moraldecria_mdc/',
  // Se houver plataforma externa (Trinks, Booksy, AppBarber, Linktree), preencha aqui:
  externalBookingUrl: undefined,
  externalBookingLabel: 'Abrir plataforma de agendamento',
  navigation: [
    {label: 'Início', href: '#inicio'},
    {label: 'Sobre', href: '#sobre'},
    {label: 'Serviços', href: '#servicos'},
    {label: 'Galeria', href: '#galeria'},
    {label: 'Contato', href: '#contato'},
  ],
  about: {
    kicker: 'Sobre a barbearia',
    heading: 'Raiz de comunidade, rigor de estúdio.',
    paragraphs: [
      'A Moral de Cria nasce da vivência urbana carioca e transforma cada atendimento em um momento de cuidado, presença e identidade. Aqui a referência vem das ruas, das casas e das pessoas que dão sentido à cultura local.',
      'A proposta é simples e direta: técnica apurada nos cortes e acabamentos, ambiente bem resolvido e respeito ao tempo de quem senta na cadeira.',
    ],
    pillars: [
      {
        index: '01',
        title: 'Identidade real',
        description:
          'Sem estereótipos ou fórmulas prontas. Cada corte acompanha o estilo, a rotina e a textura natural de quem passa por aqui.',
      },
      {
        index: '02',
        title: 'Técnica e detalhe',
        description:
          'Disfarce limpo, alinhamento na navalha e atenção milimétrica ao acabamento — do primeiro ao último minuto.',
      },
      {
        index: '03',
        title: 'Agendamento sem ruído',
        description:
          'Escolha unidade, serviço e período desejado para confirmar seu horário diretamente com a equipe pelo WhatsApp.',
      },
    ],
  },
  servicesNote:
    'Tabela de valores e durações em confirmação oficial junto à equipe. Consulte o valor atualizado no agendamento pelo WhatsApp.',
  services: [
    {
      id: 'corte-disfarcado',
      index: '01',
      category: 'cabelo',
      name: 'Corte disfarçado / navalhado',
      description:
        'Fade de precisão com transição limpa, acabamento na navalha e alinhamento conforme o formato do rosto.',
      priceLabel: 'Sob consulta',
      pendingConfirmation: true,
    },
    {
      id: 'corte-tradicional',
      index: '02',
      category: 'cabelo',
      name: 'Corte social e tesoura',
      description:
        'Estrutura equilibrada na tesoura ou máquina, respeitando caimento natural e textura dos fios.',
      priceLabel: 'Sob consulta',
      pendingConfirmation: true,
    },
    {
      id: 'barba-completa',
      index: '03',
      category: 'barba',
      name: 'Barba e alinhamento',
      description:
        'Modelagem completa com navalha, desenho geométrico e finalização hidratante para a pele.',
      priceLabel: 'Sob consulta',
      pendingConfirmation: true,
    },
    {
      id: 'corte-e-barba',
      index: '04',
      category: 'combos',
      name: 'Combo corte + barba',
      description:
        'Atendimento completo em uma única sessão, integrando proporção de cabelo, barba e acabamento.',
      priceLabel: 'Sob consulta',
      pendingConfirmation: true,
    },
    {
      id: 'pezinho-acabamento',
      index: '05',
      category: 'acabamentos',
      name: 'Pezinho e contornos',
      description:
        'Manutenção rápida da linha frontal, nuca e costeletas para manter o visual alinhado entre cortes.',
      priceLabel: 'Sob consulta',
      pendingConfirmation: true,
    },
    {
      id: 'sobrancelha-navalha',
      index: '06',
      category: 'acabamentos',
      name: 'Sobrancelha',
      description:
        'Limpeza e alinhamento sutil preservando o desenho natural do olhar.',
      priceLabel: 'Sob consulta',
      pendingConfirmation: true,
    },
  ],
  galleryCategories: [
    {id: 'todos', label: 'Todos'},
    {id: 'cortes', label: 'Cortes'},
    {id: 'ambiente', label: 'Ambiente'},
    {id: 'ritual', label: 'Barba'},
    {id: 'cultura', label: 'Cultura'},
  ],
  teamSection: {
    kicker: 'Equipe',
    heading: 'Quem constrói cada detalhe.',
    description:
      'Apresentaremos aqui os barbeiros, especialidades e retratos oficiais da equipe assim que os dados forem enviados e confirmados pela barbearia.',
    pendingNote:
      'Espaço reservado para nomes, fotos reais e links de agenda individual da equipe Moral de Cria.',
    members: [],
  },
  units: [
    {
      id: 'terreirao',
      label: 'Unidade Terreirão',
      neighborhood: 'Terreirão, Recreio dos Bandeirantes',
      city: 'Rio de Janeiro — RJ',
      address: 'Av. Canal das Taxas, 7 (próx. à Rua Frederico Quartarolli, 100)',
      postalCode: 'CEP 22795-150',
      whatsappDigits: '5521978982586',
      whatsappDisplay: '+55 (21) 97898-2586',
      mapsQuery: 'Av. Canal das Taxas, 7, Recreio dos Bandeirantes, Rio de Janeiro - RJ',
      hours: [
        {days: 'Terça a quinta', hours: '10:00 — 20:00'},
        {days: 'Sexta-feira', hours: '10:00 — 22:00'},
        {days: 'Sábado', hours: '10:00 — 20:00'},
        {days: 'Domingo e segunda', hours: 'Fechado', closed: true},
      ],
      pendingConfirmation: true,
      notes: 'Endereço, telefone e horários coletados de diretórios públicos — confirmar versão atual.',
    },
    {
      id: 'curicica',
      label: 'Unidade Curicica',
      neighborhood: 'Curicica',
      city: 'Rio de Janeiro — RJ',
      address: 'R. André Rocha, 3.555',
      whatsappDigits: '5521978982586',
      whatsappDisplay: 'Confirmar WhatsApp da unidade',
      mapsQuery: 'R. André Rocha, 3555, Curicica, Rio de Janeiro - RJ',
      hours: [
        {days: 'Terça a sábado', hours: 'Confirmar horário'},
        {days: 'Domingo e segunda', hours: 'Confirmar', closed: true},
      ],
      pendingConfirmation: true,
      notes: 'Unidade citada em diretório público — confirmar funcionamento, telefone e grade de horários.',
    },
  ],
  footerNote: '© ' + new Date().getFullYear() + ' Moral de Cria. Todos os direitos reservados.',
  pendingChecklist: [
    'Arquivo oficial da logo (SVG ou PNG em alta resolução)',
    'Confirmação do uso da frase "A arte da comunidade"',
    'Tabela atualizada de serviços, descrições e preços reais',
    'Link oficial de agendamento externo (caso utilize AppBarber, Trinks, Booksy ou Linktree)',
    'Nomes, fotos reais e especialidades da equipe',
    'Confirmação de endereços, WhatsApp e horários das unidades (Terreirão e Curicica)',
    'Fotografias reais dos cortes e do espaço para substituir as imagens editoriais de referência',
  ],
};
