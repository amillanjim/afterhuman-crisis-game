# DOCS-008 Document AI test-driven development

- Owner and independent reviewer — Documentation agent, separate reviewing agent and project owner
- Spec or issue and revision — Self-contained DOCS-008, revision 1
- Dependencies and accepted inputs — ADR-0004 for record numbering, main at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 cover red, green and refactor. AC-02 prohibit weakened checks and cover variable AI output. A rule that accepts tests that never failed does not pass review.
- Allowed paths, exclusions and permissions — docs/adr/ADR-0005-use-ai-test-driven-development.md, and this Task. No game changes. Publish PR only.
- Budget and stop conditions — One documentation change. Stop if it contradicts an accepted decision.

## Build

- Smallest change and recovery steps — Add one ADR. Revert the commit to roll back.

## Verify

- Revision and changed paths — Revision 1. Base is main at a25d2c3 plus any parent PRs in the stack. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Compare rules with AGENTS.md and validate ADR structure. See the PR for observed results.
- Remaining risks, learning and handoff — Confirm the interpretation of AI test-driven development with the owner.
