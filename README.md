> [!NOTE]
> Change branches for different templates

# Full-Stack Next.js Monorepo Template

A production-ready, enterprise-grade pnpm monorepo template for full-stack Next.js applications with complete backend, database, authentication, testing, and CI/CD.

## 🚀 What's Inside

This monorepo uses [pnpm workspaces](https://pnpm.io/workspaces) and [Turborepo](https://turbo.build/repo) to manage multiple apps and shared packages with optimal caching and parallel execution.

### Apps and Packages

```
apps/
  web/              # Next.js 16 frontend (App Router, Turbopack, Tailwind CSS v4)
  api/              # Express REST API backend

packages/
  db/               # Prisma database layer with models, migrations, and seed
  core/             # Business logic services (User, Course, etc.)
  auth/             # JWT-based authentication with session management
  ui/               # Shared React component library (Button, Card, Input, etc.)
  config/           # Runtime env validation with Zod
  types/            # Shared TypeScript types/interfaces
```

### Tech Stack

- **Frontend:** Next.js 16 (App Router, React 19, Turbopack)
- **Backend:** Express.js with TypeScript
- **Database:** PostgreSQL + Prisma ORM
- **Authentication:** JWT with Jose + bcryptjs
- **Styling:** Tailwind CSS v4 + CVA (Class Variance Authority)
- **Testing:** Vitest (unit/integration) + Playwright (E2E)
- **CI/CD:** GitHub Actions
- **Containerization:** Docker + Docker Compose
- **Build Tool:** Turborepo (orchestration & caching)
- **Language:** TypeScript 5
- **Package Manager:** pnpm 10
- **Validation:** Zod

## 📦 Quick Start

### 1. Prerequisites

- Node.js 20+ and pnpm 10+
- Docker and Docker Compose (for local database)
- PostgreSQL (or use Docker)

### 2. Install dependencies

```bash
pnpm install
```

### 3. Setup environment

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 4. Start PostgreSQL with Docker

```bash
pnpm docker:up
```

### 5. Setup database

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push

# Seed with sample data
pnpm db:seed
```

### 6. Run development servers

```bash
# Run all apps (web + api)
pnpm dev

# Or run individually
pnpm dev:web  # Frontend on http://localhost:3000
pnpm dev:api  # Backend on http://localhost:4000
```

## 📜 Available Scripts

### Development

| Command          | Description                  |
| ---------------- | ---------------------------- |
| `pnpm dev`       | Start all apps in parallel   |
| `pnpm dev:web`   | Start Next.js frontend only  |
| `pnpm dev:api`   | Start Express API only       |
| `pnpm build`     | Build all apps and packages  |
| `pnpm lint`      | Lint all workspaces          |
| `pnpm format`    | Format code with Prettier    |
| `pnpm typecheck` | Run TypeScript type checking |

### Database

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `pnpm db:generate` | Generate Prisma client         |
| `pnpm db:push`     | Push schema to database (dev)  |
| `pnpm db:migrate`  | Create and run migrations      |
| `pnpm db:studio`   | Open Prisma Studio GUI         |
| `pnpm db:seed`     | Seed database with sample data |

### Testing

| Command               | Description                    |
| --------------------- | ------------------------------ |
| `pnpm test`           | Run all unit tests with Vitest |
| `pnpm test:watch`     | Run tests in watch mode        |
| `pnpm test:coverage`  | Generate coverage report       |
| `pnpm test:e2e`       | Run E2E tests with Playwright  |
| `pnpm test:e2e:ui`    | Run E2E tests with UI          |
| `pnpm test:e2e:debug` | Debug E2E tests                |

### Docker

| Command               | Description               |
| --------------------- | ------------------------- |
| `pnpm docker:up`      | Start all Docker services |
| `pnpm docker:down`    | Stop all Docker services  |
| `pnpm docker:build`   | Build Docker images       |
| `pnpm docker:logs`    | View Docker logs          |
| `pnpm docker:restart` | Restart Docker services   |

## 📁 Project Structure

```
.
├── apps/
│   ├── web/                        # Next.js frontend application
│   │   ├── app/                    # App Router pages and layouts
│   │   ├── public/                 # Static assets
│   │   ├── package.json
│   │   ├── next.config.ts
│   │   ├── tsconfig.json
│   │   └── postcss.config.mjs
│   │
│   └── api/                        # Express REST API backend
│       ├── src/
│       │   ├── server.ts          # Express server entry
│       │   ├── routes/            # API route handlers
│       │   └── middleware/        # Express middleware
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   ├── db/                         # Database layer
│   │   ├── prisma/
│   │   │   ├── schema.prisma      # Prisma schema (models)
│   │   │   └── seed.ts            # Database seeding script
│   │   ├── src/
│   │   │   ├── client.ts          # Prisma client singleton
│   │   │   └── index.ts           # Exports
│   │   └── package.json
│   │
│   ├── core/                       # Business logic layer
│   │   ├── src/
│   │   │   ├── user/              # User domain logic
│   │   │   │   ├── user.service.ts
│   │   │   │   ├── user.schema.ts
│   │   │   │   └── index.ts
│   │   │   ├── course/            # Course domain logic
│   │   │   ├── errors/            # Custom error classes
│   │   │   └── index.ts
│   │   ├── tests/                 # Unit tests
│   │   └── package.json
│   │
│   ├── auth/                       # Authentication utilities
│   │   ├── src/
│   │   │   ├── session.ts         # JWT session management
│   │   │   ├── password.ts        # Password hashing
│   │   │   ├── middleware.ts      # Auth middleware
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── ui/                         # Shared React components
│   │   ├── src/
│   │   │   ├── components/        # Button, Card, Input, etc.
│   │   │   ├── lib/               # Utilities (cn helper)
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── config/                     # Environment configuration
│   │   ├── src/
│   │   │   └── env.ts             # Zod-based env validation
│   │   └── package.json
│   │
│   └── types/                      # Shared TypeScript types
│       ├── src/
│       │   └── index.ts
│       └── package.json
│
├── tests/
│   └── e2e/                        # Playwright E2E tests
│       └── home.spec.ts
│
├── .github/
│   └── workflows/                  # GitHub Actions CI/CD
│       ├── ci.yml                 # Lint, test, build
│       └── deploy.yml             # Deployment workflow
│
├── docker-compose.yml              # Local development services
├── vitest.config.ts               # Vitest configuration
├── playwright.config.ts           # Playwright configuration
├── pnpm-workspace.yaml            # pnpm workspace config
├── turbo.json                     # Turborepo pipeline config
├── tsconfig.json                  # Root TypeScript config
├── package.json                   # Root package with workspace scripts
└── .env.example                   # Environment variable template
```

## 🔧 Package Details

### `@campus-vault/db` - Database Layer

Prisma-based database package with models, migrations, and utilities.

**Models:**

- User (with roles: STUDENT, INSTRUCTOR, ADMIN)
- Session
- Course
- Enrollment
- Post
- Comment
- Tag

**Usage:**

```ts
import { prisma } from "@campus-vault/db/client";
import type { User } from "@campus-vault/db";

const users = await prisma.user.findMany();
```

### `@campus-vault/core` - Business Logic

Domain-driven business logic services with validation.

**Services:**

- `UserService` - User CRUD operations
- `CourseService` - Course management

**Usage:**

```ts
import { userService } from "@campus-vault/core/user";
import { CreateUserSchema } from "@campus-vault/core/user";

const user = await userService.create({
  email: "student@campus.edu",
  name: "John Doe",
  password: "secure123",
  passwordHash: await hashPassword("secure123"),
  role: "STUDENT",
});
```

### `@campus-vault/auth` - Authentication

JWT-based authentication with session management.

**Features:**

- JWT token generation and verification
- Password hashing with bcryptjs
- Session middleware for Express/Next.js
- Role-based access control

**Usage:**

```ts
import { createSession, verifySession, hashPassword } from "@campus-vault/auth";

// Create session
const token = await createSession({
  userId: user.id,
  email: user.email,
  role: user.role,
  sessionId: "session-id",
});

// Verify session
const session = await verifySession(token);
```

### `@campus-vault/ui` - Component Library

Tailwind-based React component library with CVA variants.

**Components:**

- `Button` - Multiple variants (default, destructive, outline, ghost, link)
- `Card` - Card container with header, content, footer
- `Input` - Styled form input

**Usage:**

```tsx
import { Button, Card, Input } from '@campus-vault/ui';

<Button variant="default" size="lg">Click me</Button>
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>
```

### `@campus-vault/config` - Environment Config

Zod-based runtime environment validation.

**Usage:**

```ts
import { env } from "@campus-vault/config";

console.log(env.NODE_ENV);
console.log(env.DATABASE_URL);
```

## 🎯 Path Aliases

Configured in root `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@campus-vault/config": ["packages/config/src/env.ts"],
      "@campus-vault/types": ["packages/types/src/index.ts"],
      "@campus-vault/db": ["packages/db/src/index.ts"],
      "@campus-vault/db/client": ["packages/db/src/client.ts"],
      "@campus-vault/auth": ["packages/auth/src/index.ts"],
      "@campus-vault/core": ["packages/core/src/index.ts"],
      "@campus-vault/ui": ["packages/ui/src/index.ts"],
      "@/*": ["apps/web/*"]
    }
  }
}
```

## 🔐 Environment Variables

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Required variables:
   - `DATABASE_URL` - PostgreSQL connection string
   - `AUTH_SECRET` - JWT signing key (min 32 chars)
   - `NODE_ENV` - Environment mode

3. See `.env.example` for full list and descriptions

## 🧪 Testing

### Unit & Integration Tests (Vitest)

Run tests for business logic packages:

```bash
# Run all tests
pnpm test

