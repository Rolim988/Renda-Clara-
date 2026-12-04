# Renda Clara

Organização financeira simples, em um só lugar.

## Integrantes

- Caio França Rolim Silva — RA 212002026
- Cristian Bellini de Almeida — RA 217442026

## Curso

Engenharia de Software — ENIAC (1º ano) — Projeto de Extensão Web Standards — Sprint 3

## Descrição

O Renda Clara é um projeto acadêmico criado para auxiliar pessoas na organização básica de receitas, despesas e parcelas. O usuário registra tudo manualmente e o painel mostra o total de entradas, o total de despesas e o saldo.

## Tecnologias

- HTML
- CSS
- JavaScript
- Node.js
- Express
- SQLite

## Como executar

Precisa ter o [Node.js](https://nodejs.org) instalado. Dentro da pasta do projeto:

```bash
npm install
node server.js
```

Depois abra no navegador:

```text
http://localhost:3000
```

O arquivo do banco (`database/renda_clara.db`) é criado sozinho na primeira execução.

## Páginas

| Página | Endereço |
|---|---|
| Home | `/` |
| Serviços | `/servicos` |
| Painel Financeiro | `/painel` |
| Localização | `/localizacao` |
| Fale Conosco | `/contato` |
| Ver o banco (usada na demonstração) | `/banco` |

## Documentação

- [Como funciona o banco de dados](docs/BANCO_DE_DADOS.md)
- [Como o projeto está organizado](docs/ESTRUTURA_DO_PROJETO.md)
- [Roteiro do vídeo de demonstração](docs/ROTEIRO_VIDEO.md)
