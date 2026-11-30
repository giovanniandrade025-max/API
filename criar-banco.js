// Cria o arquivo banco.db executando o banco.sql
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('banco.db');
db.exec(fs.readFileSync('banco.sql', 'utf8'));
console.log('Banco criado com sucesso!');
db.close();
