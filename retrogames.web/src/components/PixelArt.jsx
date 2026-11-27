// Mostra uma ilustração de src/lib/sprites.js na altura pedida (a largura segue a proporção).
// Sem "titulo", a figura é só decoração e fica escondida dos leitores de tela.
export default function PixelArt({ sprite, altura = 32, titulo, className = '' }) {
  return (
    <img
      className={`pixel-art ${className}`}
      src={sprite.src}
      alt={titulo ?? ''}
      aria-hidden={titulo ? undefined : true}
      style={{ height: altura, width: 'auto' }}
      draggable="false"
    />
  )
}
