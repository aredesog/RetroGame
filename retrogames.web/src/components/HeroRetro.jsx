import PixelArt from './PixelArt'
import { cavaleiro, coracao, estrela, mago, moeda, nuvem, robo, slime } from '../lib/sprites'

// Banner do topo do catálogo: cenário e personagens originais em pixel art.
export default function HeroRetro() {
  return (
    <section className="hero-retro mb-4" aria-label="Boas-vindas">
      <div className="hero-cenario" aria-hidden="true">
        <PixelArt sprite={nuvem} altura={56} className="hero-nuvem hero-nuvem-1" />
        <PixelArt sprite={nuvem} altura={38} className="hero-nuvem hero-nuvem-2" />
        <PixelArt sprite={nuvem} altura={46} className="hero-nuvem hero-nuvem-3" />
        <PixelArt sprite={estrela} altura={40} className="hero-estrela" />
      </div>

      <div className="hero-conteudo">
        <p className="hero-sobretitulo">Jogador 1, pronto?</p>
        <p className="hero-titulo">RetroGames</p>
        <p className="hero-texto">
          Cartuchos e discos clássicos, usados e revisados, prontos para mais uma partida.
        </p>
        <div className="hero-hud" aria-hidden="true">
          <span><PixelArt sprite={coracao} altura={18} /> <PixelArt sprite={coracao} altura={18} /> <PixelArt sprite={coracao} altura={18} /></span>
          <span><PixelArt sprite={moeda} altura={20} /> × 99</span>
        </div>
        <a className="btn btn-primary btn-lg" href="#catalogo">
          Escolher jogo
        </a>
        <p className="hero-piscar" aria-hidden="true">Aperte start</p>
      </div>

      <div className="hero-turma" aria-hidden="true">
        <PixelArt sprite={mago} altura={118} className="hero-personagem" />
        <PixelArt sprite={cavaleiro} altura={122} className="hero-personagem hero-personagem-2" />
        <PixelArt sprite={slime} altura={64} className="hero-personagem hero-personagem-3 d-none d-sm-block" />
        <PixelArt sprite={robo} altura={116} className="hero-personagem hero-personagem-4 d-none d-md-block" />
      </div>
      <div className="hero-chao" aria-hidden="true"></div>
    </section>
  )
}