# Watch mode
pnpm test:watch

# With coverage
pnpm test:coverage

# Test specific package
pnpm --filter @campus-vault/core test
```

### E2E Tests (Playwright)

Test the full application flow:

```bash
# Run E2E tests
pnpm test:e2e

# With UI mode
pnpm test:e2e:ui

# Debug mode
pnpm test:e2e:debug

# Generate test report
npx playwright show-report
```

## 🐳 Docker & Local Development

### Using Docker Compose

The `docker-compose.yml` includes:

- PostgreSQL database
- Redis (optional, for caching)
- Adminer (database GUI)

```bash
# Start all services
pnpm docker:up

# View logs
pnpm docker:logs

# Stop services
pnpm docker:down

# Rebuild images
pnpm docker:build
```

Access services:

- **PostgreSQL**: `localhost:5432`
- **Adminer**: `http://localhost:8080`
- **Redis**: `localhost:6379`

## 🚀 Deployment

### Vercel (Frontend - Next.js)

1. Push code to GitHub
2. Import repository to Vercel
3. Configure:
   - **Root Directory**: `apps/web`
   - **Build Command**: `cd ../.. && pnpm build --filter=web`
   - **Output Directory**: `apps/web/.next`
4. Add environment variables
5. Deploy!

### Railway/Render (Backend - API)

