# Next.js Monorepo Template

A production-ready pnpm monorepo template for full-stack Next.js applications with Turborepo, TypeScript, and Tailwind CSS.

## What's Inside

This monorepo uses [pnpm workspaces](https://pnpm.io/workspaces) and [Turborepo](https://turbo.build/repo) to manage multiple apps and shared packages.

### Apps and Packages

```
apps/
  web/              # Next.js 16 frontend (App Router, Turbopack, Tailwind CSS v4)

packages/
  config/           # Runtime env validation with Zod
  types/            # Shared TypeScript types/interfaces
```

**Planned additions:**

- `packages/core` — Business/domain logic services
- `packages/db` — Database layer (Prisma/Drizzle + repositories)
- `packages/ui` — Shared React component library
- `packages/auth` — Auth/session helpers
- `apps/api` — Standalone backend service (optional)

### Tech Stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Build Tool:** Turbopack (dev), Turborepo (orchestration)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript 5
- **Package Manager:** pnpm 10
- **Validation:** Zod
- **Linting:** ESLint 9 (Next.js config)

## Quick Start

### 1. Install dependencies

```bash
pnpm install
```

### 2. Run development server

```bash
# Run the web app
pnpm dev:web

# Or run all apps in parallel
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
pnpm build
```

## Available Scripts

| Command        | Description                            |
| -------------- | -------------------------------------- |
| `pnpm dev`     | Start all apps in parallel (via Turbo) |
| `pnpm dev:web` | Start only the web app                 |
| `pnpm build`   | Build all apps and packages            |
| `pnpm lint`    | Lint all workspaces                    |
| `pnpm test`    | Run tests across workspaces            |

## Project Structure

```
.
├── apps/
│   └── web/                    # Next.js application
│       ├── app/                # App Router pages
│       ├── public/             # Static assets
│       ├── package.json
│       ├── next.config.ts
│       ├── tsconfig.json
│       └── tailwind.config.ts
│
├── packages/
│   ├── config/                 # Environment config
│   │   ├── src/
│   │   │   └── env.ts         # Zod-based env validation
│   │   └── package.json
│   │
│   └── types/                  # Shared types
│       ├── src/
│       │   └── index.ts
│       └── package.json
│
├── pnpm-workspace.yaml         # pnpm workspace config
├── turbo.json                  # Turborepo pipeline config
├── tsconfig.json               # Root TypeScript config
├── package.json                # Root package with workspace scripts
└── .env.example                # Environment variable template
```

## Path Aliases

Configured in root `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@campus-vault/config": ["packages/config/src/env.ts"],
      "@campus-vault/types": ["packages/types/src/index.ts"],
      "@/*": ["apps/web/*"]
    }
  }
}
```

## Environment Variables

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Add your environment variables (see `packages/config/src/env.ts` for validation schema)

3. Never commit `.env` (already in `.gitignore`)

## Adding New Packages

### 1. Create package structure

```bash
mkdir -p packages/my-package/src
cd packages/my-package
```

### 2. Add `package.json`

```json
{
  "name": "@campus-vault/my-package",
  "version": "0.0.1",
  "private": true,
  "main": "src/index.ts",
  "types": "src/index.ts",
  "exports": {
    ".": "./src/index.ts"
  }
}
```

### 3. Install from workspace

```bash
# In apps/web/package.json, add:
pnpm --filter web add @campus-vault/my-package@workspace:*
```

## Conventions

| File Type       | Pattern           |
| --------------- | ----------------- |
| Services        | `*.service.ts`    |
| Controllers     | `*.controller.ts` |
| Validation      | `*.schema.ts`     |
| Models/Entities | `*.model.ts`      |
| Mappers/DTOs    | `*.mapper.ts`     |

## Turborepo Caching

Turborepo caches task outputs to speed up builds:

- **Local cache:** `.turbo/` (gitignored)
- **Remote cache:** Configure via Vercel or self-hosted

To clear cache:

```bash
rm -rf .turbo
```

## Deployment

### Vercel (Recommended)

1. Import your repo to Vercel
2. Set root directory to `apps/web`
3. Vercel auto-detects Next.js and pnpm
4. Add environment variables in Vercel dashboard

### Docker

```dockerfile
# Example Dockerfile for apps/web
FROM node:20-alpine AS base
RUN corepack enable

FROM base AS deps
WORKDIR /app
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
COPY apps/web/package.json ./apps/web/
COPY packages/config/package.json ./packages/config/
COPY packages/types/package.json ./packages/types/
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build --filter=web

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/apps/web/.next ./apps/web/.next
COPY --from=builder /app/apps/web/public ./apps/web/public
COPY --from=builder /app/apps/web/package.json ./apps/web/
EXPOSE 3000
CMD ["pnpm", "--filter", "web", "start"]
```

## Use as Template

### Option 1: GitHub Template

Click "Use this template" on GitHub to create a new repo.

### Option 2: Clone and Reinitialize

```bash
git clone <this-repo-url> my-new-project
cd my-new-project
rm -rf .git
git init
git add .
git commit -m "Initial commit from template"
```

### Option 3: degit

```bash
npx degit <repo-owner>/<repo-name> my-new-project
cd my-new-project
git init
pnpm install
```

## What's Next?

- [ ] Add database layer (`packages/db` with Prisma/Drizzle)
- [ ] Create UI component library (`packages/ui` with Storybook)
- [ ] Add authentication (`packages/auth`)
- [ ] Set up testing (Vitest, Playwright)
- [ ] Add CI/CD (GitHub Actions)
- [ ] Configure remote Turborepo cache

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Tailwind CSS](https://tailwindcss.com/docs)

## License

MIT
