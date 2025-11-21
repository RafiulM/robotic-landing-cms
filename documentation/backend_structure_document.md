# Backend Structure Document

## Backend Architecture
This section outlines how the backend is organized, the frameworks and patterns in use, and how the design ensures the system remains scalable, maintainable, and performant.

- **Framework**: Next.js (App Router) powers both server-rendered pages and backend logic through API Routes and Server Actions.
- **Language**: TypeScript ensures type safety across server and client code.
- **ORM**: Drizzle ORM provides a type-safe abstraction over PostgreSQL, with built-in migration support via `drizzle-kit`.
- **Authentication**: Better Auth handles sign-in, sign-up, session management, and integrates with environment-based role control.
- **Design Patterns**:
  - **File-based Routing**: Each API route or page corresponds to a file under `/app` or `/app/api`.
  - **Server Actions**: Co-located mutation logic within server components, streamlining data operations.
  - **Component-Driven Development**: Reusable UI and logic components (e.g., markdown editor, card components).

How it supports key goals:
- **Scalability**: Serverless functions on Vercel automatically scale with traffic. Drizzle migrations let the database schema evolve safely. 
- **Maintainability**: TypeScript and ORM-driven schemas catch errors early. Modular file structures keep code organized.
- **Performance**: Next.js built-in caching and ISR (Incremental Static Regeneration) speed up public pages. Vercel Edge Network delivers assets globally.

## Database Management
Here we describe how data is stored, structured, and managed.

• **Database Type**: Relational (SQL)
• **Database System**: PostgreSQL
• **ORM**: Drizzle ORM

Data Workflow:
1. **Local Development**: A Docker Compose setup spins up PostgreSQL locally, mirroring production.
2. **Schema Definition**: Tables and relationships are defined in `db/schema/*.ts` files.
3. **Migrations**: `drizzle-kit` generates and applies SQL migration scripts, ensuring consistent changes across environments.
4. **Access Layer**: Server Actions and API routes import Drizzle queries, providing type-safe data operations.

Best Practices:
- Keep credentials and connection strings in environment variables.
- Use migrations to track schema changes.
- Seed initial data (e.g., an admin user) via migration or script.

## Database Schema
Below is a human-readable overview of the core tables, followed by SQL definitions for PostgreSQL.

### Tables Overview (Human-Readable)

1. **users**
   - **id**: Unique identifier (UUID)
   - **email**: User’s email address
   - **passwordHash**: Hashed password
   - **role**: ‘admin’ or ‘user’
   - **createdAt**, **updatedAt**: Timestamps

2. **blogs**
   - **id**: Unique identifier (UUID)
   - **title**: Post title
   - **slug**: URL-friendly unique string
   - **markdownContent**: Raw markdown text
   - **excerpt**: Short summary
   - **coverImage**: URL to cover image
   - **status**: ‘draft’ or ‘published’
   - **authorId**: Foreign key linking to `users.id`
   - **createdAt**, **updatedAt**, **publishedAt**: Timestamps

