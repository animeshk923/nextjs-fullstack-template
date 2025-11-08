# Getting Started Checklist

Follow these steps to set up your development environment.

## ✅ Initial Setup

- [ ] **Clone the repository**

  ```bash
  git clone <your-repo-url>
  cd campus_vault
  ```

- [ ] **Install dependencies**

  ```bash
  pnpm install
  ```

- [ ] **Copy environment file**

  ```bash
  cp .env.example .env
  ```

- [ ] **Edit `.env` file** - Update the following required variables:
  - `DATABASE_URL` - Your PostgreSQL connection string
  - `AUTH_SECRET` - Generate with: `openssl rand -base64 32`
  - `NEXT_PUBLIC_API_BASE` - Your API URL (default: http://localhost:4000)

## 🗄️ Database Setup

- [ ] **Start PostgreSQL with Docker** (or use your own instance)

  ```bash
  pnpm docker:up
  ```

- [ ] **Generate Prisma Client**

  ```bash
  pnpm db:generate
  ```

- [ ] **Push schema to database**

  ```bash
  pnpm db:push
  ```

- [ ] **Seed database with sample data** (optional)

  ```bash
  pnpm db:seed
  ```

  - Creates admin user: `admin@campus.edu` / `admin123`
  - Creates instructor: `instructor@campus.edu` / `instructor123`
  - Creates student: `student@campus.edu` / `student123`

- [ ] **Open Prisma Studio** (optional - database GUI)
  ```bash
  pnpm db:studio
  ```
  Opens at http://localhost:5555

## 🚀 Development

- [ ] **Start all services**

  ```bash
  pnpm dev
  ```

  - Frontend: http://localhost:3000
  - API: http://localhost:4000

  Or start individually:

  ```bash
  pnpm dev:web  # Frontend only
  pnpm dev:api  # API only
  ```

- [ ] **Verify frontend loads** - Visit http://localhost:3000

- [ ] **Test API endpoint**
  ```bash
  curl http://localhost:4000/health
  ```

## 🧪 Testing

- [ ] **Run unit tests**

  ```bash
  pnpm test
  ```

- [ ] **Run E2E tests** (requires dev server running)

  ```bash
  pnpm test:e2e
  ```

- [ ] **Check test coverage**
  ```bash
  pnpm test:coverage
  ```

## 🔍 Code Quality

- [ ] **Run linter**

  ```bash
  pnpm lint
  ```

- [ ] **Run type checking**

  ```bash
  pnpm typecheck
  ```

- [ ] **Format code**
  ```bash
  pnpm format
  ```

## 📦 Build for Production

- [ ] **Build all apps and packages**

  ```bash
  pnpm build
  ```

- [ ] **Verify build output**
  - Check `apps/web/.next/` for Next.js build
  - Check `apps/api/dist/` for API build

## 🐳 Docker Deployment (Optional)

- [ ] **Build Docker images**

  ```bash
  pnpm docker:build
  ```

- [ ] **Start all services with Docker**

  ```bash
  pnpm docker:up
  ```

- [ ] **View logs**
  ```bash
  pnpm docker:logs
  ```

## 🎯 Next Steps

- [ ] **Customize the schema** - Edit `packages/db/prisma/schema.prisma`
- [ ] **Add your business logic** - Extend services in `packages/core/`
- [ ] **Create new components** - Add to `packages/ui/`
- [ ] **Build your pages** - Add routes in `apps/web/app/`
- [ ] **Add API endpoints** - Create routes in `apps/api/src/routes/`
- [ ] **Write tests** - Add tests alongside your code

## 📚 Useful Commands Reference

| Command           | Description                |
| ----------------- | -------------------------- |
| `pnpm dev`        | Start all apps in dev mode |
| `pnpm build`      | Build all apps             |
| `pnpm test`       | Run unit tests             |
| `pnpm test:e2e`   | Run E2E tests              |
| `pnpm db:studio`  | Open Prisma Studio         |
| `pnpm db:migrate` | Create migration           |
| `pnpm docker:up`  | Start Docker services      |
| `pnpm lint`       | Lint all code              |
| `pnpm format`     | Format with Prettier       |

## 🆘 Troubleshooting

### Database connection errors

- Ensure PostgreSQL is running (`pnpm docker:up`)
- Check `DATABASE_URL` in `.env`
- Verify you ran `pnpm db:generate`

### Port already in use

- Frontend (3000): `lsof -ti:3000 | xargs kill`
- API (4000): `lsof -ti:4000 | xargs kill`
- Database (5432): Check Docker or local PostgreSQL

### Build errors

- Clear cache: `rm -rf .turbo node_modules/.cache`
- Reinstall: `pnpm clean && pnpm install`
- Regenerate Prisma: `pnpm db:generate`

### Type errors

- Ensure Prisma client is generated: `pnpm db:generate`
- Run type check: `pnpm typecheck`
- Check tsconfig.json paths are correct

## ✨ You're Ready!

Your full-stack monorepo is now set up and ready for development. Happy coding! 🎉

For more details, see the main [README.md](README.md).
