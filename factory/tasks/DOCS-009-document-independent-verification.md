# DOCS-009 Document independent verification

- Owner and independent reviewer — Documentation agent, separate reviewing agent and project owner
- Spec or issue and revision — Self-contained DOCS-009, revision 1
- Dependencies and accepted inputs — ADR-0005 for record numbering, main at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 separate implementer and verifier. AC-02 define what happens after a failure or a new revision. Self-reported success fails review.
- Allowed paths, exclusions and permissions — docs/adr/ADR-0006-verify-with-an-independent-agent.md, and this Task. No game changes. Publish PR only.
- Budget and stop conditions — One documentation change. Stop if it contradicts an accepted decision.

## Build

- Smallest change and recovery steps — Add one ADR. Revert the commit to roll back.

## Verify

- Revision and changed paths — Revision 1. Base is main at a25d2c3 plus any parent PRs in the stack. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Compare rules with AGENTS.md and the lifecycle guide, then validate ADR structure. See the PR for observed results.
- Remaining risks, learning and handoff — Enforcement of agent identity remains.
