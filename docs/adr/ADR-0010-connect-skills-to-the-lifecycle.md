---
id: ADR-0010
title: "Connect skills to the lifecycle"
status: proposed
date: "2026-12-29"
contexts: ["Factory"]
scope: ["factory/**", "factory.json", "AGENTS.md"]
decision: "Give every factory skill a lifecycle stage and role, and supply project facts through a profile."
rules:
  - id: R1
    must: "Assign every skill a stage and a role, and every stage a main skill, in lifecycle.json."
  - id: R2
    must: "Read record paths, product capabilities, branch format and approval authority from the project profile."
  - id: R3
    must_not: "Put this project's names, rules or paths in a reusable skill or role file."
  - id: R4
    must: "Run Verify and Review in a fresh context that did not build the candidate, and confirm that the candidate did not change."
  - id: R5
    must_not: "Count work from the Build stage, including its tests, as independent verification."
contracts: []
verification:
  - rule_ids: [R1, R2, R4]
    check: "Run factory/check-skills.sh and confirm that validate-lifecycle passes."
  - rule_ids: [R3]
    check: "Run factory/check-skills.sh, then search factory/agent-skills for this project's name and rules."
  - rule_ids: [R4, R5]
    check: "Review procedure: compare the Builder, Verifier and Reviewer sessions recorded for a candidate."
references: ["factory.json", "factory/agent-skills/lifecycle.json", "factory/WORKFLOW.md", "factory/SKILLS.md", "factory/agent-skills/references/lifecycle-contract.md", "docs/adr/ADR-0001-keep-the-factory-portable.md", "docs/adr/ADR-0006-verify-with-an-independent-agent.md"]
supersedes: []
superseded_by: null
---

# Connect skills to the lifecycle

## Context and rationale

The copied skills came with their own sequence, file paths and approval habits. Their test command wrote code and also counted as Verify, their review ran in the session that built the change, and their paths did not match this repository. An agent following them would break our rules without noticing.

A table of exceptions left each agent to resolve the conflicts. Hard-coding our paths would have fixed them here but made the skills useless in another project. A profile keeps the skills portable and gives each project one place for its facts.

The profile adds three locations that had no convention: `docs/ideas/` for early directions, `docs/plans/` for the order of Tasks and `CONSTRAINTS.md` for the quality bar.

## Consequences

- Each skill states when it applies, what it receives and what comes next.
- Verify has its own skill and role. This adds an agent run to every Task.
- Web skills stay available but unused until the product has a web interface.
- Written limits do not stop an agent from changing files. Whoever starts a Verifier or Reviewer compares the candidate before and after.
- Upstream updates need a manual merge, because every skill now has local changes.
- The checks cover structure. Behavioral evals must still show that agents follow the skills.

## Example (optional)

A Builder finishes a Task and records its candidate revision. Another session follows the starting procedure in `independent-verification` and gives a fresh agent the Task, criteria and revision. The Verifier finds that one criterion fails and returns it to Build. The Builder's next candidate goes to a new Verifier.
