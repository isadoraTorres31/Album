export interface Sticker {
  id: string
  name: string
  team: string
  position: string
  rarity: 'Comum' | 'Rara' | 'Épica'
  description: string
  color: string
  photo: string
}

function makePhoto(color: string, initials: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360"><rect width="360" height="360" fill="${color}"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="72" fill="white" font-weight="700">${initials}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const stickers: Sticker[] = [
  {
    id: 'sticker-1',
    name: 'Neymar Jr.',
    team: 'Brasil',
    position: 'Atacante',
    rarity: 'Épica',
    description: 'Craque habilidoso, principal referência do time brasileiro.',
    color: '#2ecc71',
    photo: makePhoto('#2ecc71', 'NJ')
  },
  {
    id: 'sticker-2',
    name: 'Kylian Mbappé',
    team: 'França',
    position: 'Atacante',
    rarity: 'Épica',
    description: 'Velocidade impressionante e finalização precisa.',
    color: '#3498db',
    photo: makePhoto('#3498db', 'KM')
  },
  {
    id: 'sticker-3',
    name: 'Lionel Messi',
    team: 'Argentina',
    position: 'Meio-campo',
    rarity: 'Épica',
    description: 'Criatividade e visão de jogo para liderar a seleção.',
    color: '#f1c40f',
    photo: makePhoto('#f1c40f', 'LM')
  },
  {
    id: 'sticker-4',
    name: 'Olivier Giroud',
    team: 'França',
    position: 'Atacante',
    rarity: 'Rara',
    description: 'Força aérea e presença constante na área.',
    color: '#9b59b6',
    photo: makePhoto('#9b59b6', 'OG')
  },
  {
    id: 'sticker-5',
    name: 'Alisson',
    team: 'Brasil',
    position: 'Goleiro',
    rarity: 'Rara',
    description: 'Goleiro seguro com reflexos rápidos.',
    color: '#1abc9c',
    photo: makePhoto('#1abc9c', 'AL')
  },
  {
    id: 'sticker-6',
    name: 'Phil Foden',
    team: 'Inglaterra',
    position: 'Meio-campo',
    rarity: 'Comum',
    description: 'Habilidade técnica e movimentação inteligente.',
    color: '#e74c3c',
    photo: makePhoto('#e74c3c', 'PF')
  },
  {
    id: 'sticker-7',
    name: 'Jude Bellingham',
    team: 'Inglaterra',
    position: 'Meio-campo',
    rarity: 'Rara',
    description: 'Presença física e passes decisivos.',
    color: '#c0392b',
    photo: makePhoto('#c0392b', 'JB')
  },
  {
    id: 'sticker-8',
    name: 'Luka Modrić',
    team: 'Croácia',
    position: 'Meio-campo',
    rarity: 'Rara',
    description: 'Maestro experiente com passes precisos.',
    color: '#d35400',
    photo: makePhoto('#d35400', 'LM')
  },
  {
    id: 'sticker-9',
    name: 'Virgil van Dijk',
    team: 'Holanda',
    position: 'Defensor',
    rarity: 'Rara',
    description: 'Líder da defesa com cortes eficientes.',
    color: '#f39c12',
    photo: makePhoto('#f39c12', 'VV')
  },
  {
    id: 'sticker-10',
    name: 'Kevin De Bruyne',
    team: 'Bélgica',
    position: 'Meio-campo',
    rarity: 'Épica',
    description: 'Distribuidor de jogadas e passes milimétricos.',
    color: '#e67e22',
    photo: makePhoto('#e67e22', 'KD')
  },
  {
    id: 'sticker-11',
    name: 'Christian Pulisic',
    team: 'Estados Unidos',
    position: 'Atacante',
    rarity: 'Comum',
    description: 'Agilidade e finalização em velocidade.',
    color: '#16a085',
    photo: makePhoto('#16a085', 'CP')
  },
  {
    id: 'sticker-12',
    name: 'Neymar Jr.',
    team: 'Brasil',
    position: 'Atacante',
    rarity: 'Rara',
    description: 'Craque com dribles e finalizações rápidas.',
    color: '#27ae60',
    photo: makePhoto('#27ae60', 'NJ2')
  }
  ,
  {
    id: 'sticker-13',
    name: 'Sergio Ramos',
    team: 'Espanha',
    position: 'Defensor',
    rarity: 'Rara',
    description: 'Zagueiro experiente e líder da defesa.',
    color: '#2c3e50',
    photo: makePhoto('#2c3e50', 'SR')
  },
  {
    id: 'sticker-14',
    name: 'Harry Kane',
    team: 'Inglaterra',
    position: 'Atacante',
    rarity: 'Épica',
    description: 'Centroavante clínico e artilheiro.',
    color: '#e84393',
    photo: makePhoto('#e84393', 'HK')
  },
  {
    id: 'sticker-15',
    name: 'Erling Haaland',
    team: 'Noruega',
    position: 'Atacante',
    rarity: 'Épica',
    description: 'Força física e finalização potente.',
    color: '#00b894',
    photo: makePhoto('#00b894', 'EH')
  },
  {
    id: 'sticker-16',
    name: 'Thibaut Courtois',
    team: 'Bélgica',
    position: 'Goleiro',
    rarity: 'Rara',
    description: 'Goleiro alto com grandes defesas.',
    color: '#0984e3',
    photo: makePhoto('#0984e3', 'TC')
  },
  {
    id: 'sticker-17',
    name: 'Raphaël Varane',
    team: 'França',
    position: 'Defensor',
    rarity: 'Rara',
    description: 'Zagueiro rápido e de boa leitura de jogo.',
    color: '#6c5ce7',
    photo: makePhoto('#6c5ce7', 'RV')
  },
  {
    id: 'sticker-18',
    name: 'Bruno Fernandes',
    team: 'Portugal',
    position: 'Meio-campo',
    rarity: 'Rara',
    description: 'Meia criativo com passes e finalizações.',
    color: '#fdcb6e',
    photo: makePhoto('#fdcb6e', 'BF')
  },
  {
    id: 'sticker-19',
    name: 'Gianluigi Donnarumma',
    team: 'Itália',
    position: 'Goleiro',
    rarity: 'Rara',
    description: 'Goleiro confiante com reflexos rápidos.',
    color: '#00cec9',
    photo: makePhoto('#00cec9', 'GD')
  },
  {
    id: 'sticker-20',
    name: 'Paulo Dybala',
    team: 'Argentina',
    position: 'Atacante',
    rarity: 'Comum',
    description: 'Dribles curtos e boa visão de jogo.',
    color: '#f78fb3',
    photo: makePhoto('#f78fb3', 'PD')
  }
]
