# Flow Cyber

Flow Cyber é um workspace local para organizar, acompanhar e conectar pesquisas de cibersegurança. A aplicação transforma iniciativas em cards visuais, permite acompanhar o avanço por etapas e relacionar descobertas em mapas mentais.

A ideia central é reunir em um único fluxo:

- **Gestão de pesquisas** em quadros Kanban;
- **Visualização do progresso** por backlog, andamento, revisão e conclusão;
- **Organização por contexto** com múltiplos quadros;
- **Exploração de relações** entre assuntos, evidências e hipóteses em mapas mentais;
- **Anotações pontuais** em notas rápidas no estilo post-it;
- **Registro colaborativo** por comentários e anexos;
- **Busca rápida** e notificações locais sobre alterações.

## Funcionalidades

- Criar, editar, mover e excluir pesquisas;
- Definir responsável, prioridade, prazo e tags;
- Arrastar cards entre as etapas do Kanban;
- Filtrar o Kanban por prioridade, responsável, tag e prazo;
- Criar e alternar entre quadros;
- Criar mapas mentais com nós, conexões, detalhes e diversos mapas por quadro;
- Montar dossiês de estudo a partir de modelos (tema, vulnerabilidade, incidente, phishing), com trilha visual, modo leitura e progresso por cartão;
- Criar notas rápidas no estilo post-it com título, texto e cores;
- Adicionar comentários e anexar arquivos de até 10 MB;
- Baixar e remover anexos;
- Buscar pesquisas por título, descrição, responsável ou tags;
- Receber notificações locais para criação, edição, mudança de status e exclusão.

## Tecnologias

- React 19
- Vite 8
- styled-components
- @dnd-kit
- Express 5
- SQLite 3
- Multer
- dotenv
- CORS

## Requisitos

- Node.js `20.19+` ou `22.12+`
- npm
- Windows, macOS ou Linux

## Como executar

Na raiz do projeto:

```bash
npm install
npm run dev
```

O comando inicia simultaneamente:

- API: `http://localhost:3001`
- Interface web: `http://localhost:5173`

Abra `http://localhost:5173` no navegador.

Para verificar se a API está disponível:

```text
http://localhost:3001/api/health
```

Resposta esperada:

```json
{
  "status": "ok"
}
```

## Configuração

As configurações locais ficam no arquivo `.env`, que não é versionado:

```env
PORT=3001
FRONTEND_URL=http://localhost:5173
```

- `PORT`: porta da API Express;
- `FRONTEND_URL`: origem autorizada pelo CORS para a interface web.

O frontend usa o proxy do Vite para encaminhar requisições `/api` à porta `3001`.

## Login

A API exige login. O usuário único é definido por três variáveis, no `.env` local e nas variáveis de ambiente da Vercel:

- `AUTH_USERNAME`: nome de usuário;
- `AUTH_PASSWORD_HASH`: hash da senha, no formato `salt:hash`;
- `AUTH_SECRET`: texto aleatório que assina a sessão.

Para gerar o hash e o segredo (troque `SUA_SENHA`):

```bash
node -e "const c=require('crypto');const s=c.randomBytes(16).toString('hex');console.log('AUTH_PASSWORD_HASH='+s+':'+c.scryptSync(process.argv[1],s,64).toString('hex'));console.log('AUTH_SECRET='+c.randomBytes(32).toString('hex'))" 'SUA_SENHA'
```

Sem as três variáveis, a API recusa o acesso aos dados. A sessão dura 7 dias.

## Dados locais

Os dados são persistidos automaticamente no SQLite:

- Banco: `data/flow-cyber.sqlite`
- Anexos: `data/uploads/`
- Arquivos temporários do SQLite: `data/flow-cyber.sqlite-shm` e `data/flow-cyber.sqlite-wal`

Na primeira inicialização, a aplicação cria as tabelas necessárias, um quadro principal e uma pesquisa de exemplo.

Os arquivos em `data/` são ignorados pelo Git. Para iniciar com dados vazios, pare a aplicação e remova o banco SQLite e os arquivos de anexos dentro de `data/`. A próxima execução recriará o banco e os dados iniciais.

> Atenção: a exclusão do banco remove permanentemente os quadros, pesquisas, mapas mentais, comentários e referências aos anexos do ambiente local.

## Deploy na Vercel

A aplicação usa uma função serverless para a API e Turso/LibSQL como banco persistente em produção.

Configure as seguintes variáveis no projeto da Vercel:

```env
TURSO_DATABASE_URL=libsql://seu-banco.turso.io
TURSO_AUTH_TOKEN=seu-token
```

O projeto já inclui `vercel.json` e `api/index.js`. O frontend será publicado pelo Vite e as rotas `/api/*` serão encaminhadas para a função Express.

### CI/CD com GitHub Actions

O repositório inclui workflows em `.github/workflows/`:

- `ci.yml`: executa lint e build em pull requests e pushes;
- `deploy.yml`: cria preview em pull requests e produção no push para `main`.

Configure estes secrets no GitHub em **Settings → Secrets and variables → Actions**:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

Configure `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` diretamente nas variáveis de ambiente da Vercel, para Development, Preview e Production.

No Turso, crie o banco e gere um token antes do primeiro deploy:

```bash
turso db create flow-cyber
turso db show flow-cyber
turso db tokens create flow-cyber
```

Depois, conecte o repositório GitHub à Vercel ou mantenha o deploy automatizado pelo workflow. Pushes em `main` acionam validação e deploy de produção; pull requests acionam validação e preview.

## Comandos disponíveis

```bash
npm run dev      # Inicia API e frontend em modo de desenvolvimento
npm run server   # Inicia somente a API com reinicialização automática
npm start        # Inicia somente a API
npm run build    # Gera a versão de produção em dist/
npm run preview  # Serve localmente o build de produção
npm run lint     # Executa a análise de código Oxlint
```

## Estrutura principal

```text
src/
  components/      Interface, quadros, modais e mapas mentais
  hooks/           Estado e integração dos recursos
  services/        Chamadas à API
  styles/          Estilos da interface
  constants/       Configuração das etapas do Kanban
server/
  controllers/     Regras das rotas HTTP
  repositories/    Operações de persistência
  db.js            Inicialização e acesso ao SQLite
  routes.js        Registro dos endpoints
data/              Banco e anexos locais
```

## API

Principais endpoints disponíveis:

| Método | Endpoint | Uso |
| --- | --- | --- |
| `GET` | `/api/health` | Estado da API |
| `GET`, `POST` | `/api/boards` | Listar ou criar quadros |
| `DELETE` | `/api/boards/:id` | Excluir quadro |
| `GET`, `POST` | `/api/researches` | Listar ou criar pesquisas |
| `PATCH` | `/api/researches/:id` | Atualizar pesquisa |
| `DELETE` | `/api/researches/:id` | Excluir pesquisa |
| `GET`, `POST` | `/api/mind-maps/boards/:boardId` | Listar ou criar mapas |
| `PUT`, `DELETE` | `/api/mind-maps/:id` | Salvar ou excluir mapa |
| `GET` | `/api/researches/:researchId/activity` | Consultar comentários e anexos |
| `POST` | `/api/researches/:researchId/comments` | Adicionar comentário |
| `DELETE` | `/api/researches/comments/:commentId` | Remover comentário |
| `POST` | `/api/researches/:researchId/attachments` | Enviar anexo |
| `DELETE` | `/api/researches/attachments/:attachmentId` | Remover anexo |
