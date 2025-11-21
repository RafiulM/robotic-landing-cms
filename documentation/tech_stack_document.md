# Tech Stack Document

Below is a clear, non-technical overview of the technologies used to build your robotics marketing site, complete with a landing page, public blog, and secure admin CMS.

## Frontend Technologies

These tools shape everything your visitors see and interact with:

- **Next.js (App Router)**  
  A modern web framework that builds both your public pages (landing page, blog list, blog posts) and your private admin dashboard. It streamlines server-side rendering and routing so pages load fast and feel snappy.

- **React 19**  
  The JavaScript library behind all interactive bits—buttons, forms, dynamic content. React makes it easy to break your interface into reusable pieces (components).

- **TypeScript**  
  A superscript of JavaScript that adds “types” (labels) to your data. This prevents many common bugs early on, so your front end stays reliable as it grows.

- **Tailwind CSS**  
  A “utility-first” styling tool that gives you low-level classes (like `p-4` for padding or `text-gray-700` for color) so you can build custom designs without writing a lot of custom CSS.

- **shadcn/ui**  
  A set of prebuilt, accessible UI components (buttons, cards, inputs) that work seamlessly with Tailwind. You can quickly tweak their look via CSS variables to achieve your yellow-orange robot theme on a gray background.

- **CSS Variable Theming**  
  A simple system you’ll find in `globals.css` and `theme.css` that holds all your brand colors and fonts. Changing one variable updates your entire site’s look instantly.

## Backend Technologies

These components power the behind-the-scenes data handling, security, and content storage:

- **Next.js API Routes**  
  Endpoints living alongside your pages that process requests (for example, saving a new blog post or fetching published posts). They let you write both UI and server logic in one codebase.

- **BetterAuth**  
  A user-authentication library that handles sign-in, sign-up, sessions, and password security. It integrates with Next.js API Routes to protect your admin dashboard.

- **PostgreSQL**  
  A popular, reliable relational database. It stores user accounts, blog posts, and any other structured content you need.

- **Drizzle ORM**  
  A type-safe layer between your TypeScript code and PostgreSQL. You define your tables (like `users` and the upcoming `blogs` table) in code, and Drizzle generates queries for you—reducing runtime errors.

- **Drizzle Migrations**  
  A built-in tool that tracks and applies changes to your database schema (adding new tables or columns) in a safe, repeatable way across all environments.

## Infrastructure and Deployment

These services and tools ensure your site runs reliably and that new updates go live smoothly:

- **Docker & Docker Compose**  
  A container system that lets you spin up the exact same PostgreSQL setup on any developer’s machine. No more “works on my laptop” issues.

- **Vercel**  
  A cloud platform optimized for Next.js. One push to your Git repository automatically builds and deploys your site, with zero-config previews for every pull request and global CDN caching for speed.

- **Git & GitHub (Version Control)**  
  Your code history lives in Git. GitHub hosts your repository, lets teams collaborate, review code, and roll back changes if needed.

- **CI/CD Pipelines**  
  While Vercel handles most deployment steps out of the box, you can also add GitHub Actions or another CI tool to run automated tests (linting, type checks) before merging changes.

## Third-Party Integrations

These optional or planned services extend functionality without reinventing the wheel:

- **Markdown Editor (e.g., react-mde)**  
  A rich text editor for writing blog posts in Markdown. You’ll integrate this into the admin dashboard so authors enjoy a friendly writing interface.

- **Markdown Renderer (e.g., react-markdown or next-mdx-remote)**  
  On the public blog pages, this library converts saved Markdown into HTML safely.

- **Image Upload & Storage (e.g., AWS S3 or Cloudinary)**  
  A cloud service to host blog images. Your site can provide an upload endpoint, store image URLs, and display them in posts without overloading your web servers.

- **Analytics (optional)**  
  Services like Google Analytics, Plausible, or Fathom can be plugged in to track visitor behavior on the landing page and blog.

## Security and Performance Considerations

Key measures already in place or recommended to keep the site safe and running smoothly:

- **Server-Side Authentication & Role Checks**  
  The BetterAuth integration lives on the server. Only logged-in users with the `admin` role (controlled by an environment variable `ALLOW_ADMIN_SIGNUP`) can access `/dashboard` routes.

- **Type Safety Everywhere**  
  TypeScript and Drizzle’s typed schemas ensure that data shapes match expectations—reducing runtime crashes and security gaps from unexpected inputs.

- **Environment Variables**  
  Secrets (database credentials, auth keys) stay out of source control. They’re injected at build or runtime via `.env` files or platform settings.

- **Database Migrations & Backups**  
  Drizzle migrations keep schema changes consistent. Pair this with regular backups of your PostgreSQL data to guard against data loss.

- **CDN Caching & Incremental Static Regeneration**  
  Vercel automatically caches published blog pages at the edge. When you update a post, the cache refreshes so readers always see the latest content with minimal delay.

- **Performance-First CSS**  
  Tailwind’s purging removes unused styles, keeping your CSS bundle small. Next.js code splitting loads only the JavaScript each page needs.

## Conclusion and Overall Tech Stack Summary

By combining Next.js, React, and TypeScript on the front end with PostgreSQL and Drizzle ORM on the back end, we’ve built a unified, type-safe codebase. Tailwind CSS and shadcn/ui let you craft a distinctive robot/mech aesthetic quickly, while Docker and Vercel make local development and deployment effortless. BetterAuth secures the admin area, and planned integrations like a Markdown editor, image hosting, and analytics will round out a full-featured marketing site and CMS.

This stack strikes a balance between developer productivity, user experience, and future scalability—so your robotics brand can shine online and grow its blog without friction.