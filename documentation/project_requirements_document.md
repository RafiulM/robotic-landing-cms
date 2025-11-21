# Project Requirements Document (PRD)

## 1. Project Overview

This project is a full-stack boilerplate tailored for a robotics company’s marketing needs. It delivers a public landing page, a blog section for sharing news and articles, and a secure admin dashboard (CMS) for managing content. The main goal is to give the marketing team a ready-to-go platform where they can draft, publish, and edit blog posts without touching code, while presenting a sleek “robot/mech” themed site to visitors.

We’re building this to reduce setup time for marketing campaigns and ensure content is published securely. Success means having a working landing page with robot-themed styling, a publicly accessible blog with list and detail pages, and an admin-only area where authorized users can sign up (if allowed), sign in, write markdown content, and manage posts. It should be deployable on Vercel and run locally with Docker for database consistency.

## 2. In-Scope vs. Out-of-Scope

In-Scope (Version 1):

- Public landing page with customizable “robot/mech” theme (yellow-orange accent, gray background).
- Public blog listing page (`/blog`) and individual post pages (`/blog/[slug]`).
- Admin dashboard accessible at `/dashboard` behind authentication.
- Admin CRUD operations for blog posts using a markdown editor:
  - Create, read, update, delete posts.
  - Draft vs. published status.
- Secure email/password authentication with an `ALLOW_ADMIN_SIGNUP` environment variable to toggle sign-ups.
- PostgreSQL database managed via Drizzle ORM with `users` and `blogs` tables.
- Local development environment using Docker & Docker Compose for Postgres.
- Deployment configuration for Vercel.

Out-of-Scope (Later Phases):

- Image/file uploads and storage (e.g., AWS S3 or Cloudinary).
- Multi-role support beyond a single "admin" role.
- Post scheduling, bulk operations, or advanced editorial workflows.
- Commenting system or social integrations.
- End-to-end automated tests (Playwright/Cypress).
- Analytics dashboards or marketing integrations.
- Internationalization (i18n) or multi-language support.

## 3. User Flow

A public visitor lands on the site’s home (landing) page showcasing the robotics brand and navigation links. They click “Blog” in the top nav, go to a list of published posts with title, excerpt, and publish date. Clicking a post opens the detail page where the markdown content is rendered as HTML. A site footer and header remain consistent across pages for easy navigation.

An admin arrives at `/sign-in`, enters their email and password, and is authenticated via Better Auth. Upon success, they’re redirected to `/dashboard`, which lists existing posts in a table or card view. The admin clicks “New Post,” fills in title, slug, and markdown content using the built-in editor, then clicks “Publish” or “Save Draft.” They can return to the list, edit or delete posts, and log out. All actions call Next.js API routes or Server Actions interacting with the Drizzle ORM.

## 4. Core Features

- **Authentication & Authorization**: Email/password sign-up and sign-in, session management via Better Auth, admin access enforced on `/dashboard` and API routes.
- **Admin Blog Management (CMS)**:
  - Dashboard layout under `/dashboard`.
  - Post listing with edit/delete actions.
  - Markdown editor component for creating and editing posts.
  - Status toggle (draft/published).
- **Public Blog Pages**:
  - Paginated list of published posts.
  - Detail page rendering markdown to HTML safely.
- **Database Schema**:
  - `users` table extended with `role: 'admin'`.
  - `blogs` table with `id`, `title`, `slug`, `markdownContent`, `authorId`, `status`, `publishedAt`, and timestamps.
- **Theming & UI**:
  - Tailwind CSS with CSS variables for primary and background colors.
  - shadcn/ui components customized to a robot/mech look.
- **Developer Experience**:
  - Docker Compose configuration for local Postgres.
  - Drizzle migrations for schema changes.
  - Next.js App Router and API Routes for server-side logic.

## 5. Tech Stack & Tools

- **Frontend**: Next.js (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui.
- **Backend**: Next.js API Routes & Server Actions, Node.js (LTS), Better Auth for sessions.
- **Database**: PostgreSQL, Drizzle ORM with type-safe schemas and drizzle-kit migrations.
- **Infrastructure**: Docker & Docker Compose (Postgres), Vercel for deployment.
- **IDE/Plugin**: VS Code recommended; can include extensions like ESLint, Prettier, and Tailwind CSS IntelliSense.

## 6. Non-Functional Requirements

- **Performance**: First contentful paint < 2s on a 3G mobile emulation; API responses < 200 ms under normal load.
- **Security**: HTTPS enforced in production, OWASP Top 10 mitigations, sanitized markdown rendering to prevent XSS, secure HTTP-only cookies for sessions.
- **Scalability**: Database indexing on `slug` and `publishedAt` for fast lookups; code structured to add new features without major rewrites.
- **Usability**: Responsive design on mobile and desktop; accessible (WCAG 2.1 AA) for contrast and keyboard navigation.

## 7. Constraints & Assumptions

- Development environment must run Docker for local DB; production uses managed Postgres.
- The `ALLOW_ADMIN_SIGNUP` env var controls whether new admins can register.
- Team familiar with TypeScript, React, Next.js, and basic Docker.
- No external image-storage service available in V1—postpone file uploads.
- Vercel deployment environment variables will include database URL, auth secrets, and signup toggle.

## 8. Known Issues & Potential Pitfalls

- **Markdown Security**: Unchecked markdown can introduce XSS. Mitigation: use a sanitizer like `rehype-sanitize` or `DOMPurify`.
- **Database Migrations Drift**: Manual changes to schemas without migrations can cause errors. Mitigation: enforce use of `drizzle-kit` and review migration scripts in code reviews.
- **Environment Variable Misconfiguration**: `ALLOW_ADMIN_SIGNUP` set incorrectly could lock out all admins. Mitigation: add a health‐check script or startup warning if no users exist.
- **API Rate Limits**: If deployed behind rate-limited proxies, batch requests properly and handle HTTP 429 errors gracefully.
- **Theming Inconsistencies**: Overriding CSS variables in multiple places can lead to visual bugs. Mitigation: define all theme variables in a single `theme.css` and use shadcn/ui theming APIs.


---

This document provides a clear, unambiguous reference for an AI model to generate subsequent technical guides (Tech Stack Document, Frontend Guidelines, Backend Structure, App Flow, File Structure, IDE Rules, etc.) without missing details.