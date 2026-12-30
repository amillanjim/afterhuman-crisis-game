---
description: Verify a finished candidate with an independent agent that did not build it
disable-model-invocation: true
---

Invoke the agent-skills:independent-verification skill.

This command covers the **Verify** stage. Read `factory.json` and the project instructions first, following the lifecycle contract in the skill's references.

$ARGUMENTS

1. **Collect the inputs.** Find the Task, its criteria and Spec revision, the applicable rules, and the base and candidate revisions. If the Task came from an approved plan, include its approved entry from the base revision or the approving pull request. Report `BLOCKED` if one is missing.
2. **Start the `verifier` agent in a fresh context**, even if this session did not build the candidate. Give it only those inputs and the project's checks. Leave out the Builder's reasoning, summary and conclusions.
3. **Use another way to stay independent if agents are unavailable.** Run this command in a new session that did not contribute to the candidate. If that is impossible, report `BLOCKED`.
4. **Confirm that the candidate did not change** while the verifier worked.
5. **Report the verdict as returned.** Do not soften it or fill its gaps. Record it where the lifecycle contract says, with the verifier and candidate revision.
6. **Route the result.** On a pass, the next stage is Review. On a failure, return it to the stage that owns it. Do not fix it in this command.
