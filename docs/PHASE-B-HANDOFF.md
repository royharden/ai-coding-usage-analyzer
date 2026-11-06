# Phase B handoff

Logical project: bolt-ai-coding-usage-analyzer.
Inner repository branch: `gdl05-activation-001`.
Accepted activation candidate: `019e42147b467c3104b93b9a63b1583608c036c6`.
Work: `ai-coding-usage-analyzer-phase-b-001`.
Builder: `paired-grok-20261106-gdl46-05`.
Reviewer seat: GRV06. This file does not accept the work.

This commit adopts exact-session autosave in `AGENTS.md`. Exports use `--format both`. The private root is the outer shell `.chatexports`. A Factory coordination seat also copies the same session to SoftwareFactory `.chatexports`. Transcripts stay out of this public tree.

The carried behavior obligation is the existing `npm test` suite. Two full runs on this host timed out the dev-hash oracle in `tests/eval/manifest.test.ts` at 60s (about 60.3s and 62.7s) while the rest passed. The same file passed alone in 59.3s. The suite timeout is now 120s so that existing check can finish. The naive accounting-control comparison also has its own 180s limit after a full-suite run stopped it at 60s. Eval as a separate command, held-out, a dev server, Deno deploy, Supabase, live or paid model calls, audit remediation, and the frozen-fixture secret scan stay outside this slice. Do not push. Do not open another repository.
