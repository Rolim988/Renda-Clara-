# Como funciona o banco de dados

## O que é SQLite?

É um banco de dados que vive dentro de **um único arquivo**: `database/renda_clara.db`.
Não precisa instalar servidor nenhum. O Node.js (pela biblioteca `better-sqlite3`) abre esse arquivo e lê/grava nele.

## O caminho dos dados

```text
Formulário (navegador)  →  script.js (fetch)  →  server.js (rota da API)  →  SQLite (.db)
```

1. A pessoa preenche o formulário no **Painel Financeiro** e clica em *Cadastrar movimentação*.
2. O `public/js/script.js` envia os dados para o servidor (`POST /api/movimentacoes`).
3. O `server.js` recebe e grava no banco com um `INSERT`.
4. O painel pede a lista de volta (`GET /api/movimentacoes`) e mostra na tabela.
5. Os totais são calculados no JavaScript: **saldo = receitas − despesas**.

Como está salvo no arquivo `.db`, os dados continuam lá mesmo depois de atualizar a página ou reiniciar o servidor.

## Tabelas

| Tabela | Para que serve | Colunas |
|---|---|---|
| `usuario` | Um usuário padrão (não tem login) | id, nome, email |
| `movimentacao` | Receitas e despesas | id, descricao, valor, tipo (`receita` ou `despesa`), data |
| `parcela` | Compras parceladas | id, descricao, valor, quantidade, vencimento |
| `contato` | Mensagens do Fale Conosco | id, nome, email, mensagem |

## Exemplo

Cadastrar "Salário, 2000, Receita" executa no servidor:

```sql
INSERT INTO movimentacao (descricao, valor, tipo, data)
VALUES ('Salário', 2000, 'receita', '2026-12-02');
```

Para somar as entradas, a lógica equivalente em SQL seria:

```sql
SELECT SUM(valor) FROM movimentacao WHERE tipo = 'receita';
```

## Onde está o código do banco?

Tudo no `server.js`:

- **Conexão e criação das tabelas:** início do arquivo (`new Database(...)` e `CREATE TABLE IF NOT EXISTS`).
- **Gravar:** `db.prepare('INSERT ...').run(...)` dentro de cada rota `POST`.
- **Ler:** `db.prepare('SELECT ...').all()` dentro de cada rota `GET`.
- **Apagar:** `DELETE` na rota `DELETE /api/movimentacoes/:id`.

## Como mostrar que os dados chegaram ao banco (para o vídeo)

**Opção 1 – Página `/banco` (mais fácil):** depois de cadastrar, clique em *Ver dados salvos no banco de dados* no painel (ou abra `http://localhost:3000/banco`). A página mostra as tabelas direto do arquivo `.db`.

**Opção 2 – DB Browser for SQLite (programa gráfico, mais "profissional" no vídeo):**
1. Baixe em https://sqlitebrowser.org (grátis).
2. *Abrir banco de dados* → escolha `database/renda_clara.db`.
3. Aba *Navegar dados* → escolha a tabela `movimentacao`.
4. Se cadastrar algo novo no site, clique em *Atualizar* (F5) no programa.

**Opção 3 – Extensão "SQLite Viewer" no VS Code:** clique no arquivo `.db` e ele abre como tabela.

## Perguntas que o professor pode fazer

- **Por que SQLite?** É simples, não precisa de servidor e serve bem para um projeto pequeno.
- **Os dados somem se fechar o site?** Não, ficam gravados no arquivo `.db`.
- **Onde é calculado o saldo?** No JavaScript do navegador (`script.js`), somando receitas e subtraindo despesas.
- **Tem login?** Não. Existe só um usuário padrão para demonstração.
