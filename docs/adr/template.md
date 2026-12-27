---
id: ADR-NNNN
title: "<One architectural decision>"
status: proposed
version: 1
owner: "<Accountable role>"
date: "YYYY-MM-DD"
review_ref: null
contexts: []
scope: []
tags: []
contracts: []
supersedes: []
superseded_by: null
---

# ADR-NNNN — <One architectural decision>

Use the next unused ID and the same title in both places. Name the file `NNNN-short-title.md`. Fill in the affected bounded contexts, repository-relative path patterns, search tags and contract references with versions. Remove authoring guidance before review.

## Context and problem

What must be decided? Explain the constraint, affected consumers and failure to prevent. Identify the owning domain and what stays outside this decision.

## Decision

State one choice and why it fits. Cite the relevant Spec or issue and revision.

## Mandatory constraints

- R1 — Use an imperative instruction with an observable outcome.

## Prohibited patterns

- R2 — Do not use a specific pattern within the stated scope. Identify the permitted alternative.

## Contracts and references

List the authoritative interface or schema, its owner, compatibility expectations and affected consumers. Link an approved example by path and revision when available. If none exists, say so. Examples are advisory.

## Verification

| Rule | Check or independent review | Expected result | Failing example | Evidence |
| --- | --- | --- | --- | --- |
| R1 | | | | |
| R2 | | | | |

Map every rule to a check. Distinguish planned checks from enforced checks. Identify who verifies any manual criterion.

## Alternatives and consequences

Compare viable alternatives against the same criteria. Record costs, risks, migration steps and recovery.

## Lifecycle

Record a review trigger and owner. Only the designated approver may accept the proposal with a review reference. Preserve the original rationale when replacing a decision.

- `proposed` and `rejected` are informational.
- `accepted` governs the declared scope.
- `deprecated` requires explicit transition guidance and an end condition.
- `superseded` is historical. Set `superseded_by` to the accepted successor and list the old ID in its `supersedes` field in the same PR.
