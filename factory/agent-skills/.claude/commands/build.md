---
description: Implement tasks incrementally — build, test, commit, hand over for independent verification. Add 'auto' to run the whole plan.
disable-model-invocation: true
---

Invoke the agent-skills:incremental-implementation skill. Use test-driven-development with it.

This command covers the **Build** stage. Read `factory.json` and the project instructions first, following the lifecycle contract in the skill's references.

## Modes

- `/build` — implement the next pending Task, hand it over and stop.
- `/build auto` — implement every Task in an approved plan, with independent verification after each one. `all` means the same.

$ARGUMENTS

## Build one Task

1. Read the Task, or its entry in the approved plan, with its Spec criteria, the applicable rules and the allowed paths. Stop if one is missing or they conflict.
2. Confirm that the checkout has no unrelated changes. Use a branch named in the profile's format. If the Task exists only in the plan, create its file there from the approved entry without changing scope or criteria.
3. Write a failing test, or a failing eval for AI behavior, and confirm that it fails for the expected reason (RED).
4. Write the smallest change that passes (GREEN).
5. Simplify the code and tests while the checks stay green (REFACTOR).
6. Run the project's regression checks and build.
7. Commit only the files that belong to the Task, following the project's Git rules.
8. Repeat steps 3 to 7 until every criterion has a check.
9. Record the handoff where the lifecycle contract says: base and candidate revisions, changed paths, results, gaps and risks. Set the next stage to Verify.

Your own checks show that the candidate is ready to verify. They do not complete the Task.

## Build the whole plan (`/build auto`)

1. Require an approved Spec and an approved plan with Tasks. If either is missing, stop and name the command that creates it.
2. Stop if the checkout has unrelated changes or the plan names another Spec.
3. Build each Task in dependency order with the steps above.
4. After each Task, start the `verifier` agent in a fresh context. Give it the Task, its approved plan entry from the base revision or the approving pull request, criteria, rules, and base and candidate revisions. Send only locations and revisions, as in the brief of the verify command. Leave out your reasoning, conclusions, results and any hint about what to check.
5. On a pass, record the report and continue. On a failure, return it to the stage that owns it. After a fix in Build, verify the new candidate with a new `verifier` agent.
6. Stop and ask when:
   - a Task fails verification three times, or a check fails without a clear cause
   - a requirement is unclear, or a Task needs a decision that the Spec and accepted records do not cover
   - an action is outside the granted authority
   - a Task is high-risk or irreversible: authentication or permission changes, destructive data migrations, payments, deletions, deploys, anything touching secrets, or anything that `git revert` cannot undo. Use doubt-driven-development and get explicit sign-off before continuing
7. Finish with the Tasks verified, commits, open risks and anything not done. Review comes next.

If a check fails for an unclear reason, use debugging-and-error-recovery.
