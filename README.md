# RetroGames

Loja web de jogos retrô usados, desenvolvida ao longo do curso de Gestão do Ciclo de Vida da Aplicação (UNIFAL-MG). O projeto foi construído em sprints semanais, e este repositório registra a evolução a cada aula.

O projeto tem dois módulos: **Catálogo e Administração** (Aulas 1 a 9) e **Compras** (desafio em grupo, histórias C01 a C08).

Quadro da sprint: https://github.com/users/aredesog/projects/3

## O que foi feito

### Módulo de Catálogo e Administração

- [x] Estrutura da solução (.NET) e do front-end (React)
- [x] Banco de dados MySQL: tabelas de plataforma, gênero, jogo, condição, perfil e usuário
- [x] Camada Repository (acesso a dados com ADO.NET)
- [x] Camada Service (regras de negócio, catálogo de erros e composição com LINQ)
- [x] API com envelope de resposta, validação com FluentValidation e tratamento global de erros
- [x] Autenticação e autorização do perfil Administrador (sessão por cookie HttpOnly e SameSite=Strict)
- [x] Manutenção de plataformas (incluir, consultar, alterar e excluir)
- [x] Consulta de gêneros e de condições de jogo
- [x] Manutenção de jogos, com associação a gêneros e exclusão lógica
- [x] Catálogo público com busca, filtros por plataforma e gênero e paginação
- [x] Página de detalhe do jogo
- [x] Front-end de login, rotas protegidas e telas de administração
- [x] Testes unitários dos services com xUnit e Moq

### Módulo de Compras

- [x] C01 — Cadastro de cliente, com senha em hash e sessão iniciada
- [x] C02 — Menu do cliente com Carrinho e Meus pedidos
- [x] C03 — Carrinho no navegador (localStorage), com quantidade de 1 a 10
- [x] C04 — Finalização da compra em transação, com preço do banco e baixa de estoque
- [x] C05 — Meus pedidos
- [x] C06 — Detalhe do pedido (cliente só vê o próprio pedido)
- [x] C07 — Gestão de pedidos pelo administrador, com filtro e troca de situação
- [x] C08 — Manutenção de gêneros
- [x] Testes do PedidoService, do GeneroService e do cadastro de cliente

Histórias e critérios de aceite: `docs/USER_STORIES.md`. Endpoints, códigos de erro e rastreabilidade: `docs/ESPECIFICACAO-COMPRAS.md`.

## Stack

| Camada | Tecnologia |
| --- | --- |
| API | .NET 10, ASP.NET Core (controllers) |
| Acesso a dados | ADO.NET com MySqlConnector |
| Banco de dados | MySQL 8 |
| Validação | FluentValidation |
| Testes | xUnit + Moq |
| Front-end | React + Vite, Bootstrap, React Router, Axios |

## Arquitetura

O back-end segue arquitetura em camadas:

```
Controller → Service → Repository → MySQL
```

- **Controller:** recebe a requisição, chama o Service e devolve a resposta com o status HTTP.
- **Validator:** valida o formato da entrada (obrigatório, tamanho, faixa).
- **Service:** aplica as regras de negócio, controla as transações e combina dados de várias tabelas com LINQ.
- **Repository:** executa o SQL parametrizado, uma tabela por consulta.

Todas as respostas da API usam o mesmo formato:

```json
{ "responseCode": 0, "data": { }, "errorMessage": null }
```

Erros de regra de negócio usam códigos próprios (por exemplo, 111 para estoque insuficiente), listados em `BusinessErrors`.

## Como executar

Pré-requisitos: .NET SDK 10, Node.js 22 LTS ou superior e MySQL 8.

1. Criar o banco rodando, nesta ordem, os scripts da pasta `database/`: `01_criar_tabelas.sql`, `02_dados_exemplo.sql` e `04_modulo_compras.sql`. Os scripts `03_consultas_e_testes.sql` e `04_consultas_compras.sql` são só de conferência.
2. Copiar `.env.example` para `.env` na raiz e preencher o usuário e a senha do MySQL e o e-mail e a senha do administrador inicial. O `.env` não é versionado.
3. Rodar a API: `dotnet run` em `RetroGames.WebApi` (porta 5080, Swagger em `/swagger`). Na primeira execução, o administrador inicial é criado com os dados do `.env`.
4. Rodar o front-end: `npm install` e `npm run dev` em `retrogames.web` (porta 5173). O Vite repassa as chamadas `/api` para a porta 5080.
5. Rodar os testes: `dotnet test` na raiz.

## Equipe

Pedro Ferreira, Guilherme Aredes, Diego, Francisco Toro e Carlos Eduardo.
