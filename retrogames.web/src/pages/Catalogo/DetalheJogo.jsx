import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obterMensagemErro } from '../../api/erros'
import { jogoApi } from '../../api/servicos'
import { Carregando, MensagemErro } from '../../components/MensagensEstado'
import useCarrinho from '../../hooks/useCarrinho'
import { formatarPreco } from '../../lib/formato'
import CapaCartucho from '../../components/CapaCartucho'

export default function DetalheJogo() {
  const { id } = useParams() // o número de /jogos/:id
  const { itens, adicionar } = useCarrinho()

  const [jogo, setJogo] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [semConexao, setSemConexao] = useState(false)
  const [tentativa, setTentativa] = useState(0)
  const [idAdicionado, setIdAdicionado] = useState(null)

  useEffect(() => {
    let ignorar = false

    setCarregando(true)
    setErro(null)
    setIdAdicionado(null)

    jogoApi
      .buscarPorId(id)
      .then((dados) => {
        if (!ignorar) setJogo(dados)
      })
      .catch((falha) => {
        if (ignorar) return
        // 404 traz "Jogo não encontrado." no envelope; sem resposta é falha de conexão.
        setErro(obterMensagemErro(falha))
        setSemConexao(!falha.response)
      })
      .finally(() => {
        if (!ignorar) setCarregando(false)
      })

    return () => {
      ignorar = true
    }
  }, [id, tentativa])

  const voltar = (
    <Link to="/" className="btn btn-link px-0 mb-3">
      ← Voltar ao catálogo
    </Link>
  )

  if (carregando) {
    return <Carregando texto="Carregando jogo..." />
  }

  if (erro) {
    return (
      <>
        {voltar}
        {/* "Tentar novamente" só faz sentido se o servidor não respondeu; para 404, repetir não muda nada */}
        <MensagemErro
          mensagem={erro}
          aoTentarNovamente={semConexao ? () => setTentativa((t) => t + 1) : undefined}
        />
      </>
    )
  }

  const esgotado = jogo.estoque === 0
  const itemNoCarrinho = itens.find((item) => item.idJogo === jogo.id)
  const limiteAtingido = (itemNoCarrinho?.quantidade ?? 0) >= Math.min(10, jogo.estoque)

  return (
    <>
      {voltar}

      <div className="card">
        <div className="row g-0">
          <div className="col-md-4">
            <CapaCartucho nome={jogo.nome} nomePlataforma={jogo.nomePlataforma} grande />
          </div>
          <div className="card-body col-md-8">
            <span className="badge text-bg-secondary mb-2">{jogo.nomePlataforma}</span>
            <h1 className="h3">{jogo.nome}</h1>
            <p className="text-muted">
              {jogo.anoLancamento} · {jogo.descricaoCondicao}
            </p>

            <div className="mb-3">
              {jogo.generos.map((genero) => (
                <span key={genero.id} className="badge text-bg-light border me-1">
                  {genero.nome}
                </span>
              ))}
            </div>

            {/* ds_jogo é opcional: sem descrição, o parágrafo simplesmente não aparece */}
            {jogo.descricao && <p>{jogo.descricao}</p>}

            <p className="preco-retro fs-5 mb-1">{formatarPreco(jogo.preco)}</p>
            {!esgotado && (
              <p className="text-muted small mb-3">
                {jogo.estoque} {jogo.estoque === 1 ? 'unidade' : 'unidades'} em estoque
              </p>
            )}
            <button
              className="btn btn-primary"
              type="button"
              disabled={esgotado || !jogo.ativo || limiteAtingido}
              onClick={() => {
                adicionar(jogo)
                setIdAdicionado(jogo.id)
              }}
            >
              {esgotado ? 'Esgotado' : jogo.ativo ? 'Adicionar ao carrinho' : 'Indisponível'}
            </button>
            {!esgotado && jogo.ativo && limiteAtingido && (
              <p className="text-muted small mt-2 mb-0">Limite de quantidade atingido no carrinho.</p>
            )}
            <div role="status">
              {idAdicionado === jogo.id && (
                <div className="alert alert-success mt-3 mb-0">
                  Adicionado ao carrinho. <Link className="alert-link" to="/carrinho">Ver carrinho</Link>
                </div>
              )}
            </div>
        </div>
        </div>
      </div>
    </>
  )
}
