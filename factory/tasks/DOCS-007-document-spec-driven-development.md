# DOCS-007 Document spec-driven development

- Owner and independent reviewer — Documentation agent, separate reviewing agent and project owner
- Spec or issue and revision — Self-contained DOCS-007, revision 1
- Dependencies and accepted inputs — ADR-0003 for record numbering, main at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 require criteria before Build and stay consistent with CONTRIBUTING.md. AC-02 cover a wrong requirement found during Build.
- Allowed paths, exclusions and permissions — docs/adr/ADR-0004-use-spec-driven-development.md, and this Task. No game changes. Publish PR only.
- Budget and stop conditions — One documentation change. Stop if it contradicts an accepted decision.

## Build

- Smallest change and recovery steps — Add one ADR. Revert the commit to roll back.

## Verify

- Revision and changed paths — Revision 1. Base is main at a25d2c3 plus any parent PRs in the stack. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Compare rules with CONTRIBUTING.md and validate ADR structure. See the PR for observed results.
- Remaining risks, learning and handoff — Watch for unnecessary Specs on small changes.
