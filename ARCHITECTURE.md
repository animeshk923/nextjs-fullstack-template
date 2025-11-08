# Architecture Overview

This document provides a comprehensive overview of the monorepo architecture, design decisions, and patterns used in this template.

## 🏗️ Monorepo Structure

This is a **pnpm workspace monorepo** managed by **Turborepo** for optimal build performance and caching.

### Repository Layout

```
campus_vault/
├── apps/           # Deployable applications
├── packages/       # Shared libraries and utilities
├── tests/          # Cross-cutting tests (E2E)
├── .github/        # CI/CD workflows
└── infra/          # Infrastructure configs (future)
```

## 📦 Package Architecture

### Layer Separation

The monorepo follows a **layered architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────┐
│           Applications Layer                │
│  ┌──────────────┐      ┌──────────────┐    │
│  │   apps/web   │      │   apps/api   │    │
│  │  (Next.js)   │      │  (Express)   │    │
│  └──────────────┘      └──────────────┘    │
└─────────────────────────────────────────────┘
              ↓                   ↓
┌─────────────────────────────────────────────┐
│          Presentation Layer                  │
│         ┌──────────────┐                     │
│         │ packages/ui  │ (Components)        │
│         └──────────────┘                     │
└─────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────┐
│         Business Logic Layer                 │
│  ┌──────────────┐      ┌──────────────┐    │
│  │packages/core │      │packages/auth │    │
│  │  (Services)  │      │(Auth helpers)│    │
│  └──────────────┘      └──────────────┘    │
└─────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────┐
│          Data Access Layer                   │
│         ┌──────────────┐                     │
│         │ packages/db  │ (Prisma ORM)        │
│         └──────────────┘                     │
└─────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────┐
│            Database                          │
│         PostgreSQL                           │
└─────────────────────────────────────────────┘
```

### Package Dependency Graph

```
apps/web
  ├── @campus-vault/ui
  ├── @campus-vault/auth
  ├── @campus-vault/core
  ├── @campus-vault/config
  └── @campus-vault/types

apps/api
  ├── @campus-vault/auth
  ├── @campus-vault/core
  ├── @campus-vault/db
  └── @campus-vault/config

packages/core
  └── @campus-vault/db

packages/auth
  └── (no internal dependencies)

packages/ui
  └── (no internal dependencies)

packages/db
  └── (no internal dependencies)
```

## 🎯 Design Patterns

### 1. Domain-Driven Design (DDD)

Business logic is organized by domain in `packages/core/`:

```
packages/core/src/
├── user/
│   ├── user.service.ts     # Business logic
│   ├── user.schema.ts      # Validation schemas
│   └── index.ts            # Public API
├── course/
│   ├── course.service.ts
│   ├── course.schema.ts
│   └── index.ts
└── errors/
    └── index.ts            # Custom error classes
```

**Benefits:**

- Clear domain boundaries
- Easy to test in isolation
- Scales well with team size

### 2. Repository Pattern

Database access is abstracted through services:

```ts
// Service layer (packages/core)
class UserService {
  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }
}

// Usage in API
const user = await userService.findById(userId);
```

**Benefits:**

- Decouples business logic from data access
- Easy to mock for testing
- Can swap ORM without changing business logic

### 3. Dependency Injection

Services are singleton instances exported from packages:

```ts
// packages/core/src/user/user.service.ts
export class UserService {
  /* ... */
}
export const userService = new UserService();

// Usage
import { userService } from "@campus-vault/core/user";
```

### 4. Validation at Boundaries

All external input is validated using Zod schemas:

```ts
// Define schema
const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
});

// Validate in API route
const result = CreateUserSchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({ errors: result.error });
}
```

**Benefits:**

- Runtime type safety
- Consistent error messages
- Self-documenting API

### 5. Error Handling

Custom error classes with HTTP status codes:

```ts
class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, "NOT_FOUND", 404);
  }
}

// Usage
throw new NotFoundError("User");
```

Centralized error handling middleware:

```ts
app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
    });
  }
  // Handle unknown errors
});
```

## 🔐 Authentication Flow

```
┌─────────┐         ┌─────────┐         ┌─────────┐
│ Client  │         │   API   │         │Database │
└────┬────┘         └────┬────┘         └────┬────┘
     │                   │                   │
     │ POST /auth/login  │                   │
     ├──────────────────>│                   │
     │                   │ Find user by email│
     │                   ├──────────────────>│
     │                   │<──────────────────┤
     │                   │ Verify password   │
     │                   │ (bcrypt)          │
     │                   │                   │
     │                   │ Create session    │
     │                   │ (JWT)             │
     │                   │                   │
     │<──────────────────┤                   │
     │ { token }         │                   │
     │                   │                   │
     │ GET /api/profile  │                   │
     │ Authorization:    │                   │
     │ Bearer <token>    │                   │
     ├──────────────────>│                   │
     │                   │ Verify token      │
     │                   │ Extract user ID   │
     │                   │                   │
     │                   │ Fetch user        │
     │                   ├──────────────────>│
     │                   │<──────────────────┤
     │<──────────────────┤                   │
     │ { user data }     │                   │
