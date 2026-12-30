# DOCS-006 Define agentic lifecycle

- Owner and independent reviewer — Documentation agent, separate reviewing agent and project owner
- Spec or issue and revision — Self-contained DOCS-006, revision 1
- Dependencies and accepted inputs — ADR-0001 for record numbering, main at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 cover the six supplied stages. AC-02 preserve Plan, Build and Verify. AC-03 define where failures return. A stage without an exit condition fails review.
- Allowed paths, exclusions and permissions — docs/adr/ADR-0002-adopt-a-six-stage-lifecycle.md, factory/WORKFLOW.md and this Task. No game changes. Publish PR only.
- Budget and stop conditions — One documentation change. Stop if it contradicts an accepted decision.

## Build

- Smallest change and recovery steps — Add one ADR and the lifecycle guide. Revert the commit to roll back.

## Verify

- Revision and changed paths — Revision 1. Base is main at a25d2c3 plus any parent PRs in the stack. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Compare the guide with the supplied diagram, resolve links and validate ADR structure. See the PR for observed results.
- Remaining risks, learning and handoff — Release authority and release records remain open.
