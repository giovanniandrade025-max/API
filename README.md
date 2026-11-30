# Delivery Lanchonete — API própria com banco de dados

**Disciplina:** Programação Web <br>
**Integrantes:** Giovanni Ramos Andrade (2026004465) e Raquel Negreiros Rodrigues Duda (2026005810) <br>
**Tema:** Delivery de lanchonete (cardápio e pedidos) <br>
**Banco:** SQLite

## Justificativa do banco
Os dados são organizados em tabelas que se relacionam (cada pedido aponta para um produto do cardápio), então escolhemos um banco relacional. Para esse projeto não encontramos limitações ao usar esse tipo de banco de dados.
**Modelagem:** duas tabelas, `produtos` (id, nome, preco) e `pedidos` (id, cliente, telefone, endereco, produto_id, quantidade, status). 

## Como rodar
Precisa da versão 22.16 em diante do Node.js
```bash
npm install        # instala o express e o cors
npm run banco      # cria o banco (banco.db) ou reseta as tabelas
npm start          # sobe o servidor
```
Depois abra no navegador: **http://localhost:3000**

## Rotas
| Verbo | Rota | O que faz |
|---|---|---|
| GET | `/api/pedidos` | Lista os pedidos |
| POST | `/api/pedidos` | Cadastra um pedido |
| PUT | `/api/pedidos/:id` | Altera um pedido |
| DELETE | `/api/pedidos/:id` | Exclui um pedido |
| GET | `/api/produtos` | Lista o cardápio (preenche o campo "Pedido" da página) |

Campos obrigatórios do pedido: `cliente`, `telefone`, `endereco`, `produto_id`, `quantidade`. Se algum faltar, o servidor responde com erro 400 e uma mensagem do erro.

## Uso de IA
1. Utilizamos IA para ajudar na criação do banco de dados.
2. IA utilizada para deixar o site responsivo.
3. Inteligência artificial usada para entender como relacionar o banco de dados ao servidor.
4. Estudar o funcionamento do CORS.

## Bibliotecas e referências
Express, cors e o módulo `node:sqlite`, que já vem no Node. <br>
Tutorial de flexbox usado no CSS: https://css-tricks.com/snippets/css/a-guide-to-flexbox/ <br>
Tutorial de como usar o SQLite: https://youtu.be/gERiFoFvFAE?is=FSlBH6G3lOqDihzf <br>
Tutorial de como iniciar um servidor com Express: https://youtu.be/YW-al0D_RGI?is=KmdFQMbcJZGVFkD9 <br>