1. Connect your GitHub repository
2. Configure:
   - **Root Directory**: `apps/api`
   - **Build Command**: `cd ../.. && pnpm install && pnpm build --filter=api`
   - **Start Command**: `pnpm --filter api start`
3. Add environment variables
4. Deploy!

### Docker Production Deployment

Build and push Docker images:

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Push to registry
docker-compose -f docker-compose.prod.yml push

# Deploy on server
docker-compose -f docker-compose.prod.yml up -d
```

## 📊 CI/CD Pipeline

GitHub Actions workflows are configured for:

### Continuous Integration (`.github/workflows/ci.yml`)

- **Triggers**: Push to `main`, pull requests
- **Jobs**:
  - Install dependencies
  - Lint all packages
  - Type-check with TypeScript
  - Run unit tests with coverage
  - Run E2E tests
  - Build all apps

### Continuous Deployment (`.github/workflows/deploy.yml`)

- **Triggers**: Push to `main` (after CI passes)
- **Jobs**:
  - Deploy web app to Vercel
  - Deploy API to production server
  - Run database migrations

## 🔧 Configuration Files

### `pnpm-workspace.yaml`

Defines workspace packages for pnpm.

### `turbo.json`

Configures Turborepo task pipelines and caching.

### `tsconfig.json`

Root TypeScript configuration with path aliases.

### `vitest.config.ts`

Vitest test runner configuration.

### `playwright.config.ts`

Playwright E2E test configuration.

### `docker-compose.yml`

Local development services (database, redis, etc.).

## ➕ Adding New Packages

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

## 📝 Conventions & Best Practices

| File Type       | Pattern           | Description            |
| --------------- | ----------------- | ---------------------- |
| Services        | `*.service.ts`    | Business logic layer   |
| Controllers     | `*.controller.ts` | API route handlers     |
| Validation      | `*.schema.ts`     | Zod validation schemas |
| Models/Entities | `*.model.ts`      | Database models        |
| Mappers/DTOs    | `*.mapper.ts`     | Data transformation    |
| Tests           | `*.test.ts`       | Unit/integration tests |
| E2E Tests       | `*.spec.ts`       | Playwright E2E tests   |

### Code Organization

- Keep business logic in `packages/core`
- Database access only through `packages/db`
- Authentication logic in `packages/auth`
- Shared UI in `packages/ui`
- API routes in `apps/api/src/routes`
- Frontend pages in `apps/web/app`

### Dependency Rules

```
apps/web → packages/ui, packages/auth, packages/core, packages/config
apps/api → packages/core, packages/db, packages/auth, packages/config
packages/core → packages/db
packages/auth → (no internal dependencies)
packages/ui → (no internal dependencies)
packages/db → (no internal dependencies)
```

## ⚡ Performance & Optimization

### Turborepo Caching

Turborepo caches task outputs locally and remotely:

- **Local cache**: `.turbo/` (gitignored)
- **Remote cache**: Vercel, or self-hosted

Enable remote caching:

```bash
npx turbo login
npx turbo link
```

Clear cache:

```bash
pnpm clean
```

### Bundle Analysis (Next.js)

```bash
pnpm --filter web build
# Check .next/analyze for bundle reports
```

## 🔒 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong `AUTH_SECRET` (32+ characters)
   - Rotate secrets regularly

2. **Authentication**
   - Passwords hashed with bcryptjs (10 rounds)
   - JWT tokens signed with HS256
   - Session expiry enforced

3. **Database**
   - Use parameterized queries (Prisma handles this)
   - Enable SSL in production
   - Regular backups

4. **API**
   - CORS configured per environment
   - Helmet.js for security headers
   - Rate limiting (add as needed)

## 🛠️ Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
pnpm docker:logs

# Regenerate Prisma client
pnpm db:generate

# Reset database (development only!)
pnpm db:push --force-reset
```

