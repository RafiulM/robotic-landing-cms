# Frontend Guideline Document

This document outlines the frontend architecture, design principles, and technologies used in the `robotic-landing-cms` project. It is written in everyday language so anyone—technical or not—can understand the overall setup.

---

## 1. Frontend Architecture

**Core Frameworks & Libraries**
- **Next.js (App Router):** Handles routing, server rendering (SSR), and static generation (SSG) in one unified setup. Its file-based routing and nested layouts simplify page organization.
- **React 19 with TypeScript:** Builds interactive UI components with type safety for fewer runtime errors and better developer experience.
- **Tailwind CSS & shadcn/ui:** A utility-first CSS framework (Tailwind) combined with a ready-made component library (shadcn/ui) for fast, consistent UI development.

**How It Supports Scalability, Maintainability & Performance**
- **Scalability:** File-based routing and modular components let you add new pages or features (like blog posts, dashboards) without reorganizing the entire codebase.
- **Maintainability:** TypeScript enforces types across components, API routes, and database queries (via Drizzle ORM). Tailwind’s utility classes reduce custom CSS files, keeping styles co-located with markup.
- **Performance:** Next.js automatically splits code by route, pre-renders pages when possible, and optimizes images and assets.

---

## 2. Design Principles

1. **Usability:** Clear navigation, intuitive controls (buttons, forms), and a consistent layout ensure users find what they need quickly.
2. **Accessibility:** Semantic HTML, proper ARIA labels, keyboard navigability, and sufficient color contrast make the app usable for everyone.
3. **Responsiveness:** Mobile-first design with flexible layouts and breakpoints ensures the UI adapts to any screen size.
4. **Consistency:** Shared design tokens (colors, fonts, spacing) and a component library keep the look-and-feel uniform across the landing page and CMS.
5. **Brand Alignment:** A “robot/mech” theme with bold accent colors and futuristic fonts reinforces the robotics company’s identity.

**Applying These Principles**
- Buttons and forms follow the same padding, border-radius, and hover states.
- All pages use a shared layout component for header, footer, and sidebar—ensuring a predictable structure.
- Color and font choices are defined once in CSS variables and Tailwind config, then reused everywhere.

---

## 3. Styling and Theming

**Styling Approach**
- **Utility-First (Tailwind CSS):** Write styles directly in `className` using predefined utility classes (e.g., `p-4`, `bg-primary`, `text-lg`).
- **shadcn/ui:** Offers prebuilt components styled with Tailwind, which you can customize via CSS variables.
- **CSS Variables:** Defined in `globals.css` and `theme.css` for primary/secondary colors, enabling quick theme swaps.

**Theming**
- Themes are controlled by a set of CSS variables:
  - `--color-primary` (yellowish-orange)
  - `--color-secondary` (dark gray)
  - `--color-background` (light gray)
  - `--color-text` (near-black)
- Toggle dark/light variations or experiment with accent colors by adjusting these variables in one place.

**Visual Style**
- **Overall Style:** Modern flat design. Minimal shadows, clean edges, and clear typography emphasize content and controls.

**Color Palette**
- Primary: `#FFB600`  (Yellowish-Orange)
- Primary Dark: `#CC8A00`
- Secondary: `#2D2F33`  (Dark Gray)
- Background: `#F5F5F5`  (Light Gray)
- Text: `#222222`  (Dark Charcoal)
- Accent: `#1E90FF`  (Bright Blue for links or subtle highlights)

**Typography**
- **Headers:** "Orbitron", sans-serif (futuristic, sturdy)
- **Body:** "Roboto", sans-serif (clean and readable)
- Fallback fonts: `system-ui`, `sans-serif`.

---

## 4. Component Structure

**Organization**
- `/components/ui/`: Shared UI primitives (buttons, inputs, cards) based on shadcn/ui.
- `/components/blog/`: Blog-specific pieces (post preview card, markdown editor wrapper).
- `/app/layout.tsx`: Root layout containing header, footer, and global providers (theme, auth).
- `/app/dashboard/layout.tsx`: Nested layout for the admin CMS sidebar and top nav.

