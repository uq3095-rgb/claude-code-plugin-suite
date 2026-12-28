---
name: repository-audit
description: Audit a software repository's architecture, implementation, security posture, dependencies, and test coverage. Use when asked to inspect a codebase, assess readiness, or create an evidence-backed engineering report.
---

# Repository Audit

## Operating rules
1. Establish repository root, language, framework, package manager, and entry points before drawing conclusions.
2. Inspect actual files; do not infer implementation from filenames, README claims, badges, or deployment status.
3. Start read-only. Do not install packages, execute scripts, change files, contact production, or deploy unless explicitly authorized and permitted.
4. Treat `.env`, credentials, keys, tokens, and production data as sensitive. Never print secret values.
5. Separate confirmed findings, likely risks, and unknowns. Attach file paths and line references where possible.
6. Prioritize by severity and exploitability; explain impact and remediation.
7. Claim a test passed only after observing its command and exit status.

## Workflow
Map structure and commands; inspect manifests and lockfiles; trace entry points, auth, persistence, integrations, and deployment; review validation, errors, logging, and secrets; inspect tests; run only safe authorized checks.

## Output
Provide executive summary, architecture map, prioritized findings, verification matrix, and next steps. Each finding needs severity, evidence, impact, remediation, and verification method. Never fabricate line numbers.
