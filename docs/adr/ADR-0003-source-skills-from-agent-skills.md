---
id: ADR-0003
title: "Base factory skills on agent-skills"
status: proposed
date: "2026-12-29"
contexts: ["Factory"]
scope: ["factory/agent-skills/**", "factory/check-skills.sh", "factory/SKILLS.md", ".agents/skills"]
decision: "Copy the skills, evals and tests from addyosmani/agent-skills into the factory and maintain them here."
rules:
  - id: R1
    must: "Record the upstream commit and summarize local changes in factory/SKILLS.md."
  - id: R2
    must: "Pass factory/check-skills.sh before merging any change to the copied files."
  - id: R3
    must: "Preserve the upstream license with the copied files."
  - id: R4
    must: "Apply project rules when they differ from a skill's default."
  - id: R5
    must_not: "Add automation that runs without being asked, such as a hook, without a separate reviewed change that states its effects."
contracts: []
verification:
  - rule_ids: [R1, R3]
    check: "Review procedure: compare factory/agent-skills with the recorded upstream commit and match every difference to the summary."
  - rule_ids: [R2]
    check: "factory/check-skills.sh"
  - rule_ids: [R4]
    check: "Review procedure: compare produced paths and commits with factory.json and the precedence rules in factory/SKILLS.md."
  - rule_ids: [R5]
    check: "Review procedure: search agent settings for hook entries and find the PR that enabled each one."
references: ["factory/SKILLS.md", "https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08"]
supersedes: []
superseded_by: null
---

# Base factory skills on agent-skills

## Context and rationale

The [six-stage lifecycle](ADR-0002-adopt-a-six-stage-lifecycle.md) needs a working method for each stage. The [agent-skills](https://github.com/addyosmani/agent-skills) project provides matching commands and skills, with evals and tests for the skills themselves.

The factory needs to adapt these skills. For example, upstream saves Specs in a fixed `SPEC.md`. The factory needs a configurable location so that each project can use its own, as [ADR-0001](ADR-0001-keep-the-factory-portable.md) requires. Copied files are visible in the repository, work in every clone and can change through normal review.

A Git submodule was the closest alternative. It makes upstream updates easier but leaves only a reference in this repository, needs an extra step in every clone and requires a fork for any adaptation. Installing the plugin from its marketplace has the same limits on adaptation.

Agents find the skills through the link `.agents/skills`, so there is one copy of each skill. [ADR-0011](ADR-0011-keep-the-factory-agent-neutral.md) explains why the upstream commands, agent definitions and hooks are not kept.

## Consequences

- Skills are available in each trusted clone without installation.
- Another project can adopt the skills by copying `factory/agent-skills/` and the link.
- We maintain the copy. Upstream fixes arrive only when someone compares and applies them.
- The first PR is large because it contains the original files. Later PRs show only our changes.
- Skills guide agents and do not enforce rules. Enforcement still needs independent checks.
- Revisit this choice if the copy stays unmodified and tracking upstream becomes the main cost.
