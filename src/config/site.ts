// ============================================================
// ARQUIVO DE CONFIGURAÇÃO DO SITE — EDITE AQUI
// Altere textos, links, horários, endereço e redes sociais aqui.
// ============================================================

export const siteConfig = {
  // --- MARCA ---
  brandName: 'Parlare!',
  brandTagline: 'Pizza em Cone',
  instagram: '@parlare.br',

  // --- LINKS ---
  beefooodUrl: 'https://menu.beefood.com.br/parlarepizzaemcone/',
  instagramUrl: 'https://www.instagram.com/parlare.br/',
  whatsapp: '', // Ex: 'https://wa.me/5581999999999' — preencha quando disponível
  googleMapsUrl: 'https://maps.google.com/?q=Rua+do+Futuro,+504+Graças+Recife+PE',

  // --- LOCALIZAÇÃO ---
  address: 'Rua do Futuro, 504',
  neighborhood: 'Graças',
  city: 'Recife/PE',

  // --- HORÁRIOS (edite conforme necessidade) ---
  hours: [
    { days: 'Segunda a Quinta', time: '11h às 22h' },
    { days: 'Sexta e Sábado',   time: '11h às 23h' },
    { days: 'Domingo',          time: '12h às 21h' },
  ],

  // --- CONTATO ---
  phone: '', // Ex: '(81) 99999-9999' — preencha quando disponível
  email: '', // Ex: 'contato@parlare.com.br' — preencha quando disponível

  // --- SEO ---
  siteTitle: 'Parlare Pizza em Cone | Recife – Graças',
  siteDescription:
    'Parlare Pizza em Cone — pizza diferente, sabor que fala por si. Peça agora pelo cardápio online.',
}

// --- MENU / CARDÁPIO ---
export const menuCategories = [
  {
    id: 'combos',
    name: 'Combos',
    emoji: '🎉',
    description: 'Monte sua experiência completa com os combos especiais da Parlare.',
    price: 'A partir de R$ 29,90',
    highlight: true,
  },
  {
    id: 'tradicionale',
    name: 'Tradicionale',
    emoji: '🍕',
    description: 'Calabresa, Mussarela, Frango, Margherita, Portuguesa — os clássicos em cone.',
    price: 'A partir de R$ 15,90',
    highlight: false,
  },
  {
    id: 'speciale',
    name: 'Speciale',
    emoji: '⭐',
    description: 'Calabresa Cream, Frango de Forno, Pepperoni, Frango Cream — sabores especiais.',
    price: 'A partir de R$ 17,90',
    highlight: false,
  },
  {
    id: 'maestria',
    name: 'Maestria',
    emoji: '👑',
    description: 'Camarão Cream, Carne de Sol & Coalho, Lombo Casadense, 5 Queijos — o topo da Parlare.',
    price: 'A partir de R$ 19,90',
    highlight: true,
  },
  {
    id: 'doces',
    name: 'Doces',
    emoji: '🍫',
    description: 'M&M, Danette, Paçoca, Bolo de Rolo, Romeu & Julieta, Sensação — cone doce!',
    price: 'A partir de R$ 16,90',
    highlight: false,
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    emoji: '🥤',
    description: 'Refrigerantes, Heineken Long, H2O Limonada, Suco Del Valle e mais.',
    price: 'A partir de R$ 4,00',
    highlight: false,
  },
]
