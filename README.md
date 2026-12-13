# Projeto SENAI-SESI

Plataforma web para consultar e estudar questões de matemática, com foco em
geometria espacial, vestibulares e ENEM.

## Projeto publicado

Acesse a aplicação: [Projeto SENAI-SESI na Vercel](https://projeto-senai-sesi-39mjceew9-davinunes01001s-projects.vercel.app/login)

## Funcionalidades

- Login com perfis de aluno e professor.
- Pesquisa de questões por enunciado, ID, vestibular, nível e ano; os filtros
  podem ser combinados.
- Visualização de alternativas, respostas corretas e explicações.
- Seleção de questões e geração de PDFs individuais ou em grupo.
- Cadastro, edição e exclusão de questões pela interface de professor.
- Página de ajuda com um guia de uso da plataforma.

## Tecnologias

- **Frontend:** React 19, Vite, CSS Modules e jsPDF.
- **Backend:** Node.js, Express 5 e PostgreSQL (`pg`).
- **Autenticação:** JSON Web Token (JWT).
- **Publicação:** Vercel.

O frontend usa `https://apihub-roan.vercel.app` como API padrão. A URL pode ser
substituída pela variável `VITE_API_URL` no ambiente de publicação.

## Estrutura do projeto

```text
src/
├── assets/                 Imagens e recursos visuais
├── components/             Cabeçalho e componentes compartilhados
├── hooks/                   Autenticação e acesso à API
├── pages/
│   ├── 404/                 Página não encontrada
│   ├── ComoFunciona/        Guia da plataforma
│   ├── Home/                Página inicial
│   ├── Login/               Autenticação
│   └── Questoes/            Pesquisa e gerenciamento de questões
├── services/api.js          Endereço e chamadas da API
├── App.jsx                  Navegação entre páginas
└── main.jsx                 Inicialização do React

backend/
├── config/database.js        Conexão com PostgreSQL
├── controllers/              Regras das operações da API
├── middlewares/              Middleware de autenticação JWT
├── models/                   Consultas e operações no banco
├── routes/                   Rotas Express
├── server.js                 Inicialização do servidor
└── vercel.json               Publicação do backend na Vercel

public/                       Arquivos estáticos
index.html
package.json
vite.config.js
vercel.json
```

## Executar e validar

Os comandos abaixo são executados na raiz do repositório:

```bash
npm install
npm run dev
```

O Vite inicia o frontend, normalmente em `http://localhost:5173`. Para iniciar
a API separadamente, use `npm run backend`; a API requer acesso a um banco
PostgreSQL configurado. O frontend usa a API publicada indicada acima por
padrão.

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do frontend. |
| `npm run backend` | Inicia a API Express. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Abre uma prévia local da versão compilada. |
| `npm run lint` | Executa o ESLint. |

## Rotas da aplicação

| Caminho | Página |
| --- | --- |
| `/` | Página inicial |
| `/login` | Login |
| `/questoes` | Consulta e gerenciamento de questões |
| `/funcionamento` | Guia de uso |

As páginas `/`, `/questoes` e `/funcionamento` exigem uma sessão no navegador.
Após o login, o token e os dados básicos do usuário ficam no `localStorage`.

## API

O backend expõe as rotas abaixo:

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/` ou `/api` | Informações básicas da API. |
| `POST` | `/api/auth/login` | Autentica um usuário e retorna um token JWT. |
| `GET` | `/api/questoes` | Lista questões e aceita filtros combináveis. |
| `GET` | `/api/questoes/:id` | Busca uma questão pelo ID. |
| `GET` | `/api/questoes/anos` | Lista os anos disponíveis. |
| `GET` | `/api/questoes/ids` | Lista os IDs de questões disponíveis. |
| `GET` | `/api/questoes/vestibulares` | Lista vestibulares disponíveis. |
| `GET` | `/api/questoes/primeiroSelect` | Retorna questões da consulta predefinida. |
| `GET` | `/api/questoes/segundoSelect/:chave` | Busca questões pela chave informada. |
| `GET` | `/api/questoes/terceiroSelect` | Retorna questões com dados de tópicos. |
| `GET` | `/api/questoes/topico/:topicoid` | Lista questões por tópico. |
| `POST` | `/api/questoes` | Cria uma questão. |
| `PUT` | `/api/questoes/:id` | Atualiza uma questão. |
| `DELETE` | `/api/questoes/:id` | Exclui uma questão e suas alternativas. |

Filtros de `GET /api/questoes`: `q` (texto), `id`, `vestibular_id`,
`vestibular` (nome), `nivel` e `ano`. A pesquisa textual ignora diferenças de
maiúsculas e acentuação usando a função `unaccent` do PostgreSQL.

## Publicação

- **Frontend:** projeto Vercel com a raiz do repositório como diretório, comando
  de build `npm run build` e diretório de saída `dist`.
- **Backend:** pode ser publicado como um projeto Vercel separado, usando
  `backend` como diretório raiz e a configuração em `backend/vercel.json`.
- O frontend usa a API padrão indicada acima; `VITE_API_URL` permite apontar
  para outra API.

## Observação de segurança

O perfil de professor controla a exibição das ações administrativas na
interface. As rotas atuais de criação, atualização e exclusão de questões não
aplicam o middleware JWT; portanto, a verificação de perfil no frontend não
deve ser considerada proteção de autorização para essas operações.
