import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { obterMensagemErro } from '../../api/erros'
import { pedidoApi } from '../../api/servicos'
import { Carregando, MensagemErro } from '../../components/MensagensEstado'
import useAutenticacao from '../../hooks/useAutenticacao'
import { formatarDataHora, formatarPreco } from '../../lib/formato'

const coresPorSituacao = {
  1: 'text-bg-warning',
  2: 'text-bg-success',
  3: 'text-bg-primary',
  4: 'text-bg-danger',
}

export default function DetalhePedido() {
  const { id } = useParams()
  const { ehAdministrador } = useAutenticacao()
  const localizacao = useLocation()
  const [pedido, setPedido] = useState(null)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    let ignorar = false
    pedidoApi.buscarPorId(id)
      .then((dados) => {
        if (!ignorar) setPedido(dados)
      })
      .catch((falha) => {
        if (!ignorar) {
          const codigo = falha.response?.data?.responseCode
          if (falha.response?.status === 403 || codigo === 113) setErro('Você não tem acesso a este pedido.')
          else if (falha.response?.status === 404 || codigo === 109) setErro('Pedido não encontrado.')
          else setErro(obterMensagemErro(falha))
        }
      })
    return () => { ignorar = true }
  }, [id])

  const voltarPara = localizacao.state?.origemAdmin || ehAdministrador ? '/admin/pedidos' : '/meus-pedidos'

  if (erro) {
    return <><Link to={voltarPara} className="btn btn-link px-0">← Voltar</Link><MensagemErro mensagem={erro} /></>
  }

  if (!pedido) return <Carregando texto="Carregando pedido..." />

  return (
    <>
      <Link to={voltarPara} className="btn btn-link px-0 mb-3">← Voltar</Link>
      <div className="d-flex flex-wrap align-items-baseline gap-2 mb-1">
        <h1 className="h3 mb-0">Pedido #{pedido.id}</h1>
        <span className={`badge ${coresPorSituacao[pedido.idSituacao] ?? 'text-bg-secondary'}`}>{pedido.descricaoSituacao}</span>
      </div>
      <p className="text-muted"><time dateTime={pedido.data}>{formatarDataHora(pedido.data)}</time>{pedido.nomeUsuario && ` · ${pedido.nomeUsuario}`}</p>
      <div className="table-responsive mb-3">
        <table className="table table-striped align-middle">
          <thead><tr><th>Jogo</th><th>Quantidade</th><th>Preço pago</th><th>Subtotal</th></tr></thead>
          <tbody>
            {pedido.itens.map((item) => (
              <tr key={item.idJogo}>
                <td>{item.nomeJogo}</td>
                <td>{item.quantidade}</td>
                <td>{formatarPreco(item.valorUnitario)}</td>
                <td>{formatarPreco(item.valorUnitario * item.quantidade)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-end"><strong className="fs-5">Total: {formatarPreco(pedido.total)}</strong></div>
    </>
  )
}
