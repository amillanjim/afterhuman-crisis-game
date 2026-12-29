---
# Copy to docs/adr/NNNN-short-title.md. Use the next free ID and one decision per file.
# Replace placeholders. Use [] for empty lists and null for inapplicable optional fields.
id: ADR-NNNN
title: "<One architectural decision>"
status: proposed  # proposed | accepted | rejected | deprecated | superseded
version: 1  # Increment for clarifications. Use a new ID for a different decision.
owner: "<Accountable role>"
date: "YYYY-MM-DD"
review_ref: null  # Link the designated human's review before acceptance.

# Match by ID, domain, path, contract or dependency. Tags aid discovery only.
contexts: ["<Bounded context>"]
scope: ["<Repository-relative path or glob>"]
tags: ["<Search term>"]
contracts:
  - ref: "<Path or URI to the authoritative schema or interface>"
    version: "<Exact contract version>"
    owner: "<Owning domain>"
    consumers: ["<Affected consumer>"]
    compatibility: "<Compatibility requirement>"
supersedes: []  # Earlier ADR IDs replaced by this decision.
superseded_by: null  # Set to the accepted successor ID in the same PR.

context:
  problem: "<What problem must we solve and what failure must we prevent?>"
  constraints: ["<Relevant constraint>"]
  out_of_scope: ["<Explicit exclusion>"]
decision:
  choice: "<State one decision>"
  rationale: "<Explain why it fits the constraints>"
  source: "<Spec or issue with revision>"

mandatory_constraints:
  - id: R1
    instruction: "<Use an imperative with an observable outcome>"
prohibited_patterns:
  - id: R2
    instruction: "<State the prohibited action>"
    alternative: "<Permitted approach>"
references: []  # Advisory examples only. Include path and revision when available.

# Cover every rule ID. A planned check provides no evidence of enforcement.
verification:
  - rule_id: R1
    method: automated  # automated | manual
    check: "<Test or validation command>"
    status: planned  # planned | enforced
    expected_result: "<Observable result>"
    failing_example: "<Case the check must reject>"
    evidence: null  # Link to results for the reviewed revision.
  - rule_id: R2
    method: manual
    check: "<Independent review procedure>"
    reviewer: "<Independent reviewer role>"
    status: planned
    expected_result: "<Observable result>"
    failing_example: "<Counterexample the reviewer must catch>"
    evidence: null

alternatives:
  - option: "<Other viable choice>"
    trade_offs: "<Compare against the same decision criteria>"
consequences:
  benefits: ["<Expected benefit>"]
  costs: ["<Cost or limitation>"]
  risks: ["<Risk and mitigation>"]
  migration: null
  recovery: "<How to reverse the change>"

# Only accepted decisions govern their scope. Preserve history and link replacements both ways.
lifecycle:
  approver: "<Designated human approver>"
  review_trigger: "<Condition that warrants reconsideration>"
  transition: null  # Required when deprecated. Include migration instructions and owner.
  end_condition: null  # Required when deprecated. Specify when the transition ends.
---

# <Decision title>

<!-- Replace these prompts before review. Keep the YAML front matter authoritative.
Use the narrative for context and examples. Refer to rules by ID. -->

## Why this decision matters

Describe the situation that led to the decision. Who is affected? What would go wrong if the team did nothing?

## How it works in practice

Walk through a concrete example. Refer to the relevant rule IDs and show what a reviewer would observe in a passing and a failing case.

## Trade-offs and follow-up

Explain why the closest alternative fell short. Describe the cost we accept and what new evidence would lead us to reconsider.
