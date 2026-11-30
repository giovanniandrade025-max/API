# Delivery Lanchonete — API própria com banco de dados

**Disciplina:** Programação Web — Sistemas de Informação
**Integrantes:** Giovanni Ramos Andrade e Raquel
**Tema:** Delivery de lanchonete (cardápio e pedidos)
**Banco:** SQLite

## Justificativa do banco
Os dados são organizados em tabelas que se relacionam (cada pedido aponta para um produto do cardápio), então escolhemos um banco relacional. O SQLite foi escolhido por ser simples: o banco é um arquivo, sem servidor para instalar.
**Modelagem:** duas tabelas, `produtos` (id, nome, preco) e `pedidos` (id, cliente, telefone, endereco, produto_id, quantidade, status). O total do pedido não é guardado: é calculado na consulta (preço × quantidade).


## Como rodar
Requisito: Node.js 22.13 ou superior.

```bash
cd API             # Caso a pasta selecionada a pasta da API (projeto)
npm install        # instala o express e o cors
npm run banco      # cria o banco (banco.db)
npm start          # sobe o servidor
```
Depois abra no navegador: **http://localhost:3000**

> `npm run banco` apaga e recria as tabelas. Rode só quando quiser começar do zero.

## Rotas
| Verbo | Rota | O que faz |
|---|---|---|
| GET | `/api/pedidos` | Lista os pedidos |
| POST | `/api/pedidos` | Cadastra um pedido |
| PUT | `/api/pedidos/:id` | Altera um pedido |
| DELETE | `/api/pedidos/:id` | Exclui um pedido |
| GET | `/api/produtos` | Lista o cardápio (preenche o campo "Pedido" da página) |

Campos obrigatórios do pedido: `cliente`, `telefone`, `endereco`, `produto_id`, `quantidade`. Se algum faltar, o servidor responde com erro 400 e uma mensagem em JSON.

## Uso de IA
_(declarar aqui onde e como a IA foi usada — por exemplo: o código do servidor e do banco de dados foi gerado com apoio do Claude e revisado pelo grupo)_

## Bibliotecas
express, cors e o módulo `node:sqlite`, que já vem no Node.
Tutorial de flexbox usado no CSS: https://css-tricks.com/snippets/css/a-guide-to-flexbox/
