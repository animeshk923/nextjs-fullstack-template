# Monorepo Setup Guide

This is a **Next.js + pnpm + Turborepo monorepo template** ready for full-stack development with shared packages.

## What's Inside

```
apps/
  web/            # Next.js 16 (App Router, React 19, Tailwind CSS 4)
packages/
  config/         # Env validation with Zod
  types/          # Shared TypeScript types
```

## Prerequisites

- Node.js 20+ (LTS recommended)
- pnpm 9+ (`npm install -g pnpm`)

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url> my-project
cd my-project
pnpm install
```

### 2. Environment Setup

```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Run Development Server

```bash
# Run all apps in parallel
pnpm dev

# Or run specific app
pnpm dev:web
```

Visit [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
pnpm build
```

## Project Structure

### Apps (`apps/`)

Each app is independently deployable:

- **web**: Next.js frontend (pages, components, route handlers)
- _(planned)_ **api**: Standalone backend (Fastify/Express/Hono)

### Packages (`packages/`)

Shared code consumed by apps:

- **@campus-vault/config**: Runtime env validation (Zod schemas)
- **@campus-vault/types**: Shared TypeScript interfaces/enums
- _(planned)_ **@campus-vault/core**: Business logic services
- _(planned)_ **@campus-vault/db**: Database client (Prisma/Drizzle)
- _(planned)_ **@campus-vault/ui**: React component library
- _(planned)_ **@campus-vault/auth**: Auth utilities

### Configuration Files

- `pnpm-workspace.yaml`: Declares workspace packages
- `turbo.json`: Task pipeline & caching config
- `tsconfig.json`: Root TypeScript config (extended by apps/packages)
- `.env.example`: Template environment variables

## Adding a New Package

### 1. Create Directory

```bash
mkdir -p packages/my-package/src
```

### 2. Add package.json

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

### 3. Create Entry Point

```bash
echo "export const hello = 'world';" > packages/my-package/src/index.ts
```

### 4. Use in Apps

```ts
import { hello } from "@campus-vault/my-package";
```

## Adding a New App

### 1. Scaffold App

```bash
cd apps
pnpm create next-app api --typescript --tailwind --app --turbo
```

### 2. Update package.json

```json
{
  "name": "api",
  "private": true,
  "scripts": {
    "dev": "next dev --port 4000",
    "build": "next build",
    "start": "next start --port 4000"
  }
}
```

### 3. Add to Root Scripts (optional)

```json
{
  "scripts": {
    "dev:api": "pnpm --filter api dev"
  }
}
```

## Path Aliases

Root `tsconfig.json` defines global aliases:

```json
{
  "paths": {
    "@campus-vault/config": ["packages/config/src/env.ts"],
    "@campus-vault/types": ["packages/types/src/index.ts"],
    "@/*": ["apps/web/*"]
  }
}
```

Apps can override with local `tsconfig.json`:

```json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## Scripts Reference

| Command                     | Action                              |
| --------------------------- | ----------------------------------- |
| `pnpm dev`                  | Run all apps in dev mode (parallel) |
| `pnpm dev:web`              | Run only web app                    |
| `pnpm build`                | Build all apps & packages           |
| `pnpm lint`                 | Lint workspace                      |
| `pnpm test`                 | Run tests (when added)              |
| `pnpm --filter <pkg> <cmd>` | Run command in specific package     |

## Environment Variables

### Setup

1. Copy `.env.example` → `.env`
2. Add values for your environment
3. Import via `@campus-vault/config`:

```ts
import { env } from "@campus-vault/config";

console.log(env.NODE_ENV);
```

### Adding New Variables

1. Update `packages/config/src/env.ts`:

```ts
const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]),
  DATABASE_URL: z.string().url(), // ← Add this
});
```

2. Update `.env.example`:

```bash
DATABASE_URL=postgresql://user:pass@localhost:5432/db
```

3. Use in code:

```ts
import { env } from "@campus-vault/config";
const client = new PrismaClient({
  datasources: { db: { url: env.DATABASE_URL } },
});
```

## Turborepo Features

### Caching

Turbo caches task outputs (builds, tests) locally. Repeat runs are instant if inputs haven't changed.

### Filtering

```bash
# Build only web and its dependencies
pnpm turbo build --filter=web

# Run tests for changed packages since last commit
pnpm turbo test --filter=...[HEAD^]
```

### Remote Caching (Optional)

Enable Vercel Remote Cache for shared CI/team caching:

```bash
pnpm dlx turbo login
pnpm dlx turbo link
```

## Database Integration (Example: Prisma)

### 1. Add DB Package

```bash
mkdir -p packages/db/prisma
cd packages/db
pnpm init
pnpm add prisma @prisma/client
```

### 2. Initialize Prisma

```bash
cd packages/db
pnpx prisma init
```

### 3. Update `packages/db/package.json`

```json
{
  "name": "@campus-vault/db",
  "version": "0.0.1",
  "private": true,
  "main": "src/index.ts",
  "exports": {
    ".": "./src/index.ts",
    "./client": "./src/client.ts"
  },
  "scripts": {
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:studio": "prisma studio"
  },
  "dependencies": {
    "@prisma/client": "^5"
  },
  "devDependencies": {
    "prisma": "^5"
  }
}
```

### 4. Export Client

```ts
// packages/db/src/client.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

```ts
// packages/db/src/index.ts
export { prisma } from "./client";
export * from "@prisma/client";
```

### 5. Use in Apps

```ts
import { prisma } from "@campus-vault/db/client";

const users = await prisma.user.findMany();
```

### 6. Update Turbo Pipeline

```json
{
  "pipeline": {
    "db:generate": {
      "cache": false
    },
    "build": {
      "dependsOn": ["^build", "^db:generate"]
    }
  }
}
```

## Testing Setup (Example: Vitest)

### 1. Install

```bash
pnpm add -Dw vitest @vitest/ui
```

### 2. Add Root Config

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
  },
});
```

### 3. Add Script

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui"
  }
}
```

### 4. Write Tests

```ts
// packages/core/src/user.test.ts
import { describe, it, expect } from "vitest";
import { validateEmail } from "./user";

