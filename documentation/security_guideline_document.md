# Security Guidelines for robotic-landing-cms

## Introduction
This document defines security best practices and requirements for the **robotic-landing-cms** codebase. It applies from design through deployment, ensuring robust protection for the marketing site, public blog, and admin CMS.

---

## 1. Security by Design & Secure Defaults
- Embed security controls early in every feature (e.g., blog creation, user onboarding).
- Ship with secure defaults: disable debug, require HTTPS, enforce environment variables (e.g., `ALLOW_ADMIN_SIGNUP=false`).
- Follow the principle of least privilege for all components and services.

---

## 2. Authentication & Access Control
### 2.1. User Authentication
- Use **Better Auth** with:
  - Strong password policy: minimum 12 characters, complexity rules, and forced periodic rotations (if applicable).
  - Argon2 or bcrypt hashing with a unique salt per user.
  - MFA option for admin accounts (e.g., TOTP or SMS).
- Restrict sign-up via `ALLOW_ADMIN_SIGNUP` environment variable—default to **false**.

### 2.2. Session Management
- Generate cryptographically strong, unpredictable session identifiers.
- Store session tokens in secure, HttpOnly, Secure, SameSite=strict cookies.
- Enforce idle (e.g., 15 min) and absolute session timeouts (e.g., 24 h).
- Invalidate sessions on logout and rotate session identifiers upon privilege elevation.

### 2.3. Role-Based Access Control (RBAC)
- Extend the `users` table in `/db/schema/auth.ts` with a `role` column (e.g., `user`, `admin`).
- Enforce server-side checks on all `/app/dashboard` pages and API routes:
  ```ts
  if (session.user.role !== 'admin') {
    throw new UnauthorizedError()
  }
  ```
- Reject unauthorized requests with generic error responses (avoid leaking details).

---

## 3. Input Handling & Processing
### 3.1. Prevent Injection
- Use Drizzle ORM’s parameterized queries; do **not** build SQL strings manually.
- Validate and sanitize all blog inputs (title, slug, markdown) server-side.

### 3.2. XSS & Template Injection
- Escape or sanitize user-generated content before rendering. For example, use a library like `DOMPurify` when injecting HTML.
- In React components, prefer `{/* React auto-escapes by default */}` and only use `dangerouslySetInnerHTML` after sanitization.

### 3.3. CSRF Protection
- Implement an anti-CSRF token for all state-changing API routes (e.g., blog create/update/delete).
- Leverage Next.js built-in CSRF middleware or a library like `next-csrf`.

### 3.4. Secure File & Image Uploads
- Validate file MIME types, extensions, and size limits on the server.
- Store uploads outside the web root or on a dedicated bucket (e.g., AWS S3, Cloudinary).
- Sanitize filenames to prevent path traversal.
- Scan uploads for malware using a service or open-source scanner.

---

## 4. Data Protection & Privacy
### 4.1. Encryption
- Enforce TLS 1.2+ for all network traffic (frontend ↔ backend; backend ↔ database).
- Encrypt sensitive data at rest where possible (e.g., database columns for PII).

### 4.2. Secrets Management
- Remove all hardcoded secrets from source code and configuration.
- Use a secrets manager (e.g., Vault, AWS Secrets Manager, Vercel Environment Variables).
- Rotate keys and credentials periodically.

### 4.3. Logging & Error Handling
- Do not expose stack traces or PII in error responses or logs.
- Implement centralized logging with redaction of sensitive fields.

---

## 5. API & Service Security
- Enforce HTTPS for all API endpoints (disable HTTP on Vercel).
- Throttle and rate-limit critical endpoints (e.g., login, blog posting) using middleware or an API gateway.
- Use strict CORS policies—allow only your domain(s).
- Version your API (e.g., `/api/v1/blogs`).
- Return only necessary fields in JSON responses to minimize data exposure.

---

## 6. Web Application Security Hygiene
- Apply security headers globally via `next.config.js` or a custom middleware:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `Content-Security-Policy` to restrict scripts, styles, images to trusted sources.
  - `X-Frame-Options: DENY` or `frame-ancestors 'none'` in CSP.
  - `Referrer-Policy: same-origin`.
- Use Subresource Integrity (SRI) for any third-party scripts.
- Disable React development warnings in production builds.

---

## 7. Infrastructure & Configuration Management
- Harden your Docker images:
  - Base from minimal official images (e.g., `node:18-alpine`).
  - Drop unnecessary packages and users; run as non-root.
- Secure your PostgreSQL:
  - Use a dedicated DB user with only `SELECT`, `INSERT`, `UPDATE`, `DELETE` on required tables.
  - Enforce SSL connections from the application.
- Regularly apply OS, Node, Next.js, and library security updates.

---

## 8. Dependency Management
- Maintain `package-lock.json`; do not use floating version ranges.
- Integrate an SCA tool (e.g., GitHub Dependabot, Snyk) to detect vulnerable dependencies.
- Periodically audit and remove unused libraries to reduce the attack surface.

---

## 9. Testing & Continuous Validation
- Implement automated tests for authentication, RBAC, and CRUD operations using Playwright or Cypress.
- Include security-focused test cases (e.g., attempt SQL injection, XSS payloads, unauthorized API access).
- Integrate vulnerability scanning into the CI/CD pipeline.

---

## Conclusion
Adhering to these guidelines will ensure that the **robotic-landing-cms** remains secure, maintainable, and resilient. Flag any deviations or uncertainties for security review before merging changes into the main branch.