### Build Errors

```bash
# Clear all caches and node_modules
pnpm clean

# Reinstall dependencies
pnpm install

# Rebuild
pnpm build
```

### Type Errors

```bash
# Run type checking
pnpm typecheck

# Generate Prisma types
pnpm db:generate
```

## 🎓 Use as Template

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

## 🎓 Use as Template

This repository is a complete, production-ready template for full-stack monorepo projects.

### Option 1: Use GitHub Template

1. Click **"Use this template"** button on GitHub
2. Create your new repository
3. Clone and start building:
   ```bash
   git clone <your-new-repo>
   cd <your-new-repo>
   pnpm install
   cp .env.example .env
   pnpm docker:up
   pnpm db:push
   pnpm db:seed
   pnpm dev
   ```

### Option 2: Manual Clone

```bash
git clone <this-repo-url> my-new-project
cd my-new-project
rm -rf .git
git init
git add .
git commit -m "Initial commit from template"
pnpm install
```

### Option 3: degit (Clean Copy)

```bash
npx degit <owner>/<repo> my-new-project
cd my-new-project
pnpm install
cp .env.example .env
git init && git add . && git commit -m "Initial commit"
```

## 📚 Learn More

### Documentation

- 📖 **[Getting Started Guide](GETTING_STARTED.md)** - Step-by-step setup checklist
- 🏗️ **[Architecture Overview](ARCHITECTURE.md)** - System design and patterns
- 📝 **[SETUP.md](SETUP.md)** - Detailed setup instructions

### Official Docs

- [Next.js Documentation](https://nextjs.org/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)

### Related Resources

- [shadcn/ui](https://ui.shadcn.com/) - More UI components
- [Class Variance Authority](https://cva.style/docs) - Component variants
- [Jose JWT](https://github.com/panva/jose) - JWT utilities
- [Zod](https://zod.dev/) - Schema validation

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - feel free to use this template for any project!

---

**Built with ❤️ for the developer community**

Ready to build your next full-stack application? Fork this template and start shipping! 🚀
