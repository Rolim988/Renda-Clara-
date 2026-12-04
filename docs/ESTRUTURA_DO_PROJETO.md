# Estrutura do projeto

```text
renda-clara/
├── public/             arquivos que o navegador baixa
│   ├── css/style.css   visual do site (verde, cards brancos, responsivo)
│   ├── js/script.js    lógica das páginas (formulários, totais, tabelas)
│   └── imagens/        (vazia, reservada para imagens)
├── views/              as páginas HTML
│   ├── index.html        Home
│   ├── servicos.html     Serviços
│   ├── painel.html       Painel Financeiro (+ parcelas)
│   ├── localizacao.html  Localização
│   ├── contato.html      Fale Conosco
│   └── banco.html        mostra o conteúdo do banco (usada no vídeo)
├── database/
│   └── renda_clara.db  banco SQLite (criado automaticamente)
├── docs/               documentação em .md
├── server.js           servidor Express + conexão com o SQLite + rotas da API
├── package.json        lista de bibliotecas (express e better-sqlite3)
└── README.md
```

## Rotas da API (em `server.js`)

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/movimentacoes` | lista as movimentações |
| POST | `/api/movimentacoes` | cadastra uma movimentação |
| DELETE | `/api/movimentacoes/:id` | exclui uma movimentação |
| GET | `/api/parcelas` | lista as parcelas |
| POST | `/api/parcelas` | cadastra uma parcela |
| POST | `/api/contatos` | salva mensagem do Fale Conosco |
| GET | `/api/banco` | devolve todas as tabelas (usada na página `/banco`) |

## Ordem sugerida para mostrar o código no vídeo

1. Pastas do projeto (acima).
2. Um arquivo de página, por exemplo `views/painel.html`.
3. `public/css/style.css`.
4. `public/js/script.js` — função que soma receitas/despesas e calcula o saldo.
5. `server.js` — conexão com o banco e uma rota `INSERT`/`SELECT`.
