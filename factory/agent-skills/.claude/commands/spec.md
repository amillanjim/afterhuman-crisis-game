---
description: Start spec-driven development — write a structured specification before writing code
disable-model-invocation: true
---

Invoke the agent-skills:spec-driven-development skill.

This command covers the **Define** stage. Read `factory.json` and the project instructions first, following the lifecycle contract in the skill's references.

1. **Settle the intent.** If the user, goal or success is unclear, use interview-me. If the goal is clear but the direction is open, use idea-refine. Continue once one direction is confirmed.
2. **Choose the record.** For new behavior, write a Spec. For a change to behavior that a Spec already covers, write a delta and leave the original intact. For a small change, write the criteria in its Task instead.
3. **Split large requests.** If the request holds several independently testable capabilities, propose a capability map and get it approved before writing a Spec for each one.
4. **Write the Spec** at the profile's `spec` path, using its template. Give every criterion an ID and a way to check it. Cover what must not change and what is out of scope.
5. **Check the quality bar.** If the project has no constraints record and the Spec needs one, recommend the constraints command.

Finish with a summary, the open questions and the approval needed. Stop there. Plan begins by settling and approving the Spec, before any work is divided into Tasks.
