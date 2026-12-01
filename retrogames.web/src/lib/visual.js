// Cor da etiqueta do "cartucho" de cada jogo, derivada do nome da plataforma.
// Mesma plataforma → sempre a mesma cor, sem precisar de coluna nova no banco.
const CORES_ETIQUETA = ['#ff4d5e', '#ffcc33', '#3fd0ff', '#4ade80', '#b18cff', '#ff8a3d']

export function corDaPlataforma(nomePlataforma = '') {
  // Hash djb2: espalha bem nomes parecidos ("Super Nintendo", "Nintendo 64") entre as cores.
  let hash = 7
  for (const letra of nomePlataforma) {
    hash = ((hash * 33) ^ letra.charCodeAt(0)) >>> 0
  }
  return CORES_ETIQUETA[hash % CORES_ETIQUETA.length]
}

// "Super Metroid" → "SM"; "Tetris" → "TE". Vai na capa, no lugar de uma imagem do jogo.
export function siglaDoJogo(nome = '') {
  const palavras = nome.replace(/[^\p{L}\p{N} ]/gu, '').split(' ').filter(Boolean)
  if (palavras.length >= 2) {
    return (palavras[0][0] + palavras[1][0]).toUpperCase()
  }
  return (palavras[0] ?? '?').slice(0, 2).toUpperCase()
}
