---
id: ADR-NNNN
title: "<Decision title>"
status: proposed
date: "YYYY-MM-DD"
contexts: ["<Bounded context>"]
scope: ["<Repository-relative path or glob>"]
decision: "<State one choice in one sentence>"
rules:
  - id: R1
    must: "<Require an observable outcome>"
  - id: R2
    must_not: "<Prohibit a specific action>"
contracts: []  # Use path@revision for each applicable contract.
verification:
  - rule_ids: [R1, R2]
    check: "<Stable check ID or review procedure reference>"
references: []  # Link the source Spec, approved examples or migration guidance.
supersedes: []
superseded_by: null
---

# <Decision title>

## Context and rationale

What problem prompted the decision? Why did this choice fit better than the closest alternative?

## Consequences

What becomes easier or harder? What change would justify revisiting the decision?

## Example (optional)

Show how one rule applies by ID. Describe the permitted alternative when useful.
