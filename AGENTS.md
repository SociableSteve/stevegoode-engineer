# Website agent instructions

This repository owns one independently deployed Steve Goode website. Keep application content and routing here; use the versioned shared design system for components and styling. Do not copy its implementation or import private strategy.

- Read the repository README, technical decisions and relevant code/tests before changes. Use British English in public copy and keep scope within the agreed product intent. Preserve unrelated work and never bypass review or deployment controls.
- Prefer static output and minimal client JavaScript. Use the selected framework and locked shared package version; request shared component changes in the design-system repository. Do not add a backend, analytics, email service or new infrastructure without an explicit need and approval.
- Use semantic HTML, native controls, keyboard/focus, contrast, theme/system appearance and responsive reflow. Add meaningful regression and accessibility tests for changed journeys. Automated scans complement manual review.
- Keep research claims, references and publication status accurate; never expose private notes, secrets or fabricated findings. Changes to public content need appropriate editorial review.
- Use Node 26 (26.3.0 or newer within major 26) and `npm ci`. Run `lint`, `format:check`, `typecheck`, `test:coverage`, `build`, `test:e2e` and the dependency audit. Use the repository's agreed coverage targets; never weaken gates or force incompatible dependencies. Report actual validation and remaining limitations.
- Open a PR with outcome, risks and evidence. Deploy only verified artefacts; isolate production and previews, do not run untrusted PR code with credentials, and preserve stale-head checks, cleanup scope and rollback. A green build alone is not proof of deployment. Do not publish, change credentials or alter production configuration without authorisation.
- Treat AI review findings as hypotheses until verified against source, tests or CI. Respond with evidence, fix valid findings and record follow-up; keep human approval for material decisions.
