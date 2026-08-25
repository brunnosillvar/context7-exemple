# Better Auth + GitHub + SQLite (demo)

Demo simples em Next.js (App Router) com login via GitHub usando [Better Auth](https://www.better-auth.com), persistido em SQLite local.

## Como rodar

### 1. Crie um GitHub OAuth App

Em https://github.com/settings/developers → **New OAuth App**:

- **Homepage URL**: `http://localhost:3000`
- **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`

Copie o `Client ID` e gere um `Client Secret`.

### 2. Configure as variáveis de ambiente

Copie `.env.example` para `.env.local` (já existe um `.env.local` com um `BETTER_AUTH_SECRET` gerado) e preencha:

```
GITHUB_CLIENT_ID=seu-client-id
GITHUB_CLIENT_SECRET=seu-client-secret
```

### 3. Instale, gere o banco e rode

```bash
npm install
npx auth@latest migrate
npm run dev
```

Abra http://localhost:3000. Clique em **Entrar com GitHub** para logar; a Home mostra "Logado como &lt;nome&gt;" e um botão **Sair** para encerrar a sessão.

## Estrutura

- [lib/auth.ts](lib/auth.ts) — instância do Better Auth (SQLite via `better-sqlite3` + provider GitHub)
- [lib/auth-client.ts](lib/auth-client.ts) — auth client usado no browser
- [app/api/auth/[...all]/route.ts](app/api/auth/%5B...all%5D/route.ts) — route handler catch-all do Better Auth
- [app/page.tsx](app/page.tsx) — Home ("Hello World") que lê a sessão no servidor
- [components/SignInButton.tsx](components/SignInButton.tsx) / [components/SignOutButton.tsx](components/SignOutButton.tsx) — ações de login/logout
- `better-auth.sqlite` — banco local (gerado pelo `migrate`, ignorado no git)