### PostgreSQL Schema (SQL)

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blogs table
CREATE TABLE blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  markdown_content TEXT NOT NULL,
  excerpt TEXT,
  cover_image TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'draft',
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE
);
```

## API Design and Endpoints
The backend exposes REST-style endpoints via Next.js API Routes, supplemented by Server Actions for co-located mutations.

### Authentication Endpoints
- `POST /api/auth/sign-up`  : Register a new admin (controlled by `ALLOW_ADMIN_SIGNUP` env var).
- `POST /api/auth/sign-in`  : Authenticate user, return session cookie.
- `POST /api/auth/sign-out` : Invalidate session.

### Blog Management Endpoints
(All protected; require admin session.)
- `GET /api/blogs`          : List all blog posts (drafts and published).
- `GET /api/blogs/[slug]`   : Fetch a single post by slug.
- `POST /api/blogs`         : Create a new post (expects title, content, metadata).
- `PUT /api/blogs/[id]`     : Update an existing post.
- `DELETE /api/blogs/[id]`  : Remove a post.

### Public Blog Endpoints
- `GET /api/public/blogs`        : List published posts for the public site.
- `GET /api/public/blogs/[slug]` : Fetch a published post by slug.

### File Upload Endpoint (Optional)
- `POST /api/uploads/image` : Receive image file, store in cloud (e.g., AWS S3/Cloudinary), return URL.

## Hosting Solutions
This section covers where and how the backend runs in production and development.

### Local Development
- **Docker & Docker Compose**: Launches PostgreSQL locally, ensuring parity with production.

### Production
- **Vercel**: Hosts Next.js application (serverless functions), provides global CDN, continuous deployment from Git.
- **Managed PostgreSQL**: Services like AWS RDS, Supabase, or Heroku Postgres for a reliable, backed-up database.

**Benefits**:
- **Reliability**: Vercel’s SLA and built-in health checks.
- **Scalability**: Serverless auto-scales API routes; managed DB scales vertically/horizontally.
- **Cost-Effectiveness**: Pay-as-you-go model; free tiers available for low-traffic sites.

## Infrastructure Components
An overview of supporting pieces that work together to boost performance and resilience.

- **CDN & Edge Network**: Vercel’s global edge caches static assets and API responses.
- **Load Balancing**: Handled automatically by Vercel for serverless functions.
- **Caching**:
  - **ISR (Incremental Static Regeneration)** for public pages.
  - **HTTP Caching Headers** on API responses where appropriate.
- **CI/CD**: Automatic builds and deployments on push to Git branches via Vercel integration.
- **Local Dev Proxy**: Next.js dev server proxies API requests to the local database.

## Security Measures
Details on how user data stays protected and the system meets compliance needs.

- **Authentication & Authorization**:
  - Better Auth enforces session-based authentication.
  - Role checks (`admin` vs. `user`) guard dashboard routes and CRUD operations.
  - Environment variable (`ALLOW_ADMIN_SIGNUP`) locks down new registrations.
- **Encryption**:
  - TLS (HTTPS) for all network traffic.
  - Database encryption at rest in managed Postgres service.
- **Data Validation & Sanitization**:
  - Input schemas on Server Actions and API routes.
  - Markdown rendering libraries (e.g., `react-markdown`) sanitize HTML output.
- **Secrets Management**:
  - All keys and connection strings stored in environment variables, not in code.
- **CORS & CSRF**:
  - Same-site cookies and CORS policies configured by Next.js defaults.

## Monitoring and Maintenance
Approaches to keep the backend healthy, performant, and up-to-date.

- **Logging**:
  - Vercel function logs for runtime errors.
  - Console logs in Next.js for custom events.
- **Performance Monitoring**:
  - Vercel Analytics for response times and traffic patterns.
  - Optional integration with Sentry or Datadog for error tracking and alerts.
- **Database Health**:
  - Managed Postgres dashboard provides query performance insights.
  - Scheduled backups and automated failover.
- **Maintenance Strategy**:
  - Routine dependency updates via automated tools (e.g., Dependabot).
  - Regular review of Drizzle migrations and schema drift.
  - Periodic security audits and penetration testing.

## Conclusion and Overall Backend Summary
This backend structure combines Next.js, TypeScript, and Drizzle ORM on PostgreSQL to deliver a secure, scalable, and maintainable CMS for a robotic-themed marketing site. Key highlights:

- **Unified Codebase**: Frontend and backend live together in Next.js, simplifying development and deployment.
- **Type Safety & Migrations**: Drizzle ORM enforces consistent database schemas and smooth upgrades.
- **Flexible Authentication**: Better Auth plus environment-controlled admin sign-up ensure only authorized users manage content.
- **Global Scale & Speed**: Vercel’s serverless functions and CDN deliver fast responses worldwide.

With this setup, you have a solid foundation for building a feature-rich, performance-oriented blog and landing page, confidently backed by industry-standard tools and best practices.