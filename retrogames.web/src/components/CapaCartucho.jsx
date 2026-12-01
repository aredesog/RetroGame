import { corDaPlataforma, siglaDoJogo } from '../lib/visual'

// Capa genérica em forma de cartucho: o catálogo não tem fotos dos jogos
// e não usamos imagens protegidas, então a capa é desenhada com CSS.
export default function CapaCartucho({ nome, nomePlataforma, grande = false }) {
  return (
    <div
      className={`capa-cartucho ${grande ? 'capa-cartucho-grande' : ''}`}
      style={{ '--cor-etiqueta': corDaPlataforma(nomePlataforma) }}
      aria-hidden="true"
    >
      <div className="capa-etiqueta">
        <span className="capa-sigla">{siglaDoJogo(nome)}</span>
        <span className="capa-plataforma">{nomePlataforma}</span>
      </div>
      <div className="capa-contatos"></div>
    </div>
  )
}
