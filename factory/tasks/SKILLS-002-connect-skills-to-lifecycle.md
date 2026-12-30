# SKILLS-002 Connect skills to lifecycle

- Owner and independent reviewer — Factory agent, separate verifying agent and project owner
- Spec or issue and revision — Self-contained SKILLS-002, revision 1
- Dependencies and accepted inputs — ADR-0001 to ADR-0009 as proposed in the parent PRs, and the skills copied by SKILLS-001

## Plan

- Acceptance criteria and failure case — AC-01 give all 27 skills and 11 commands a stage, and each skill a role, input, output and next step. AC-02 read project paths, capabilities and authority from a profile, with no project facts in the reusable skills. AC-03 run Verify and Review in a fresh agent without file editing tools, and keep the test command in Build. AC-04 add an eval method for AI behavior to the test-first skill. AC-05 remove skill instructions that conflict with the lifecycle, approval authority or Git rules. AC-06 connect AGENTS.md to the workflow, skills and profile. AC-07 add an automatic check that fails on the original skills and passes on the adapted ones. A skill without a stage, a Builder that verifies its own work or a fixed project path fails review.
- Allowed paths, exclusions and permissions — AGENTS.md, factory.json, factory/, docs/adr/ADR-0010-connect-skills-to-the-lifecycle.md, and the R4 check in docs/adr/ADR-0003-source-skills-from-agent-skills.md. Hooks stay inactive. No game changes. Publish PR only.
- Budget and stop conditions — One change to the factory. Stop if a skill needs a decision that no ADR covers. Do not run behavioral evals, which start paid agents.

## Build

- Smallest change and recovery steps — Add the profile, lifecycle map, contract and check, then adapt each skill, command and agent in place. Revert the commit to restore the original skills.

## Verify

- Revision and changed paths — Revision 1. Base is the head of the DOCS-012 PR. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Run factory/check-skills.sh and the contribution validator. Compare each skill with the lifecycle contract. See the PR for observed results.
- Remaining risks, learning and handoff — Behavioral evals and live command runs are still needed to show that agents follow the adapted skills.
