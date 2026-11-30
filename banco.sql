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

  INSERT INTO pedidos (cliente, telefone, endereco, produto_id, quantidade, status) VALUES
  ('Ana Souza', '81999990001', 'Rua das Flores, 10', 1, 2, 'Recebido'),
  ('Bruno Lima', '81999990002', 'Av. Brasil, 250', 5, 1, 'Em preparo'),
  ('Carla Dias', '81999990003', 'Rua Verde, 33', 2, 1, 'Saiu para entrega'),
  ('Diego Rocha','81999990004', 'Rua do Sol, 78', 4, 3, 'Entregue'),
  ('Elisa Matos', '81999990005', 'Praça Central, 5', 6, 1, 'Recebido'),
  ('Felipe Costa', '81999990006', 'Rua A, 120', 7, 4, 'Entregue'),
  ('Gabi Nunes', '81999990007', 'Rua B, 45', 3, 2, 'Em preparo'),
  ('Hugo Alves', '81999990008', 'Av. Norte, 900', 10, 2, 'Cancelado'),
  ('Iara Pinto', '81999990009', 'Rua C, 18', 8, 2, 'Recebido'),
  ('João Mendes', '81999990010', 'Rua D, 67', 9, 5, 'Saiu para entrega');
