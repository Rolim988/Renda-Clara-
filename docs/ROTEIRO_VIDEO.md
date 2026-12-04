# Roteiro do vídeo (Sprint 3)

Antes de gravar: rode `node server.js` e deixe o banco **vazio** (ou apague `database/renda_clara.db` e reinicie o servidor).

## Parte 1 — Slides
Capa → problema → público-alvo → requisitos (cinco páginas).

## Parte 2 — Código (slide "Estrutura do projeto e banco de dados")
Saia do slide e mostre no editor, nesta ordem:
1. Pastas do projeto
2. `views/painel.html`
3. `public/css/style.css`
4. `public/js/script.js` (cálculo do saldo)
5. `server.js` (conexão com o banco e as consultas)

## Parte 3 — Demonstração no navegador (`http://localhost:3000`)

1. **Home** → clique em cada item do menu.
2. **Serviços** → leia rapidamente os recursos.
3. **Localização** → Guarulhos - SP, funciona online.
4. **Fale Conosco** → nome, e-mail, mensagem → *Enviar mensagem* → aparece "Mensagem enviada com sucesso!".
5. **Painel Financeiro** (cards zerados):
   - Receita: `Salário`, `2000` → Cadastrar.
   - Despesa: `Internet`, `120` → Cadastrar.
   - Mostrar: Entradas R$ 2.000,00 · Despesas R$ 120,00 · Saldo R$ 1.880,00.
   - Parcela: `Geladeira`, valor `400`, `3` parcelas, vencimento qualquer → Cadastrar (ex.: "1200 reais em 3 contas").
   - Atualizar a página (F5) → os dados continuam ali.
6. **Banco de dados** → clique em *Ver dados salvos no banco de dados* (ou abra o DB Browser for SQLite) e diga:
   **"As informações chegaram ao banco."** Mostre as tabelas `movimentacao`, `parcela` e `contato`.

## Parte 4 — Conclusão e agradecimento
Slides finais, com o link do vídeo e do GitHub.

## Dica
Se algo der errado antes de gravar: pare o servidor (Ctrl + C), apague `database/renda_clara.db`, rode `node server.js` de novo. O banco volta vazio.
