# Day 14 — Release gate
Preview only. Do not deploy for real students until shared auth, consent, RLS, private storage, persistent records, approved curriculum and child safety review are complete. Live AI and official certificates remain disabled. Quiz scoring is practice only; explanations are public after grading. No verified rewards from client records.

## Verification commands (Node 22)
```sh
npm install
node --experimental-strip-types --experimental-specifier-resolution=node --test tests/student-*.test.mts
npm run typecheck
npm run build
npm audit --audit-level=high
```
Use a committed lockfile and npm ci once foundation owner provides it. Test all student routes at 375, 768 and 1440px, keyboard navigation, invalid IDs, loading/error states, API malformed/oversized requests, and cross-account denial after integration. Vercel preview only with access protection; no real child data. No production deployment authorized by this checklist.
