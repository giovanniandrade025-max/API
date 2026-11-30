DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS produtos;

-- Tabela Produtos --
CREATE TABLE produtos (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  nome  TEXT NOT NULL,
  preco REAL NOT NULL
);

-- Tabela pedidos feitos por clientes --
CREATE TABLE pedidos (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  cliente    TEXT NOT NULL,
  telefone   TEXT NOT NULL,
  endereco   TEXT NOT NULL,
  produto_id INTEGER NOT NULL REFERENCES produtos(id),
  quantidade INTEGER NOT NULL,
  status     TEXT NOT NULL DEFAULT 'Recebido'
);

INSERT INTO produtos (nome, preco) VALUES
  ('X-Burger', 18.90),
  ('X-Bacon', 22.90),
  ('X-Salada', 17.50),
  ('Hot Dog', 14.00),
  ('Pizza Calabresa', 42.00),
  ('Pizza Mussarela', 38.00),
  ('Coca-Cola 350ml', 6.00),
  ('Suco de Laranja', 9.00),
  ('Água Mineral', 3.50),
  ('Brownie', 16.00);
