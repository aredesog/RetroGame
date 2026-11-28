# Especificação do módulo de compras

## Acessos e endpoints

| Método | Rota | Acesso | História |
| --- | --- | --- | --- |
| POST | `/api/Autenticacao/cadastrar` | Público | C01 |
| POST | `/api/Pedido` | Cliente logado | C04 |
| GET | `/api/Pedido/meus` | Cliente logado | C05 |
| GET | `/api/Pedido/{id}` | Dono ou administrador | C06 |
| GET | `/api/Pedido?idSituacao=` | Administrador | C07 |
| PUT | `/api/Pedido/{id}/situacao` | Administrador | C07 |
| GET | `/api/SituacaoPedido` | Administrador | C07 |
| GET | `/api/Genero` | Público | C08 |
| GET | `/api/Genero/{id}` | Público | C08 |
| POST | `/api/Genero` | Administrador | C08 |
| PUT | `/api/Genero/{id}` | Administrador | C08 |
| DELETE | `/api/Genero/{id}` | Administrador | C08 |

Todas as respostas usam o envelope `{ responseCode, data, errorMessage }`. Exclusões respondem `200` com envelope.

## Persistência

O módulo acrescenta as tabelas `tb_pedido`, `tb_item_pedido` e `tb_situacao_pedido`. O pedido guarda o usuário, a data UTC, a situação e o total. Cada item guarda o jogo, a quantidade e o preço pago no momento da compra.

## Regras e códigos de negócio

| Código | Regra |
| --- | --- |
| 105 | Gênero não encontrado |
| 106 | E-mail já cadastrado |
| 107 | Nome de gênero duplicado |
| 108 | Gênero possui jogos |
| 109 | Pedido não encontrado |
| 110 | Jogo inativo no carrinho |
| 111 | Estoque insuficiente |
| 112 | Situação de pedido não encontrada |
| 113 | Usuário não tem acesso ao pedido |

## Rastreabilidade

Testes unitários com xUnit e Moq em `RetroGames.WebApi.UnitTests/Services`. C02 e C03 são só do front (o carrinho não passa pela API) e foram verificados manualmente no navegador, em 360 px e 1366 px.

| História | Endpoints/classes principais | Regras | Testes |
| --- | --- | --- | --- |
| C01 | `AutenticacaoController`, `AutenticacaoService`, `Cadastro.jsx` | 106 | `AutenticacaoServiceTests`: `Cadastrar_EmailJaCadastrado_LancaEmailJaCadastrado`, `Cadastrar_RepositorioLancaRegistroDuplicado_LancaEmailJaCadastrado`, `Cadastrar_Valido_GravaClienteAtivoComSenhaEmHash` |
| C02 | `Layout.jsx` | menu sem Administração para o cliente | Verificação manual |
| C03 | `CarrinhoProvider`, `useCarrinho`, `Carrinho.jsx` | quantidade de 1 a 10, sem passar do estoque | Verificação manual |
| C04 | `PedidoController`, `PedidoService`, `PedidoRepository` | 110, 111, preço do banco, transação | `PedidoServiceTests`: `Inserir_JogoInexistente_LancaJogoIndisponivel`, `Inserir_JogoInativo_LancaJogoIndisponivel`, `Inserir_EstoqueInsuficiente_LancaEstoqueInsuficiente`, `Inserir_PedidoValido_CalculaTotalComPrecoDoBanco`, `Inserir_PedidoValido_GravaPendenteComDataUtc`, `Inserir_PedidoValido_UsaUsuarioLogado`, `Inserir_PedidoValido_GravaPrecoUnitarioDoBanco`, `Inserir_PedidoValido_BaixaEstoque` |
| C05 | `PedidoController`, `MeusPedidos.jsx` | só pedidos do usuário logado | `PedidoServiceTests`: `ListarMeus_ComPedidos_ConsultaSoOUsuarioLogado` |
| C06 | `PedidoController`, `DetalhePedido.jsx` | 109, 113 | `PedidoServiceTests`: `BuscarPorId_Inexistente_LancaPedidoNaoEncontrado`, `BuscarPorId_PedidoDeOutroCliente_LancaPedidoDeOutroUsuario`, `BuscarPorId_AdministradorPedidoDeOutro_DevolvePedido` |
| C07 | `PedidoController`, `SituacaoPedidoController`, `Pedidos.jsx` | 109, 112 | `PedidoServiceTests`: `AlterarSituacao_PedidoInexistente_LancaPedidoNaoEncontrado`, `AlterarSituacao_SituacaoInexistente_LancaSituacaoNaoEncontrada`, `AlterarSituacao_Valida_Grava` |
| C08 | `GeneroController`, `GeneroService`, `Genero.jsx` | 105, 107, 108 | `GeneroServiceTests`: `Listar_RepositorioComRegistros_DevolveRegistros`, `Inserir_NomeJaCadastrado_LancaGeneroNomeDuplicado`, `Inserir_RepositorioLancaRegistroDuplicado_LancaGeneroNomeDuplicado`, `Inserir_NomeLivre_DevolveGeneroComId`, `Alterar_MantendoProprioNome_Grava`, `Alterar_Inexistente_LancaGeneroNaoEncontrado`, `Excluir_GeneroComJogos_LancaGeneroPossuiJogos`, `Excluir_GeneroSemJogos_Exclui` |
