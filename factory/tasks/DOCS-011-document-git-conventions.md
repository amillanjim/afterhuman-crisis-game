# DOCS-011 Document Git conventions

- Owner and independent reviewer — Documentation agent, separate reviewing agent and project owner
- Spec or issue and revision — Self-contained DOCS-011, revision 1
- Dependencies and accepted inputs — ADR-0007 for record numbering, main at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 match current conventions and branch rules. AC-02 avoid a second source of formats. A rule that contradicts CONTRIBUTING.md fails review.
- Allowed paths, exclusions and permissions — docs/adr/ADR-0008-use-traceable-git-conventions.md, and this Task. No game changes. Publish PR only.
- Budget and stop conditions — One documentation change. Stop if it contradicts an accepted decision.

## Build

- Smallest change and recovery steps — Add one ADR. Revert the commit to roll back.

## Verify

- Revision and changed paths — Revision 1. Base is main at a25d2c3 plus any parent PRs in the stack. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Compare rules with CONTRIBUTING.md, the validator and active GitHub rulesets. See the PR for observed results.
- Remaining risks, learning and handoff — Secret detection and worktree checks remain manual.
