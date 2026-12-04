// Renda Clara - JavaScript do site
// Cada bloco só roda se o elemento existir na página.

// Formata número como dinheiro: 2000 -> R$ 2.000,00
function dinheiro(numero) {
  return Number(numero).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Formata data: 2026-12-02 -> 02/12/2026
function formatarData(texto) {
  if (!texto) return '';
  const partes = texto.split('-');
  return partes[2] + '/' + partes[1] + '/' + partes[0];
}

// Mostra uma mensagem na tela (verde = ok, vermelho = erro)
function mostrarMensagem(id, texto, erro) {
  const el = document.getElementById(id);
  el.textContent = texto;
  el.className = erro ? 'mensagem erro' : 'mensagem';
}

// Envia dados para a API (POST)
async function enviar(url, dados) {
  const resposta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });
  return resposta;
}

// ---------- Painel: movimentações ----------
async function carregarMovimentacoes() {
  const resposta = await fetch('/api/movimentacoes');
  const lista = await resposta.json();

  let entradas = 0;
  let despesas = 0;
  const corpo = document.getElementById('tabela-movimentacoes');
  corpo.innerHTML = '';

  for (const m of lista) {
    if (m.tipo === 'receita') entradas += m.valor;
    else despesas += m.valor;

    const linha = document.createElement('tr');
    linha.innerHTML =
      '<td>' + m.descricao + '</td>' +
      '<td>' + (m.tipo === 'receita' ? 'Receita' : 'Despesa') + '</td>' +
      '<td>' + dinheiro(m.valor) + '</td>' +
      '<td>' + formatarData(m.data) + '</td>' +
      '<td><button class="botao botao-pequeno" onclick="excluirMovimentacao(' + m.id + ')">Excluir</button></td>';
    corpo.appendChild(linha);
  }

  if (lista.length === 0) {
    corpo.innerHTML = '<tr><td colspan="5">Nenhuma movimentação cadastrada.</td></tr>';
  }

  // saldo = total de receitas - total de despesas
  document.getElementById('total-entradas').textContent = dinheiro(entradas);
  document.getElementById('total-despesas').textContent = dinheiro(despesas);
  document.getElementById('total-saldo').textContent = dinheiro(entradas - despesas);
}

async function excluirMovimentacao(id) {
  await fetch('/api/movimentacoes/' + id, { method: 'DELETE' });
  carregarMovimentacoes();
}

const formMov = document.getElementById('form-movimentacao');
if (formMov) {
  // data de hoje já preenchida
  document.getElementById('mov-data').value = new Date().toISOString().slice(0, 10);

  formMov.addEventListener('submit', async function (e) {
    e.preventDefault();
    const resposta = await enviar('/api/movimentacoes', {
      descricao: document.getElementById('mov-descricao').value,
      valor: document.getElementById('mov-valor').value,
      tipo: document.getElementById('mov-tipo').value,
      data: document.getElementById('mov-data').value
    });
    if (resposta.ok) {
      formMov.reset();
      document.getElementById('mov-data').value = new Date().toISOString().slice(0, 10);
      mostrarMensagem('msg-movimentacao', 'Movimentação cadastrada!', false);
      carregarMovimentacoes();
    } else {
      mostrarMensagem('msg-movimentacao', 'Preencha todos os campos corretamente.', true);
    }
  });
  carregarMovimentacoes();
}

// ---------- Painel: parcelas ----------
async function carregarParcelas() {
  const resposta = await fetch('/api/parcelas');
  const lista = await resposta.json();
  const corpo = document.getElementById('tabela-parcelas');
  corpo.innerHTML = '';

  for (const p of lista) {
    const linha = document.createElement('tr');
    linha.innerHTML =
      '<td>' + p.descricao + '</td>' +
      '<td>' + dinheiro(p.valor) + '</td>' +
      '<td>' + p.quantidade + 'x</td>' +
      '<td>' + formatarData(p.vencimento) + '</td>';
    corpo.appendChild(linha);
  }
  if (lista.length === 0) {
    corpo.innerHTML = '<tr><td colspan="4">Nenhuma parcela cadastrada.</td></tr>';
  }
}

const formParcela = document.getElementById('form-parcela');
if (formParcela) {
  formParcela.addEventListener('submit', async function (e) {
    e.preventDefault();
    const resposta = await enviar('/api/parcelas', {
      descricao: document.getElementById('par-descricao').value,
      valor: document.getElementById('par-valor').value,
      quantidade: document.getElementById('par-quantidade').value,
      vencimento: document.getElementById('par-vencimento').value
    });
    if (resposta.ok) {
      formParcela.reset();
      mostrarMensagem('msg-parcela', 'Parcela cadastrada!', false);
      carregarParcelas();
    } else {
      mostrarMensagem('msg-parcela', 'Preencha todos os campos corretamente.', true);
    }
  });
  carregarParcelas();
}

// ---------- Fale Conosco ----------
const formContato = document.getElementById('form-contato');
if (formContato) {
  formContato.addEventListener('submit', async function (e) {
    e.preventDefault();
    const resposta = await enviar('/api/contatos', {
      nome: document.getElementById('con-nome').value,
      email: document.getElementById('con-email').value,
      mensagem: document.getElementById('con-mensagem').value
    });
    if (resposta.ok) {
      formContato.reset();
      mostrarMensagem('msg-contato', 'Mensagem enviada com sucesso!', false);
    } else {
      mostrarMensagem('msg-contato', 'Preencha todos os campos.', true);
    }
  });
}

// ---------- Página "Banco de dados" (para a demonstração) ----------
async function carregarBanco() {
  const resposta = await fetch('/api/banco');
  const banco = await resposta.json();

  // Para cada tabela, desenha uma tabela HTML com as linhas do banco
  for (const nome in banco) {
    const linhas = banco[nome];
    const area = document.getElementById('banco-' + nome);
    if (linhas.length === 0) {
      area.innerHTML = '<p>Tabela vazia.</p>';
      continue;
    }
    const colunas = Object.keys(linhas[0]);
    let html = '<table><tr>';
    for (const c of colunas) html += '<th>' + c + '</th>';
    html += '</tr>';
    for (const linha of linhas) {
      html += '<tr>';
      for (const c of colunas) html += '<td>' + linha[c] + '</td>';
      html += '</tr>';
    }
    html += '</table>';
    area.innerHTML = html;
  }
}

if (document.getElementById('banco-usuario')) {
  carregarBanco();
}
