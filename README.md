# Projeto SENAI-SESI

## Estrutura do projeto

```txt
Projeto_SENAI-SESI/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
├── package.json
└── README.md
```

## Como rodar o projeto

Primeiro, instale as dependências:

```bash
npm install
```

Depois, crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000

DB_USER=seu_usuario
DB_HOST=localhost
DB_NAME=seu_banco
DB_PASSWORD=sua_senha
DB_PORT=5432
```

Rodar o backend:

> Não precisa criar as `tables`, o `database.js` já vai fazer isso.

```bash
npm run backend
```

O backend vai rodar em: `http://localhost:3000`

Rodar o frontend:
Em outro terminal:

```bash
npm run dev
```

## Publicar o frontend na Vercel

Na Vercel, use a raiz do repositório como diretório do projeto. O Vite já
define o comando de build (`npm run build`) e o diretório de saída (`dist`).

O frontend usa `https://apihub-roan.vercel.app` como API padrão. Para apontar
para outra API, configure a variável de ambiente:

```env
VITE_API_URL=https://sua-api.exemplo.com
```

`VITE_API_URL` deve ser a URL pública do backend, sem uma barra (`/`) no final.
Sem essa variável, tanto o desenvolvimento quanto a publicação usam a API
padrão acima. Para desenvolvimento com backend local, defina
`VITE_API_URL=http://localhost:3000`.

O backend pode ser publicado separadamente na Vercel usando `backend` como
diretório raiz do projeto; a configuração está em `backend/vercel.json`.
Configure nesse projeto as variáveis `DB_*`, `JWT_SECRET` e as credenciais de
acesso. O CORS reflete a origem da requisição, portanto `FRONTEND_URL` não é
necessária. O frontend continua sendo publicado como projeto estático separado
a partir da raiz do repositório.

Rotas da API:

```
GET /
GET /api

POST /api/auth/login

GET /api/questoes
GET /api/questoes/:id

GET /api/questoes?q=texto
GET /api/questoes?id=1

GET /api/questoes?nivel=base
GET /api/questoes?nivel=intermediario
GET /api/questoes?nivel=avancado

GET /api/questoes?ano=2024
GET /api/questoes/anos
GET /api/questoes/ids

GET /api/questoes?q=texto&id=1&nivel=base&ano=2024

GET /api/questoes/primeiroSelect
GET /api/questoes/segundoSelect/:chave
GET /api/questoes/terceiroSelect

GET /api/questoes/topico/:topicoid

POST /api/questoes
PUT /api/questoes/:id
DELETE /api/questoes/:id
```

O login existe em `POST /api/auth/login` (e não em `POST /login`).

Observacao: a rota `/api/pesquisa` foi removida. As buscas agora ficam na
propria rota `/api/questoes`.

## Pesquisa com ou sem acento

A pesquisa foi feita para aceitar palavras com acento ou sem acento.
