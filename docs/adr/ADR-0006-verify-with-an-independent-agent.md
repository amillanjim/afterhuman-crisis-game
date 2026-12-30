---
id: ADR-0006
title: "Verify with an independent agent"
status: proposed
date: "2026-12-29"
contexts: ["Factory", "Game"]
scope: ["factory/**", "game/**", "docs/**"]
decision: "Have an agent that did not implement the Task verify every candidate."
rules:
  - id: R1
    must: "Assign Verify and Review to agents that did not plan the fix, write the code or edit the candidate."
  - id: R2
    must: "Start the verifier in a fresh context with the criteria, applicable rules and exact candidate revision."
  - id: R3
    must_not: "Accept the implementer's summary or reported results as verification evidence."
  - id: R4
    must_not: "Let the verifier change the candidate. Return each failure to the stage that owns the problem."
  - id: R5
    must: "Record the verifier, candidate revision and observed result for each criterion."
  - id: R6
    must: "Repeat affected verification when the candidate changes."
contracts: []
verification:
  - rule_ids: [R1, R2]
    check: "Review procedure: compare the implementer and verifier sessions recorded for the candidate, and the inputs given to the verifier."
  - rule_ids: [R3, R5, R6]
    check: "Review procedure: match each reported result to an executed check on the current candidate revision."
  - rule_ids: [R4]
    check: "Review procedure: confirm the verifier authored no commit in the candidate."
references: ["AGENTS.md", "factory/WORKFLOW.md"]
supersedes: []
superseded_by: null
---

# Verify with an independent agent

## Context and rationale

The agent that wrote a change carries its own assumptions into any check of it. It can repeat a misreading of the criterion and report success with confidence. A separate agent starts from the requirements and observes the result directly.

The implementer still runs its own checks during Build for fast feedback. They show that the candidate is ready to verify and do not replace verification.

Human review of every candidate would be more independent, but it would limit how much of the lifecycle agents can operate. People keep the decisions that require their authority.

## Consequences

- Each Task needs at least two agent sessions, which adds cost and time.
- The verifier can diagnose a failure. The fix belongs to the stage that owns the problem, usually Build, so that the verifier never approves its own work.
- Separate sessions of the same model can share blind spots. Use deterministic checks where possible and measure escaped defects.
- The separation relies on review until the factory can enforce agent identities and permissions.

## Example (optional)

Agent A implements a Task. Agent B runs the checks and finds a defect. Under R4, B reports it and A fixes it. Under R6, B or another independent agent verifies the new revision.