```

## 📊 Data Flow

### API Request Flow

```
HTTP Request
    ↓
Express Middleware (cors, helmet, morgan)
    ↓
Route Handler (apps/api/src/routes/*.routes.ts)
    ↓
Input Validation (Zod schema)
    ↓
Authentication Middleware (if protected)
    ↓
Service Layer (packages/core/*.service.ts)
    ↓
Database Layer (packages/db via Prisma)
    ↓
PostgreSQL
    ↓
Response Mapping
    ↓
HTTP Response
```

### Next.js Request Flow

```
HTTP Request
    ↓
Next.js Middleware (optional auth check)
    ↓
App Router Page/Layout
    ↓
Server Components (fetch data directly)
    ↓
Service Layer OR API call
    ↓
Database OR Backend API
    ↓
Render HTML
    ↓
HTTP Response (streaming supported)
```

## 🧪 Testing Strategy

### Test Pyramid

```
         ┌──────────┐
        /  E2E Tests  \      (Few) - Playwright
       /   (Slow)      \
      /─────────────────\
     /  Integration Tests \  (Some) - Vitest
    /  (API routes, etc)  \
   /───────────────────────\
  /     Unit Tests          \ (Many) - Vitest
 /  (Services, utilities)    \
└─────────────────────────────┘
```

### Test Organization

```
packages/core/
├── src/
│   └── user/
│       └── user.service.ts
└── tests/
    └── user.service.test.ts    # Co-located with source

tests/
└── e2e/
    ├── auth.spec.ts            # E2E tests
    └── home.spec.ts
```

## 🚀 Deployment Architecture

### Development

```
Local Machine
├── Frontend (localhost:3000)
├── Backend API (localhost:4000)
└── PostgreSQL (localhost:5432 via Docker)
```

### Production (Recommended)

```
┌─────────────────────────────────────┐
│           Vercel Edge               │
│  ┌────────────────────────────┐    │
│  │    apps/web (Next.js)      │    │
│  │  Serverless Functions      │    │
│  └────────────────────────────┘    │
└─────────────────────────────────────┘
              ↓ API calls
┌─────────────────────────────────────┐
│         VPS / Cloud VM              │
│  ┌────────────────────────────┐    │
│  │   apps/api (Docker)        │    │
│  │   Express + Node.js        │    │
│  └────────────────────────────┘    │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│    Managed PostgreSQL               │
│  (AWS RDS / DigitalOcean / Supabase)│
└─────────────────────────────────────┘
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

```
Pull Request
    ↓
┌────────────────────────────────┐
│   Install Dependencies         │
│   (pnpm install --frozen)      │
└────────────────────────────────┘
    ↓
┌────────────────────────────────┐
│   Lint (ESLint)                │
│   (turbo run lint)             │
└────────────────────────────────┘
    ↓
┌────────────────────────────────┐
│   Type Check                   │
│   (turbo run typecheck)        │
└────────────────────────────────┘
    ↓
┌────────────────────────────────┐
│   Unit Tests                   │
│   (vitest run)                 │
└────────────────────────────────┘
    ↓
┌────────────────────────────────┐
│   Build All                    │
│   (turbo run build)            │
└────────────────────────────────┘
    ↓
┌────────────────────────────────┐
│   E2E Tests                    │
│   (playwright test)            │
└────────────────────────────────┘
    ↓
Merge to main
    ↓
Deploy (if configured)
```

## 📈 Performance Optimizations

### Turborepo Caching

- **Local cache**: `.turbo/` stores task outputs
- **Remote cache**: Can configure Vercel Remote Cache
- **Incremental builds**: Only rebuilds changed packages

### Database Optimizations

```prisma
// Indexes on frequently queried fields
@@index([email])
@@index([courseId])
@@index([userId])

// Efficient relations
@@map("users")  // Explicit table names
```

### Next.js Optimizations

- **App Router**: Automatic code splitting
- **Turbopack**: Faster dev server
- **Server Components**: Reduce client bundle
- **Image Optimization**: Automatic with `next/image`

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit secrets
2. **Password Hashing**: bcryptjs with salt rounds
3. **JWT Secrets**: Minimum 32 characters
4. **CORS**: Configured allowed origins
5. **Helmet**: Security headers on API
6. **Input Validation**: Zod on all boundaries
7. **SQL Injection**: Protected by Prisma ORM
8. **XSS**: React auto-escapes by default

## 📚 Further Reading

- [Next.js Best Practices](https://nextjs.org/docs/app/building-your-application)
- [Prisma Best Practices](https://www.prisma.io/docs/guides/performance-and-optimization)
- [Turborepo Handbook](https://turbo.build/repo/docs/handbook)
- [TypeScript Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
