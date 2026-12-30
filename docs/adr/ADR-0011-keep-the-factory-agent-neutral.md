---
id: ADR-0011
title: "Keep the factory agent-neutral"
status: proposed
date: "2026-12-30"
contexts: ["Factory"]
scope: ["factory/**", ".agents/**", "AGENTS.md"]
decision: "Build every factory skill, role, reference and eval once, in open formats that any coding agent can use."
rules:
  - id: R1
    must: "Keep one source for each skill and role, written as portable SKILL.md files and plain Markdown."
  - id: R2
    must_not: "Add folders, commands, tools, settings or frontmatter that only one host understands to the factory."
  - id: R3
    must: "Expose the skills through .agents/skills, and name them in AGENTS.md for hosts that do not read that folder."
  - id: R4
    must: "Describe actions by their result, and state what to do when a host cannot start a separate agent."
  - id: R5
    must: "Run behavioral evals through a configurable agent command."
contracts: []
verification:
  - rule_ids: [R1, R2]
    check: "Run factory/check-skills.sh and confirm that validate-lifecycle passes. Search the repository for host-specific folders."
  - rule_ids: [R3]
    check: "Run factory/check-skills.sh and confirm that skills-folder passes. Check that AGENTS.md links the skills guide."
  - rule_ids: [R4]
    check: "Review procedure: read each step that starts another agent and confirm it names an alternative."
  - rule_ids: [R5]
    check: "Run factory/check-skills.sh and confirm that the unit tests run an eval through an ordinary shell command."
references: ["AGENTS.md", "factory/SKILLS.md", "factory/agent-skills/references/orchestration-patterns.md", "docs/adr/ADR-0001-keep-the-factory-portable.md", "https://agentskills.io/client-implementation/adding-skills-support"]
supersedes: []
superseded_by: null
---

# Keep the factory agent-neutral

## Context and rationale

Different coding agents will build this project. The copied skills came with commands, agent definitions, hooks and evals for particular hosts, so most of the process worked in only one of them. Three copies of each command also had to stay in step.

The [Agent Skills format](https://agentskills.io/client-implementation/adding-skills-support) is shared by several agents, and it recommends `.agents/skills` as a common location. `AGENTS.md` serves agents that do not read that folder.

We considered keeping a thin adapter for each host. Adapters give shortcuts and stronger limits, but each one needs its own upkeep and testing, and agents without an adapter would follow a weaker process. Commands therefore became procedures inside the skills, and agent definitions became role files.

## Consequences

- Every agent follows the same procedures and roles.
- A project adds no files when it starts using another agent.
- There are no shortcuts such as `/verify`. People name the skill or describe the work.
- The factory cannot make a host block file editing. A Verifier or Reviewer works under written limits, and whoever starts it confirms that the candidate did not change.
- Automation that depends on a host's hooks stays out of the factory. Checks run as ordinary scripts.
- Behavioral evals see each agent's transcript in its own format, so the runner adds the Git changes as common evidence.
