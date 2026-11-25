import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { obterMensagemErro } from '../../api/erros'
import { pedidoApi, situacaoPedidoApi } from '../../api/servicos'
import { Carregando, EstadoVazio, MensagemErro } from '../../components/MensagensEstado'
import { formatarDataHora, formatarPreco } from '../../lib/formato'

const coresPorSituacao = {
  1: 'text-bg-warning',
  2: 'text-bg-success',
  3: 'text-bg-primary',
  4: 'text-bg-danger',
}

export default function Pedidos() {
  const [parametros, definirParametros] = useSearchParams()
  const idSituacao = parametros.get('idSituacao') || ''
  const [pedidos, setPedidos] = useState(null)
  const [situacoes, setSituacoes] = useState([])
  const [erro, setErro] = useState(null)
  const [erroSituacoes, setErroSituacoes] = useState(null)
  const [selecionados, setSelecionados] = useState({})
  const [salvandoId, setSalvandoId] = useState(null)
  const [confirmacao, setConfirmacao] = useState(null)

  useEffect(() => {
    let ignorar = false
    setErro(null)
    setPedidos(null)
    pedidoApi.listar(idSituacao || undefined)
      .then((dados) => {
        if (!ignorar) setPedidos(dados)
      })
      .catch((falha) => {
        if (!ignorar) setErro(obterMensagemErro(falha))
      })
    return () => { ignorar = true }
  }, [idSituacao])

  useEffect(() => {
    situacaoPedidoApi.listar()
      .then(setSituacoes)
      .catch((falha) => setErroSituacoes(obterMensagemErro(falha)))
  }, [])

  function filtrar(evento) {
    const valor = evento.target.value
    if (valor) definirParametros({ idSituacao: valor })
    else definirParametros({})
  }

  async function salvarSituacao(pedido) {
    const novaSituacao = selecionados[pedido.id]
    if (!novaSituacao || Number(novaSituacao) === pedido.idSituacao) return

    setSalvandoId(pedido.id)
    setConfirmacao(null)
    setErro(null)
    try {
      const atualizado = await pedidoApi.alterarSituacao(pedido.id, Number(novaSituacao))
      setPedidos((atuais) => atuais.map((item) => item.id === pedido.id ? atualizado : item))
      setConfirmacao(`Pedido #${pedido.id} atualizado com sucesso.`)
    } catch (falha) {
      setErro(obterMensagemErro(falha))
    } finally {
      setSalvandoId(null)
    }
  }

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1>Pedidos</h1>
        <div>
          <label className="visually-hidden" htmlFor="filtro-situacao">Filtrar por situação</label>
          <select id="filtro-situacao" className="form-select" value={idSituacao} onChange={filtrar}>
            <option value="">Todas as situações</option>
            {situacoes.map((situacao) => <option key={situacao.id} value={situacao.id}>{situacao.descricao}</option>)}
          </select>
        </div>
      </div>

      {confirmacao && <div className="alert alert-success" role="status">{confirmacao}</div>}
      {erroSituacoes && <MensagemErro mensagem={erroSituacoes} />}
      {erro && <MensagemErro mensagem={erro} />}
      {!pedidos && !erro && <Carregando texto="Carregando pedidos..." />}
      {pedidos && pedidos.length === 0 && <EstadoVazio titulo="Nenhum pedido encontrado" />}
      {pedidos && pedidos.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead><tr><th>Número</th><th>Data</th><th>Cliente</th><th>Total</th><th>Situação</th><th>Ações</th></tr></thead>
            <tbody>
              {pedidos.map((pedido) => {
                const valorSelecionado = selecionados[pedido.id] ?? String(pedido.idSituacao)
                const alterado = Number(valorSelecionado) !== pedido.idSituacao
                return (
                  <tr key={pedido.id}>
                    <td><Link to={`/meus-pedidos/${pedido.id}`} state={{ origemAdmin: true }}>#{pedido.id}</Link></td>
                    <td><time dateTime={pedido.data}>{formatarDataHora(pedido.data)}</time></td>
                    <td>{pedido.nomeUsuario}</td>
                    <td>{formatarPreco(pedido.total)}</td>
                    <td><span className={`badge ${coresPorSituacao[pedido.idSituacao] ?? 'text-bg-secondary'}`}>{pedido.descricaoSituacao}</span></td>
                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <select className="form-select form-select-sm" value={valorSelecionado} aria-label={`Situação do pedido ${pedido.id}`} onChange={(evento) => setSelecionados({ ...selecionados, [pedido.id]: evento.target.value })}>
                          {situacoes.map((situacao) => <option key={situacao.id} value={situacao.id}>{situacao.descricao}</option>)}
                        </select>
                        <button type="button" className="btn btn-sm btn-primary" disabled={!alterado || salvandoId === pedido.id} onClick={() => salvarSituacao(pedido)}>
                          {salvandoId === pedido.id ? 'Salvando...' : 'Salvar'}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
