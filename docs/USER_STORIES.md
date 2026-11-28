# Histórias de usuário — módulo de compras

## Objetivo da sprint

Permitir que o cliente compre jogos e acompanhe seus pedidos, enquanto o administrador gerencia pedidos, gêneros e o catálogo.

Período planejado: 20/11 a 29/11.

## C01 — Cadastro de cliente

Como visitante, quero criar uma conta de cliente, para iniciar compras no RetroGames.

Critérios de aceite: campos obrigatórios e válidos retornam `400/3`; e-mail duplicado retorna `409/106`; o cadastro cria perfil Cliente e inicia a sessão com `201`.

## C02 — Menu do cliente

Como cliente logado, quero ver no menu o Carrinho e Meus pedidos, para chegar rápido à minha compra e aos meus pedidos.

Critérios de aceite: com sessão de cliente, o menu mostra Carrinho (com a quantidade de itens) e Meus pedidos; o cliente não vê o menu Administração; sem sessão, o menu mostra Entrar.

## C03 — Carrinho

Como cliente, quero adicionar, alterar e remover jogos do carrinho, para revisar minha compra antes de finalizá-la.

Critérios de aceite: o carrinho fica no navegador (localStorage) e a API não o conhece; jogo esgotado não pode ser adicionado; a quantidade de cada jogo vai de 1 a 10, sem passar do estoque; o carrinho exibe preço, subtotal e total; carrinho vazio mostra mensagem e link para o catálogo.

## C04 — Finalização da compra

Como cliente, quero finalizar meu carrinho, para registrar um pedido.

Critérios de aceite: sem sessão retorna `401/4`; a compra aceita de 1 a 10 itens; jogo inativo retorna `400/110`; estoque insuficiente retorna `409/111`; o preço pago é o preço do banco; o pedido é criado como Pendente, com data UTC, dentro de uma transação.

## C05 — Meus pedidos

Como cliente, quero consultar meus pedidos, para acompanhar minhas compras.

Critérios de aceite: sem sessão retorna `401/4`; a lista contém somente pedidos do cliente autenticado, do mais recente para o mais antigo; o cliente pode abrir o detalhe de um pedido próprio.

## C06 — Detalhe do pedido

Como cliente ou administrador, quero visualizar o detalhe de um pedido, para conferir itens, valores e situação.

Critérios de aceite: o dono e o administrador podem consultar; outro cliente recebe `403/113`; pedido inexistente retorna `404/109`; o detalhe mostra data UTC, situação, total e itens com preço pago.

## C07 — Gestão de pedidos

Como administrador, quero listar e alterar a situação dos pedidos, para acompanhar o atendimento das compras.

Critérios de aceite: acesso sem sessão retorna `401/4`; usuário sem perfil administrador retorna `403/5`; a lista pode filtrar por situação; pedido inexistente retorna `404/109`; situação inexistente retorna `404/112`.

## C08 — Manutenção de gêneros

Como administrador, quero cadastrar, alterar e excluir gêneros, para manter o catálogo organizado.

Critérios de aceite: validação inválida retorna `400/3`; nome duplicado retorna `409/107`; gênero inexistente retorna `404/105`; gênero associado a jogos não pode ser excluído e retorna `409/108`.

## Organização da sprint

| Coluna | Regra |
| --- | --- |
| A fazer | Cartões ainda não iniciados |
| Em andamento | Cartões com trabalho ativo |
| Concluído | Código, revisão e verificação realizados |

Responsabilidades: Pessoa 1 — banco, models, repositories e C04/C05; Pessoa 2 — API C01, C06, C07 e C08; Pessoa 3 — testes; Pessoa 4 — front do cliente C01, C02, C03, C04 e C05; Pessoa 5 — front administrativo C06, C07, C08, identidade visual e documentação.
