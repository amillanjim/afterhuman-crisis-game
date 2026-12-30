# DOCS-005 Document factory boundary

- Owner and independent reviewer — Documentation agent, separate reviewing agent and project owner
- Spec or issue and revision — Self-contained DOCS-005, revision 1
- Dependencies and accepted inputs — main at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 state the boundary in both directions. AC-02 define Know, Do and Verify. A rule that lets the game depend on the factory fails review.
- Allowed paths, exclusions and permissions — docs/adr/ADR-0001-keep-the-factory-portable.md, and this Task. No game changes. Publish PR only.
- Budget and stop conditions — One documentation change. Stop if it contradicts an accepted decision.

## Build

- Smallest change and recovery steps — Add one ADR. Revert the commit to roll back.

## Verify

- Revision and changed paths — Revision 1. Base is main at a25d2c3 plus any parent PRs in the stack. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Validate ADR structure and review each rule against both criteria. See the PR for observed results.
- Remaining risks, learning and handoff — Portability is unproven. Test it in a second repository.
