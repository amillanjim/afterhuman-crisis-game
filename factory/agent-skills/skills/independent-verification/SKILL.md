---
name: independent-verification
description: Verifies a finished candidate built by another agent against its acceptance criteria, from observed evidence and without editing it. Use when a build is handed over for verification, when someone claims a task is complete and that claim needs independent proof, or when a changed candidate must be verified again. Reports pass, fail or not verified for each criterion and returns failures to the stage that owns them.
---

# Independent Verification

## Overview

Prove whether a candidate meets its criteria by observing it yourself. The agent that built it may have misread a criterion in both the code and the tests. A fresh Verifier starts from the requirement and treats the Builder's report as a claim to check.

## Lifecycle Role

| Stage | Role | Applies when |
|---|---|---|
| Verify | Verifier | A candidate is ready and another agent built it |

- **Input:** Exact candidate, criteria and applicable rules
- **Output:** Result with observed evidence for each criterion
- **Next:** Review if every criterion passes. Otherwise the stage that owns the failure

Read [the lifecycle contract](references/shared/lifecycle-contract.md) for project paths, handoffs, independence and authority.

## When to Use

- A Builder hands over a candidate
- A candidate changed after an earlier verification
- Someone reports that a Task is complete without independent evidence

**When NOT to use:** You planned the fix, wrote the code or edited the candidate. Hand it to another agent. Use `test-driven-development` to write tests and code, and `code-review-and-quality` to judge a candidate that already passed.

## Start This Stage

This skill covers the **Verify** stage and has two parts. If you received the brief below, you are the Verifier: go to [The Verification Process](#the-verification-process). Otherwise you are starting the stage: follow these steps and leave the judgment to the Verifier.

Read `factory.json` and the project instructions first, following the lifecycle contract.

1. **Collect the inputs.** Read only the Task and project records. Do not open the code, the diff or the tests in this session. Find the Task, its criteria and Spec revision, the applicable rules, and the base and candidate revisions. If the Task came from an approved plan, include its approved entry from the base revision or the approving pull request. Report `BLOCKED` if one is missing.
2. **Start the Verifier in a fresh context**, even if this session did not build the candidate. Use a separate agent if your host can start one, or a new session. If neither is possible, report `BLOCKED`. When the host offers a mode without file editing that can still run the checks, use it.
   Send only this brief, with the placeholders filled in:

   ```text
   Verify this candidate.
   Role: <absolute path to this skill's references/shared/role-verifier.md>
   Skill: <absolute path to this SKILL.md>
   Repository: <path>
   Task: <path or link>
   Spec: <path or link and revision, or "in the Task">
   Approved plan entry: <location in the base revision or approving pull request, or "none">
   Rules: <instruction files and accepted decisions that apply>
   Checks: <the project's commands>
   Base: <revision>
   Candidate: <revision>
   ```

   Point to the records instead of summarizing them. Do not add what to look for, suspected defects, test gaps, results or opinions, because hints make the judgment less independent. Leave out what the Builder claims.
3. **Confirm that the candidate did not change.** Compare the revision and `git status --porcelain` from before and after. Discard the verdict if the Verifier changed the candidate, and start again with a new Verifier.
4. **Report the verdict as returned.** Do not soften it or fill its gaps. Record it where the lifecycle contract says, with the Verifier and candidate revision.
5. **Route the result.** On a pass, the next stage is Review. On a failure, return it to the stage that owns it. Do not fix it here.

The [verifier role](references/shared/role-verifier.md) holds the Verifier's limits and output.

## The Verification Process

### Step 1: Confirm independence and inputs

Confirm that you did not contribute to the candidate. Collect the Task, criteria, Spec revision, applicable rules and exact candidate revision. If one is missing, report `BLOCKED` and name it.

If the Task file came from an approved plan, compare it with the approved entry in the base revision or the approving pull request, not in the candidate. Any change to the approved planning details, such as scope, criteria, allowed paths, checks, roles, dependencies or stop conditions, fails verification and returns to Plan.

If the request contains hints, suspected defects or claimed results, say so in the report and do not rely on them.

### Step 2: Fix the candidate

Record the revision and confirm that the checkout is clean:

```bash
git rev-parse HEAD
git status --porcelain
```

Evidence from a dirty checkout or another revision does not count.

### Step 3: Plan checks from the criteria

Write the check for each criterion before you open the code, the Builder's tests or the Builder's results. Include the normal case, a boundary and a failure case. Confirm that the criteria cover what the Spec asks for.

### Step 4: Observe the results

1. Run the project's required checks on the candidate.
2. Run your own check for each criterion.
3. Confirm that new tests can fail. Run them against the base revision, or break the behavior in a disposable copy.
4. Compare changed tests, evals and thresholds with the base. Look for anything removed, skipped or weakened.
5. Confirm that every changed path is allowed by the Task.

If a command is denied, do not try another route around the permission. Report the check as not verified, name the approval it needs and continue.

For AI output that varies, run the fixed eval cases and compare them with the recorded baseline. One successful run is not enough.

Use a disposable worktree for anything that edits files:

```bash
git worktree add --detach <temporary-path> <candidate>
```

### Step 5: Diagnose failures

Reproduce each failure and find the likely cause with the first three steps of `debugging-and-error-recovery`. Do not fix it. Name the stage that owns it.

### Step 6: Report the verdict

Confirm that the candidate revision and checkout are unchanged, then report:

```markdown
## Verification: PASS | FAIL | BLOCKED

- Candidate and base:
- Verifier:

| Criterion | Check | Expected | Observed | Result |
|---|---|---|---|---|

### Failures
- Criterion, steps to reproduce, likely cause and owning stage

### Not verified
- Check and reason
```

Report `PASS` only when every criterion passed and every required check ran.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The Builder already ran the tests" | That shows the candidate is ready to verify. Run them yourself. |
| "It is a one-line fix, I will just make it" | You would then be verifying your own work. Return it to Build. |
| "All tests pass, so every criterion passes" | A test can repeat the Builder's mistake. Check the criterion directly. |
| "Only a small part changed since last time" | The candidate is different. Verify every affected criterion again. |
| "I could not run this check, but it looks fine" | Report it as not verified. |

## Red Flags

- The verdict quotes the Builder's results as evidence
- The Verifier edited the candidate
- A criterion has no observed result
- The report does not name a revision
- An unavailable check is counted as a pass

## Verification

- [ ] The Verifier did not contribute to the candidate
- [ ] The Task matches its approved plan entry, if it has one
- [ ] The report names the exact base and candidate revisions
- [ ] Every criterion has a check and an observed result
- [ ] New tests were shown to fail without the behavior
- [ ] Weakened checks and disallowed paths were looked for
- [ ] The candidate is unchanged
- [ ] Each failure names the stage that owns it
