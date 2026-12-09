# ZIRO AI Patashala: project checklist

Snapshot: December 9, 2026 (India time). A draft pull request or feature branch is not a release. No real learner records were used for this preview.

## Done at preview level

- [x] Product foundation, brand palette and responsive public landing page: [draft PR #1](https://github.com/Shivasri137/ziroaipatshalaapp/pull/1).
- [x] Student learning preview: three age tracks (Explorer 7–10, Creator 11–14, Innovator 15–18), course and lesson screens, interactive activities, quizzes, Mission Lab, project drafts, progress and achievements previews, a curated AI Buddy preview, and a profile shell. These are not proof of live enrollment, AI, persistence or certificate issuance. [Draft PR #2](https://github.com/Shivasri137/ziroaipatshalaapp/pull/2).
- [x] Child-first dashboard and Mission Lab draft: age-labeled starters, no age prompt on the dashboard, simple instructions, clear privacy guidance, mobile and desktop catalog, and a five-minute poster exercise. [Draft PR #3](https://github.com/Shivasri137/ziroaipatshalaapp/pull/3).
- [x] Platform code exists on the feature branch: Supabase schemas and migrations, shared login and role guards, parent/school/admin views, reports and CSV export. A local build was reported passing; the live flows are not verified. [Reports commit](https://github.com/Shivasri137/ziroaipatshalaapp/commit/a271a00ffa6f2b2e38f4de39c50cd93adfa9ba6a).

## Ongoing

- [ ] Child-first redesign of remaining student screens: quiz flows, projects, progress, certificates, AI Buddy and profile. Use pictures and short steps for Explorer, practical guided missions for Creator, and greater independence and explanation for Innovator. Review language with educators and check keyboard use, focus, screen-reader names, contrast and small-phone layouts.
- [ ] Review parent, school and admin screens separately as adult tools; keep them straightforward and prevent them from looking like student workspaces.
- [ ] Integrate student and platform branches on a development checkout after agreeing on one Next.js version. Leave draft PRs and production untouched until combined checks pass.
- [ ] Confirm a shared development Supabase project or use a disposable local stack, run migrations and use fictional student, parent, school and admin accounts.

## Pending before a real school pilot

- [ ] Verify real sign-in, account recovery and logout for each role; verify linked parent consent, age-appropriate enrollment, role isolation and school boundaries using test users.
- [ ] Connect student profile and dashboard to server-controlled identity and consent-aware data. Verify protected enrollment, progress, project submission and storage, and certificate issuance; do not imply they work in preview.
- [ ] Retest reports/export at runtime. The last workstream tests reported errors and missing local environment configuration; a fix has not been verified.
- [ ] Keep live AI disabled until age-appropriate behavior, handling of unsafe requests, privacy safeguards and an adult escalation path are tested. Avoid private learner details in AI prompts.
- [ ] Review what learner data is necessary, who can see it, and how retention, deletion, access requests, logs and incidents will be handled. No real student data until these safeguards and parent/school onboarding are approved and tested.
- [ ] Run full device/accessibility, integration and authorization checks; review a staging deployment, school-facing content and pilot setup before production release.

## Student UI-only pass

- Learning Paths has a no-age-input path picker, three child-friendly starters, an optional guide and a filtered topic map.
- The Course Library distinguishes ready lessons from outlines and can filter to lessons children can actually play.
- The lesson reader puts content first, shows named steps, and explicitly labels completion as preview-only.
- Verified a production build, TypeScript and 25 unit tests. Browser smoke tests at 320, 390 and 1280 px checked keyboard path switching, lesson navigation, course filters and no write requests.
- Account setup, hosted services, merging and deployment are outside this UI pass.
- Creator practice now leads directly to the prewritten poster mission. Explorer can predict the fruit sorter’s mistake on a lime and learn why the rule fails.
