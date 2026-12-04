// Renda Clara - servidor simples com Express + SQLite
const express = require('express');
const path = require('path');
const Database = require('better-sqlite3');

const app = express();
const PORTA = 3000;

// ---------- Banco de dados ----------
// O arquivo do banco fica em database/renda_clara.db (é criado sozinho)
const db = new Database(path.join(__dirname, 'database', 'renda_clara.db'));

// Cria as tabelas se ainda não existirem
db.exec(`
  CREATE TABLE IF NOT EXISTS usuario (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT
  );
  CREATE TABLE IF NOT EXISTS movimentacao (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    descricao TEXT NOT NULL,
    valor REAL NOT NULL,
    tipo TEXT NOT NULL,
    data TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS parcela (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    descricao TEXT NOT NULL,
    valor REAL NOT NULL,
    quantidade INTEGER NOT NULL,
    vencimento TEXT
  );
  CREATE TABLE IF NOT EXISTS contato (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL,
    mensagem TEXT NOT NULL
  );
`);

// Usuário padrão (só um, para demonstração - sem login)
if (db.prepare('SELECT COUNT(*) AS total FROM usuario').get().total === 0) {
  db.prepare('INSERT INTO usuario (nome, email) VALUES (?, ?)')
    .run('Usuário Padrão', 'usuario@rendaclara.com');
}

// ---------- Configuração ----------
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ---------- Páginas ----------
const paginas = {
  '/': 'index.html',
  '/servicos': 'servicos.html',
  '/painel': 'painel.html',
  '/localizacao': 'localizacao.html',
  '/contato': 'contato.html',
  '/banco': 'banco.html'
};
for (const rota in paginas) {
  app.get(rota, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', paginas[rota]));
  });
}

// ---------- API: movimentações ----------
app.get('/api/movimentacoes', (req, res) => {
  const lista = db.prepare('SELECT * FROM movimentacao ORDER BY data DESC, id DESC').all();
  res.json(lista);
});

app.post('/api/movimentacoes', (req, res) => {
  const { descricao, valor, tipo, data } = req.body;
  const valorNum = Number(valor);
  if (!descricao || !(valorNum > 0) || !['receita', 'despesa'].includes(tipo) || !data) {
    return res.status(400).json({ erro: 'Preencha todos os campos corretamente.' });
  }
  const r = db.prepare('INSERT INTO movimentacao (descricao, valor, tipo, data) VALUES (?, ?, ?, ?)')
    .run(descricao, valorNum, tipo, data);
  res.status(201).json({ id: r.lastInsertRowid, descricao, valor: valorNum, tipo, data });
});

app.delete('/api/movimentacoes/:id', (req, res) => {
  db.prepare('DELETE FROM movimentacao WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// ---------- API: parcelas ----------
app.get('/api/parcelas', (req, res) => {
  res.json(db.prepare('SELECT * FROM parcela ORDER BY id DESC').all());
});

app.post('/api/parcelas', (req, res) => {
  const { descricao, valor, quantidade, vencimento } = req.body;
  const valorNum = Number(valor);
  const qtdNum = parseInt(quantidade, 10);
  if (!descricao || !(valorNum > 0) || !(qtdNum > 0) || !vencimento) {
    return res.status(400).json({ erro: 'Preencha todos os campos corretamente.' });
  }
  const r = db.prepare('INSERT INTO parcela (descricao, valor, quantidade, vencimento) VALUES (?, ?, ?, ?)')
    .run(descricao, valorNum, qtdNum, vencimento);
  res.status(201).json({ id: r.lastInsertRowid });
});

// ---------- API: contato ----------
app.post('/api/contatos', (req, res) => {
  const { nome, email, mensagem } = req.body;
  if (!nome || !email || !mensagem) {
    return res.status(400).json({ erro: 'Preencha todos os campos.' });
  }
  const r = db.prepare('INSERT INTO contato (nome, email, mensagem) VALUES (?, ?, ?)')
    .run(nome, email, mensagem);
  res.status(201).json({ id: r.lastInsertRowid });
});

// ---------- API: ver o banco (usada na página /banco para a demonstração) ----------
app.get('/api/banco', (req, res) => {
  res.json({
    usuario: db.prepare('SELECT * FROM usuario').all(),
    movimentacao: db.prepare('SELECT * FROM movimentacao ORDER BY id').all(),
    parcela: db.prepare('SELECT * FROM parcela ORDER BY id').all(),
    contato: db.prepare('SELECT * FROM contato ORDER BY id').all()
  });
});

app.listen(PORTA, () => {
  console.log('Renda Clara rodando em http://localhost:' + PORTA);
});
