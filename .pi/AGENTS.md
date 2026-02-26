# Product System — Active Project

> This project uses the Product Creation System.
> The agent MUST follow the workflow below. No code before Gates 1 and 2 are approved.

## Workflow

### Gate 1: Spec
Use skill `product-specify` (read `~/.pi/agent/skills/product-specify/SKILL.md`).
- Output: `.pi/specs/<id>/spec.md`
- Present to operator in Portuguese
- Wait for approval before proceeding

### Gate 2: Plan
Use skill `auto-plan` (read `~/.pi/agent/skills/auto-plan/SKILL.md`).
- Output: `.pi/specs/<id>/plan.md`
- Present to operator in Portuguese
- Wait for approval before proceeding

### Gate 3: Build + Review
Use skill `build-loop` (read `~/.pi/agent/skills/build-loop/SKILL.md`).
- One task = one commit
- Self-review after all tasks
- Use skill `product-validate` for final check

### Rules
- Research BEFORE specifying: if the operator mentions a reference, study it in depth first
- Use the `ask` tool for gate approvals (interactive selection). Do NOT use the `interview` tool or any form/wizard.
- All artifacts (specs, plans, code, commits) in ENGLISH. Only operator communication in Portuguese.

### References
- Product Constitution: `~/.pi/agent/product-constitution.md`
- Review Guidelines: `~/.pi/agent/REVIEW_GUIDELINES.md`
- Engineering Constitution: `.pi/engineering-constitution.md`

## Product Context

<!-- FILL THIS SECTION after /setup completes -->
