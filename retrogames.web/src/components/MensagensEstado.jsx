import PixelArt from './PixelArt'
import { coracao, moeda, slime } from '../lib/sprites'

// Os três estados de toda tela que busca dados: carregando, erro e vazio.

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div className="d-flex align-items-center gap-3 py-4" role="status">
      <PixelArt sprite={moeda} altura={34} className="moeda-girando" />
      <span className="text-body-secondary">{texto}</span>
    </div>
  )
}

// aoTentarNovamente é opcional: sem ele, o botão não aparece.
export function MensagemErro({ mensagem, aoTentarNovamente }) {
  return (
    <div className="alert alert-danger d-flex justify-content-between align-items-center gap-3" role="alert">
      <span className="d-flex align-items-center gap-2">
        <PixelArt sprite={coracao} altura={20} />
        {mensagem}
      </span>
      {aoTentarNovamente && (
        <button type="button" className="btn btn-outline-danger btn-sm" onClick={aoTentarNovamente}>
          Tentar novamente
        </button>
      )}
    </div>
  )
}

// children: o próximo passo para o usuário (heurística 10), por exemplo um botão "Ver catálogo".
export function EstadoVazio({ titulo, children }) {
  return (
    <div className="estado-retro">
      <PixelArt sprite={slime} altura={72} className="mb-3" />
      <h2 className="h5">{titulo}</h2>
      {children}
    </div>
  )
}
