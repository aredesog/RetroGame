import { Link } from 'react-router-dom'
import PixelArt from '../components/PixelArt'
import { robo } from '../lib/sprites'

export default function NaoEncontrada() {
  return (
    <div className="estado-retro">
      <PixelArt sprite={robo} altura={130} className="mb-4" />
      <p className="game-over">Game over</p>
      <h1 className="h4">Página não encontrada</h1>
      <p>O endereço que você abriu não existe. Que tal voltar ao início?</p>
      <Link className="btn btn-primary" to="/">
        Ir para o catálogo
      </Link>
    </div>
  )
}
