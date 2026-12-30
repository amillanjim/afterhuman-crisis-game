---
description: Run TDD workflow — write failing tests, implement, verify. For bugs, use the Prove-It pattern.
disable-model-invocation: true
---

Invoke the agent-skills:test-driven-development skill.

This is a **Build** command. It writes tests and code, so it does not replace independent verification. Read `factory.json` and the project instructions first, following the lifecycle contract in the skill's references.

For new behavior:
1. Write tests that describe the expected behavior (they should FAIL)
2. Implement the code to make them pass
3. Refactor while keeping tests green

For bug fixes (Prove-It pattern):
1. Write a test that reproduces the bug (must FAIL)
2. Confirm the test fails
3. Implement the fix
4. Confirm the test passes
5. Run the full test suite for regressions

For prompts, skills, models and other AI behavior, write eval cases with a baseline and a threshold before the change.

If the product has the `web-ui` capability, use browser-testing-with-devtools for browser behavior.

Finish by handing the candidate to an independent verifier.
