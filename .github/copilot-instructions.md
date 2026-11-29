# Copilot review instructions

Apply `AGENTS.md` and the repository's documented technical and editorial decisions.

- Prioritise correctness, regressions, accessibility, privacy, security, content integrity and maintainability. Skip style already enforced by tooling.
- Identify the precise code path, triggering condition and impact. Separate confirmed defects from hypotheses. Suggest a focused fix or verification; avoid claiming a failure without evidence. Passing tests do not automatically establish that the intended path was exercised.
- Check reuse of the shared design-system package, semantic HTML, keyboard/focus, light/dark and responsive behaviour, links, content metadata and canonical URLs. Flag unsupported factual claims or private information in published content.
- Check lockfile and peer compatibility, meaningful tests and the build artefact; never recommend forcing incompatible dependencies or weakening gates.
- For CI/CD, review least privilege, trusted checkout, artefact provenance, secret isolation, stale inputs, concurrency, close/reopen/retarget races, cleanup scope and failure handling. Distinguish green build from reachable deployment.
- Label impact (blocking defect, non-blocking improvement or question) and prefer actionable findings over speculation or duplicates. Do not suggest bypassing human decisions or repository protections.