describe("validateEmail", () => {
  it("should accept valid emails", () => {
    expect(validateEmail("user@example.com")).toBe(true);
  });
});
```

## Deployment

### Vercel (Next.js apps)

1. Connect repo to Vercel
2. Set root directory: `apps/web`
3. Framework: Next.js
4. Build command: `cd ../.. && pnpm turbo build --filter=web`
5. Output directory: `.next`

### Docker (all apps)

```dockerfile
# Dockerfile.web
FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate

FROM base AS deps
WORKDIR /app
COPY pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json ./apps/web/
COPY packages/*/package.json ./packages/
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm turbo build --filter=web

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/apps/web/.next ./apps/web/.next
COPY --from=builder /app/apps/web/public ./apps/web/public
COPY --from=builder /app/apps/web/package.json ./apps/web/
COPY --from=deps /app/node_modules ./node_modules
EXPOSE 3000
CMD ["pnpm", "--filter", "web", "start"]
```

## Troubleshooting

### Module Not Found (Workspace Package)

**Symptom**: `Cannot find module '@campus-vault/config'`

**Fix**:

```bash
# Re-install to link workspaces
pnpm install

# Verify paths in tsconfig.json
# Ensure baseUrl: "." is set
```

### Turbo Cache Issues

**Symptom**: Stale builds despite code changes

**Fix**:

```bash
# Clear cache
rm -rf .turbo node_modules/.cache

# Force rebuild
pnpm turbo build --force
```

### TypeScript Errors in Packages

**Symptom**: Types not updating after package changes

**Fix**:

```bash
# Restart TS server in VSCode
# Cmd+Shift+P → "TypeScript: Restart TS Server"

# Or rebuild workspace
pnpm build
```

## Best Practices

### 1. Keep Packages Framework-Agnostic

Packages (core, db, auth) should NOT import Next.js, React, or framework-specific code. This lets you reuse them across web/api/worker.

**Bad**:

```ts
// packages/core/src/user.ts
import { cookies } from "next/headers"; // ❌
```

**Good**:

```ts
// packages/core/src/user.ts
export function createUser(email: string) {
  /* pure logic */
}
```

### 2. Use Barrel Exports Sparingly

Avoid re-exporting everything from `index.ts`. Be explicit to avoid circular deps and tree-shaking issues.

**Bad**:

```ts
// packages/types/src/index.ts
export * from "./user";
export * from "./course";
export * from "./vault";
```

**Good**:

```ts
// packages/types/src/index.ts
export type { User, UserRole } from "./user";
export type { Course } from "./course";
```

### 3. Version Shared Dependencies

Use exact versions for frameworks/runtimes in root `devDependencies` to avoid version drift.

### 4. Lint Package Boundaries

Consider `eslint-plugin-import` rules to prevent apps importing from packages' internals:

```js
// .eslintrc.js
rules: {
  "import/no-restricted-paths": [
    "error",
    {
      zones: [
        {
          target: "./apps/**",
          from: "./packages/**/src/**",
          except: ["./packages/*/src/index.ts"],
        },
      ],
    },
  ],
}
```

## Next Steps

1. **Add Database**: Follow [Database Integration](#database-integration-example-prisma)
2. **Add Auth**: Create `packages/auth` with NextAuth.js or similar
3. **Add UI Library**: Create `packages/ui` with Storybook
4. **Add API App**: Create `apps/api` for standalone backend
5. **Setup CI/CD**: Add GitHub Actions / GitLab CI with Turbo cache

## Resources

- [Turborepo Docs](https://turbo.build/repo/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Next.js Docs](https://nextjs.org/docs)
- [Zod](https://zod.dev)

---

**Template maintained by**: [Your Name]
**License**: MIT
