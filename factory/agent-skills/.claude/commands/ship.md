---
description: Run the pre-launch checklist via parallel fan-out to specialist personas, then recommend go or no-go
disable-model-invocation: true
---

Invoke the agent-skills:shipping-and-launch skill.

This command covers the **Ship** stage. Read `factory.json` and the project instructions first, following the lifecycle contract in the skill's references.

$ARGUMENTS

`/ship` prepares a release recommendation. The authority named in the profile decides whether to release.

## Phase A — Check the evidence

Confirm that Verify and Review passed for this exact candidate and that no Critical or Required finding is open. If evidence is missing or stale, return to the stage that produces it.

If this session built the candidate, run this command in a new session. If that is impossible, report `BLOCKED`.

## Phase B — Run the release checks in parallel

Start three subagents with the Agent tool in a single turn. Each call passes the persona's `name` as `subagent_type`. Without an Agent tool, use a fresh session for each persona.

1. **`code-reviewer`** — Look for release risks across the whole candidate, including changes that were reviewed separately.
2. **`security-auditor`** — Check vulnerabilities, secrets, permissions and dependencies.
3. **`test-engineer`** — Report coverage gaps in normal, boundary, failure and recovery cases. Ask for a report only, with no edits.

Give each one the candidate revision, Spec and evidence, without your own findings or hints. Specialists do not start other specialists. Skip this phase only when Review already covered the same revision with all three, or when the change touches 2 files or fewer, has fewer than 50 changed lines, and does not touch authentication, permissions, payments, data access or configuration.

## Phase C — Prepare the recommendation

Combine the reports without lowering any severity. Accessibility problems that block a task are also release blockers when the product has a `web-ui`. Check the items in the skill that apply to this product, including configuration, migrations, monitoring, documentation and rollback.

```markdown
## Release Recommendation: GO | NO-GO

- Candidate:
- Authority required:

### Blockers
- [Source, finding, file:line and owning stage]

### Accepted risks
- [Risk, mitigation and who accepted it]

### Rollback plan
- Trigger conditions:
- Rollback procedure:
- Recovery time objective:

### Specialist reports
```

A Critical or High finding from a specialist counts as Critical or Required here. Recommend `NO-GO` while one is open or the rollback plan is missing. Only the release authority can accept a risk.

## Phase D — Stop for authorization

Present the recommendation and stop. Tag, publish or deploy only after the release authority approves this candidate. Then follow the approved steps, watch the agreed signals and record the result. If a trigger condition occurs, roll back and return the failure to the stage that owns it.
