# Quick Start Guide

This guide will get you up and running with the Campus Vault monorepo in under 5 minutes.

## Prerequisites

- Node.js 20+ installed
- pnpm 10+ installed (`npm install -g pnpm`)
- Docker and Docker Compose installed
- Git installed

## Step-by-Step Setup

### 1. Clone or Use Template

```bash
# Option A: Use as GitHub template (recommended)
# Click "Use this template" on GitHub, then clone your new repo

# Option B: Clone directly
git clone <repo-url> my-project
cd my-project
```

### 2. Install Dependencies

```bash
pnpm install
```

This installs all dependencies for all workspaces (web, api, and all packages).

### 3. Setup Environment

```bash
cp .env.example .env
```

Edit `.env` and update these critical variables:

- `DATABASE_URL` - PostgreSQL connection (default works with Docker)
- `AUTH_SECRET` - Generate with: `openssl rand -base64 32`

### 4. Start PostgreSQL Database

```bash
pnpm docker:up
```

This starts:

- PostgreSQL on port 5432
- Adminer (database GUI) on port 8080

### 5. Initialize Database

```bash
# Generate Prisma client
pnpm db:generate

# Create database schema
pnpm db:push

# Seed with sample data
pnpm db:seed
```

### 6. Start Development Servers

```bash
# Start all apps (web + api)
pnpm dev

# Or start individually:
pnpm dev:web  # Frontend: http://localhost:3000
pnpm dev:api  # Backend: http://localhost:4000
```

## 🎉 You're Ready!

- **Frontend**: http://localhost:3000
- **API**: http://localhost:4000
- **Database GUI** (Adminer): http://localhost:8080
- **Prisma Studio**: `pnpm db:studio` → http://localhost:5555

## Sample Credentials (from seed data)

- **Admin**: `admin@campus.edu` / `admin123`
- **Instructor**: `instructor@campus.edu` / `instructor123`
- **Student**: `student@campus.edu` / `student123`

## Next Steps

1. **Explore the codebase**:
   - `apps/web` - Next.js frontend
   - `apps/api` - Express backend
   - `packages/db` - Database models
   - `packages/core` - Business logic
   - `packages/auth` - Authentication
   - `packages/ui` - UI components

2. **Run tests**:

   ```bash
   pnpm test           # Unit tests
   pnpm test:e2e       # E2E tests
   ```

3. **Build for production**:

   ```bash
   pnpm build
   ```

4. **View database**:
   - Adminer: http://localhost:8080
   - Prisma Studio: `pnpm db:studio`

## Common Commands

```bash
# Development
pnpm dev                # Start all apps
pnpm dev:web            # Frontend only
pnpm dev:api            # Backend only

# Database
pnpm db:generate        # Generate Prisma client
pnpm db:push            # Push schema changes
pnpm db:migrate         # Create migration
pnpm db:studio          # Open Prisma Studio
pnpm db:seed            # Seed database

# Testing
pnpm test               # Run unit tests
pnpm test:e2e           # Run E2E tests
pnpm test:coverage      # Coverage report

# Docker
pnpm docker:up          # Start services
pnpm docker:down        # Stop services
pnpm docker:logs        # View logs

# Build & Deploy
pnpm build              # Build all apps
pnpm lint               # Lint codebase
pnpm typecheck          # Type check
pnpm format             # Format code
```

## Troubleshooting

### Port already in use

```bash
# Kill process on port
lsof -ti:3000 | xargs kill
lsof -ti:4000 | xargs kill
```

### Database connection error

```bash
# Restart Docker services
pnpm docker:restart

# Check if PostgreSQL is running
pnpm docker:logs
```

### Prisma client not found

```bash
# Regenerate Prisma client
pnpm db:generate
```

### Clean install

```bash
# Remove all node_modules and caches
pnpm clean

# Reinstall
pnpm install
```

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review [SETUP.md](SETUP.md) for advanced configuration
- Check package-specific READMEs in each package directory

Happy coding! 🚀
