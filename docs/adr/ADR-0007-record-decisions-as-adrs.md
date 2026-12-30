---
id: ADR-0007
title: "Record architecture decisions as ADRs"
status: proposed
date: "2026-12-29"
contexts: ["Factory", "Game"]
scope: ["docs/adr/**"]
decision: "Record each architecture decision in one agent-readable ADR and let only accepted records govern work."
rules:
  - id: R1
    must: "Record one architectural choice per ADR using the project template."
  - id: R2
    must: "Apply only accepted ADRs whose scope matches the work."
  - id: R3
    must_not: "Let a proposal authorize its own implementation or acceptance."
  - id: R4
    must: "Replace a decision with a new ADR and preserve the original record."
contracts: []
verification:
  - rule_ids: [R1, R4]
    check: "Contribution rules check in .github/validate.py for structure and links, plus review of the content."
  - rule_ids: [R2, R3]
    check: "Review procedure: trace each applied rule to an accepted ADR and its approving PR."
references: ["CONTRIBUTING.md", "docs/adr/template.md"]
supersedes: []
superseded_by: null
---

# Record architecture decisions as ADRs

## Context and rationale

Agents start each session without memory of earlier conversations. They need to find the decisions that apply, follow exact rules and see why an option was rejected.

The ADR format separates these needs. YAML front matter holds the scope and rules for selection, and Markdown holds the rationale for when it is needed. A single architecture document would be easier to read in full, but harder to load selectively and to track as decisions change.

[The contributing guide](../../CONTRIBUTING.md#adrs) remains the source for the format and lifecycle. This record explains the choice and does not repeat those instructions.

## Consequences

- Agents can load the relevant rules without reading every document.
- Replaced decisions stay available as history.
- New records start as `proposed`, so accepting one takes a second reviewed change.
- The validator checks structure and links. Reviewers still judge whether a decision is sound.
- Revisit the format if agents miss applicable rules or load too many irrelevant ones.
