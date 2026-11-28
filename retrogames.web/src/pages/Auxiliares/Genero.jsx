import { useEffect, useState } from 'react'
import { obterErrosDosCampos, obterMensagemErro } from '../../api/erros'
import { generoApi } from '../../api/servicos'
import { Carregando, EstadoVazio, MensagemErro } from '../../components/MensagensEstado'

const formularioVazio = { nome: '' }

export default function Genero() {
  const [generos, setGeneros] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erroLista, setErroLista] = useState(null)
  const [erroOperacao, setErroOperacao] = useState(null)
  const [errosCampos, setErrosCampos] = useState({})
  const [dados, setDados] = useState(formularioVazio)
  const [idEdicao, setIdEdicao] = useState(null)
  const [ocupado, setOcupado] = useState(false)

  async function carregar() {
    setCarregando(true)
    setErroLista(null)
    try {
      setGeneros(await generoApi.listar())
    } catch (falha) {
      setErroLista(obterMensagemErro(falha))
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  function definirEdicao(genero) {
    setIdEdicao(genero?.id ?? null)
    setDados(genero ? { nome: genero.nome } : formularioVazio)
    setErrosCampos({})
    setErroOperacao(null)
  }

  async function salvar(evento) {
    evento.preventDefault()
    setOcupado(true)
    setErroOperacao(null)
    setErrosCampos({})

    try {
      if (idEdicao === null) await generoApi.inserir(dados)
      else await generoApi.alterar(idEdicao, dados)
      definirEdicao(null)
      await carregar()
    } catch (falha) {
      const mensagens = obterErrosDosCampos(falha)
      setErrosCampos(mensagens)
      if (Object.keys(mensagens).length === 0) setErroOperacao(obterMensagemErro(falha))
    } finally {
      setOcupado(false)
    }
  }

  async function excluir(genero) {
    if (!window.confirm(`Excluir o gênero "${genero.nome}"?`)) return

    setOcupado(true)
    setErroOperacao(null)
    try {
      await generoApi.excluir(genero.id)
      if (idEdicao === genero.id) definirEdicao(null)
      await carregar()
    } catch (falha) {
      setErroOperacao(obterMensagemErro(falha))
    } finally {
      setOcupado(false)
    }
  }

  return (
    <>
      <h1>Gêneros</h1>
      {erroOperacao && <MensagemErro mensagem={erroOperacao} />}
      <form className="mb-4" onSubmit={salvar} noValidate>
        <fieldset disabled={ocupado}>
          <legend className="h5">{idEdicao === null ? 'Novo gênero' : 'Editar gênero'}</legend>
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label" htmlFor="nome-genero">Nome</label>
              <input
                id="nome-genero"
                type="text"
                className={`form-control${errosCampos.nome ? ' is-invalid' : ''}`}
                value={dados.nome}
                onChange={(evento) => setDados({ ...dados, nome: evento.target.value })}
                aria-invalid={Boolean(errosCampos.nome)}
                aria-describedby={errosCampos.nome ? 'nome-genero-erro' : undefined}
              />
              {errosCampos.nome && <div id="nome-genero-erro" className="invalid-feedback">{errosCampos.nome}</div>}
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Salvar</button>
          {idEdicao !== null && (
            <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => definirEdicao(null)}>
              Cancelar
            </button>
          )}
        </fieldset>
      </form>

      {carregando && <Carregando />}
      {erroLista && <MensagemErro mensagem={erroLista} aoTentarNovamente={carregar} />}
      {!carregando && !erroLista && generos.length === 0 && <EstadoVazio titulo="Nenhum gênero cadastrado" />}
      {!carregando && !erroLista && generos.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead><tr><th>Nome</th><th>Ações</th></tr></thead>
            <tbody>
              {generos.map((genero) => (
                <tr key={genero.id}>
                  <td>{genero.nome}</td>
                  <td>
                    <button type="button" className="btn btn-sm btn-outline-primary me-2" disabled={ocupado} onClick={() => definirEdicao(genero)}>
                      Editar
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-danger" disabled={ocupado} onClick={() => excluir(genero)}>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
