# Foundation milestone
Blueprint V1: shared Next.js application, four role-scoped portals, Supabase Auth/Postgres/private Storage, optional server-side AI, Vercel and eventual PWA.
## Run locally
Use Node.js 22. Run npm install, npm run typecheck, npm run build, npm run dev.
## Status
Public responsive landing page and brand tokens implemented. No authentication, student data, live courses, or deployment yet. Font families have fallback fonts until assets are configured. shadcn/ui integration and lockfile pending.
## Next
Configure Supabase and versioned migrations; deny access by default; provision privileged roles only through trusted server processes. Use distinct URL prefixes /student, /parent, /school, /admin to avoid Next.js route-group collisions. Verify parent links, school scope, consent and private submissions before pilot. No external AI calls or child data until safety review.
## Verification
Dependency installation, typecheck, build and browser accessibility checks must pass before merge.