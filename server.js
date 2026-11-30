// Servidor da API do Delivery (Express + SQLite)
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const app = express();
app.use(cors());          // libera o acesso de outras portas (CORS)
app.use(express.json());  // permite ler o JSON enviado pelo fetch

// Abre o banco (criado antes com: npm run banco)
if (!fs.existsSync('banco.db')) {
  console.log('Banco não encontrado. Rode primeiro: npm run banco');
  process.exit(1);
}
const db = new DatabaseSync('banco.db');

// Entrega a página web (pasta "produtos")
app.use('/produtos', express.static(path.join(__dirname, 'produtos')));
app.get('/', (req, res) => res.redirect('/produtos/index.html'));

const STATUS = ['Recebido', 'Em preparo', 'Saiu para entrega', 'Entregue', 'Cancelado'];

// Consulta usada para listar: junta o pedido com o produto e calcula o total
const SQL_PEDIDOS = `
  SELECT pedidos.id, pedidos.cliente, pedidos.telefone, pedidos.endereco,
         pedidos.produto_id, produtos.nome AS produto, pedidos.quantidade,
         ROUND(produtos.preco * pedidos.quantidade, 2) AS total, pedidos.status
  FROM pedidos
  JOIN produtos ON produtos.id = pedidos.produto_id`;

// Confere os dados recebidos.
function validar(dados) {
  const obrigatorios = ['cliente', 'telefone', 'endereco', 'produto_id', 'quantidade'];
  const nomesCorretos = {
    clientes: 'Cliente',
    telefone: 'Telefone',
    endereco: 'Endereço',
    produto_id: 'Produto',
    quantidade: 'Quantidade'
  };

  for (const campo of obrigatorios) {
    if (dados[campo] === undefined || dados[campo] === null || String(dados[campo]).trim() === '') {
      return `O campo "${nomesCorretos[campo]}" é obrigatório.`;
    }
  }
  if (!Number.isInteger(Number(dados.quantidade)) || Number(dados.quantidade) < 1) {
    return 'A quantidade deve ser um número inteiro maior que zero';
  }
  const produto = db.prepare('SELECT id FROM produtos WHERE id = ?').get(dados.produto_id);
  if (!produto) {
    return 'Produto não encontrado';
  }
  if (dados.status && !STATUS.includes(dados.status)) {
    return 'Status inválido';
  }
  return null;
}

// GET /api/produtos -> lista o cardápio
app.get('/api/produtos', (req, res) => {
  res.json(db.prepare('SELECT * FROM produtos').all());
});

// GET /api/pedidos -> lista os pedidos
app.get('/api/pedidos', (req, res) => {
  res.json(db.prepare(SQL_PEDIDOS + ' ORDER BY pedidos.id DESC').all());
});

// POST /api/pedidos -> cadastra um pedido
app.post('/api/pedidos', (req, res) => {
  const d = req.body;
  const erro = validar(d);
  if (erro) return res.status(400).json({ erro: erro });

  const resultado = db.prepare(
    'INSERT INTO pedidos (cliente, telefone, endereco, produto_id, quantidade, status) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(d.cliente, String(d.telefone), d.endereco, d.produto_id, d.quantidade, d.status || 'Recebido');

  const novo = db.prepare(SQL_PEDIDOS + ' WHERE pedidos.id = ?').get(resultado.lastInsertRowid);
  res.status(201).json(novo);
});

// PUT /api/pedidos/:id -> altera um pedido
app.put('/api/pedidos/:id', (req, res) => {
  const d = req.body;
  const erro = validar(d);
  if (erro) return res.status(400).json({ erro: erro });

  const resultado = db.prepare(
    'UPDATE pedidos SET cliente = ?, telefone = ?, endereco = ?, produto_id = ?, quantidade = ?, status = ? WHERE id = ?'
  ).run(d.cliente, String(d.telefone), d.endereco, d.produto_id, d.quantidade, d.status || 'Recebido', req.params.id);

  if (resultado.changes === 0) return res.status(404).json({ erro: 'Pedido não encontrado' });
  res.json(db.prepare(SQL_PEDIDOS + ' WHERE pedidos.id = ?').get(req.params.id));
});

// DELETE /api/pedidos/:id -> exclui um pedido
app.delete('/api/pedidos/:id', (req, res) => {
  const resultado = db.prepare('DELETE FROM pedidos WHERE id = ?').run(req.params.id);
  if (resultado.changes === 0) return res.status(404).json({ erro: 'Pedido não encontrado' });
  res.json({ mensagem: 'Pedido excluído' });
});

// Se algo der errado (ex.: JSON quebrado), responde com erro e o servidor continua de pé
app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(400).json({ erro: 'Requisição inválida' });
});

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
