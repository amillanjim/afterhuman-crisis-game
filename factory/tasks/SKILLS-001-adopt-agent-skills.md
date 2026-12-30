# SKILLS-001 Adopt agent skills

- Owner and independent reviewer — Documentation agent, separate reviewing agent and project owner
- Spec or issue and revision — Self-contained SKILLS-001, revision 1
- Dependencies and accepted inputs — ADR-0002 for record numbering, main at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 copy an exact upstream commit with its license. AC-02 load the skills without enabling hooks. AC-03 pass the skill checks and report failures. AC-04 document precedence and hook effects. AC-05 exempt only eval fixtures from Task validation.
- Allowed paths, exclusions and permissions — docs/adr/ADR-0003-source-skills-from-agent-skills.md, factory/agent-skills, factory/SKILLS.md, factory/check-skills.sh, .claude/skills/agent-skills, .github/validate.py, .github/test_validate.py and this Task. No game changes. Publish PR only.
- Budget and stop conditions — One documentation change. Stop if it contradicts an accepted decision.

## Build

- Smallest change and recovery steps — Copy the files, link them for Claude Code, add a guide, a check script and one ADR, and exempt eval fixtures in the validator. Revert the commit to roll back.

## Verify

- Revision and changed paths — Revision 1. Base is main at a25d2c3 plus any parent PRs in the stack. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Compare the copy with upstream, list loaded plugins, run factory/check-skills.sh and break one skill to confirm a failure. See the PR for observed results.
- Remaining risks, learning and handoff — Adapting skill defaults, behavioral evals, hook activation and CI integration remain.
