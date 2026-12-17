# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Source of Truth
- Always refer to the **Design PRD** (`docs/design-prd.md`) before planning or building anything.
- Keep every change aligned with the PRD; if a request conflicts with it, flag it before proceeding.
- If the PRD is missing or unclear on something, ask instead of guessing.

## Git Rules
- **Never commit without asking first.** Always get explicit approval before every commit.
- Never push without asking.
- Do **not** add Claude (or any AI) as a co-author — no `Co-Authored-By` lines, no "Generated with" footers in commits or PRs.

### Commit Message Format
- **Title:** short and clear (aim for ≤ 50 chars), imperative mood — e.g. `Add login screen`.
- **Body:** no long paragraphs — only brief bullet points:
  ```
  Add login screen

  - Add email/password form
  - Validate inputs on submit
  - Route to dashboard on success
  ```

### Feature Additions
- Every feature commit/PR must include a **screenshot** of the feature working.
- Save screenshots under `docs/screenshots/` and reference them in the PR description.