**Component-Based Advantages**
- **Reusability:** Build once, use everywhere (e.g., `<MechButton>` for any call-to-action).
- **Isolation:** Each component has its own logic, styles, and tests—changing one won’t break others.
- **Discoverability:** A clear folder structure helps new developers find and reuse existing components.

---

## 5. State Management

**Approach**
- **Authentication State:** Managed by Better Auth sessions and Next.js API routes. Session data is fetched server-side in app layouts and passed to client components as props or via React Context.
- **Local UI State:** Managed with React’s built-in `useState` and `useReducer` hooks (e.g., form inputs, modal toggles).
- **Global App State (Optional):** Use React Context (e.g., `ThemeContext`) or a lightweight library (like Zustand) if you need shared state outside of auth/theming.

**Data Fetching & Mutations**
- **Server Actions:** Next.js Server Actions co-locate form handlers (create/update blog) with server components, simplifying data flow.
- **Drizzle ORM:** On the server side, Drizzle queries and mutations are strongly typed, reducing state-handling errors.

---

## 6. Routing and Navigation

**Routing Library**
- **Next.js App Router:** Uses the `/app` directory for filesystem-based routes, supporting nested layouts, server and client components in the same tree.

**Navigation Structure**
- **Public**
  - `/`: Landing page
  - `/blog`: Blog listing (SSG)
  - `/blog/[slug]`: Individual post page (SSG with fallback or SSR)
- **Admin (Protected)**
  - `/dashboard`: Dashboard home
  - `/dashboard/blogs`: List and manage posts
  - `/dashboard/blogs/new`: Create a new post

**Protecting Routes**
- Middleware or server-side checks on `/dashboard/**` paths ensure only authenticated admins can access these pages.
- Unauthenticated users are redirected to `/sign-in`.

---

## 7. Performance Optimization

**Built-In Next.js Features**
- **Code Splitting:** Automatic per-route bundling reduces initial load size.
- **Image Optimization:** `<Image>` component compresses and serves images in modern formats.
- **Static Generation (SSG):** Blog listing and public posts can be pre-rendered at build time for lightning-fast loads.

**Manual Strategies**
- **Dynamic Imports:** Lazy load heavy components (like the markdown editor) using `next/dynamic`.
- **Asset Optimization:** Compress SVGs, optimize large images in the CMS, and serve them via a CDN (Vercel by default).
- **Caching Headers:** Configure HTTP headers for static assets and data responses.

---

## 8. Testing and Quality Assurance

**Unit & Integration**
- **Jest + React Testing Library:** Write unit tests for components (`/components/ui/Button.test.tsx`) and integration tests for pages (`/app/dashboard/blogs/List.test.tsx`).
- **Drizzle Schema Tests:** Verify your database schema and queries against a test database with Jest.

**End-to-End (E2E)**
- **Cypress or Playwright:** Automate critical user flows:
  - Sign-in as admin
  - Create and publish a blog post (using markdown editor)
  - Verify the post appears on the public blog page

**Linting & Formatting**
- **ESLint (with TypeScript plugin):** Enforce code style and catch potential bugs.
- **Prettier:** Auto-format code on save or pre-commit.

---

## 9. Conclusion and Overall Frontend Summary

This document has walked through every key aspect of the frontend—from the high-level architecture (Next.js, React, TypeScript) to design principles (accessibility, responsiveness), styling (Tailwind, CSS variables), and components. We covered state management, routing, performance tricks, and testing strategies.

**How It Ties Back to Project Goals**
- **Admin-Only Blog Management:** A protected dashboard powered by Next.js App Router and Better Auth.
- **Secure Authentication:** Email/password scheme with environment-controlled sign-up logic.
- **Robust Blog Foundation:** Drizzle ORM for a type-safe `blogs` table and easy migrations.
- **Robot/Mech Aesthetic:** Tailwind theming, a yellowish-orange primary color, and futuristic fonts bring the brand to life.
- **Streamlined Workflow:** Docker for local DB, Vercel for deployment, and Server Actions for co-located data mutations.

With these guidelines, anyone—developer or stakeholder—can understand, extend, and maintain the frontend of this robotics marketing website and CMS without ambiguity.