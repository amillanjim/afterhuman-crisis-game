# SKILLS-003 Make skills agent-neutral

- Owner and independent reviewer — Factory agent, separate verifying agent and project owner
- Spec or issue and revision — Self-contained SKILLS-003, revision 1
- Dependencies and accepted inputs — SKILLS-001 and SKILLS-002 merged into main, and the project owner's request to build nothing for a single agent

## Plan

- Acceptance criteria and failure case — AC-01 keep one source for each skill and role, with no folder, command, manifest, hook or frontmatter for one host. AC-02 keep every procedure from the 11 former commands in a skill. AC-03 turn the six agent definitions into role files that any agent can read, and keep Verify and Review independent and free of hints. AC-04 make agents that read .agents/skills find all 27 skills, and lead others there through AGENTS.md. AC-05 run behavioral evals through any agent command. AC-06 add an automatic check that fails on the previous pack and passes on the new one. AC-07 update the guides and ADR-0003 and ADR-0010, and propose ADR-0011. A step that only one host can follow, or a rule lost in the move, fails review.
- Allowed paths, exclusions and permissions — .agents/, .claude/, AGENTS.md, factory/, docs/adr/ADR-0003-source-skills-from-agent-skills.md, docs/adr/ADR-0010-connect-skills-to-the-lifecycle.md and docs/adr/ADR-0011-keep-the-factory-agent-neutral.md. No game changes. Accept no ADR here. Publish PR only.
- Budget and stop conditions — One change to the factory. Stop if a host needs its own files. Do not run behavioral evals, which start paid agents.

## Build

- Smallest change and recovery steps — Write the neutrality check first, then move commands into skills and agents into role files, replace the eval command and remove files for one host. Revert the merge commit to restore them.

## Verify

- Revision and changed paths — Revision 1. Base is main at 576d29e. The candidate is the PR head. Changed paths are the allowed paths above.
- Checks, expected results and observed evidence — Run factory/check-skills.sh and the contribution validator. Compare each former command and agent with its new location. List the skills with an agent that reads .agents/skills. See the PR for observed results.
- Remaining risks, learning and handoff — Hosts cannot be made to block file editing from here, so whoever starts a Verifier compares the candidate before and after. Behavioral evals remain unrun. Accepting the ADRs follows in its own PR.
