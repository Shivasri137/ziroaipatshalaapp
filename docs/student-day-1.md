# Student portal — Day 1 (2026-12-06)
Stacked on the unmerged product foundation. This is a public, non-personal UI preview only; no real student data, authentication bypass, AI calls, or database writes. Future routes are visibly disabled until implemented.
## Integration gates
Module 2 must provide server-side student identity and role checks, consent/eligibility, Supabase client, RLS policies, and agreed API contracts before any private student data is loaded. Keep shared auth, schema and root design configuration under coordinated ownership. The current student layout is not an authorization boundary.
## Verification
Run Node 22, npm install, npm run typecheck, npm run build, npm run dev. Open /student and /student/dashboard; verify redirect, desktop navigation, mobile menu, keyboard focus and skip link, 320px viewport, and no personal data. No shadcn dependency or font assets added yet; coordinate shared setup. Do not merge until foundation and student checks pass.
