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

| História | Endpoints/classes principais | Regras | Testes |
| --- | --- | --- | --- |
| C01 | `AutenticacaoController`, `AutenticacaoService` | 106 | `AutenticacaoServiceTests`, testes de controller |
| C02 | `CarrinhoProvider`, `useCarrinho` | limites de quantidade e estoque | testes do fluxo do carrinho |
| C03 | `Carrinho.jsx` | exibição de totais | testes do frontend |
| C04 | `PedidoController`, `PedidoService`, `PedidoRepository` | 110, 111 | `PedidoServiceTests` |
| C05 | `PedidoController`, `MeusPedidos.jsx` | autenticação | `PedidoServiceTests` |
| C06 | `PedidoController`, `DetalhePedido.jsx` | 109, 113 | `PedidoServiceTests` |
| C07 | `PedidoController`, `SituacaoPedidoController`, `Pedidos.jsx` | 109, 112 | testes de situação e controller |
| C08 | `GeneroController`, `GeneroService`, `Genero.jsx` | 105, 107, 108 | `GeneroServiceTests` |

Os nomes dos testes devem ser atualizados pela Pessoa 3 quando a suíte final for consolidada.
