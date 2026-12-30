---
description: Break work into small verifiable tasks with acceptance criteria and dependency ordering
disable-model-invocation: true
---

Invoke the agent-skills:planning-and-task-breakdown skill.

This command covers the **Plan** stage. Read `factory.json` and the project instructions first, following the lifecycle contract in the skill's references.

1. Settle the Spec. If it is still a draft, resolve its open questions with the user and send unclear requirements back to Define. Then ask the authority in the profile to approve it, and stop until they do. A small change can start from the criteria in its Task.
2. Read the Spec, the accepted decisions that apply and the relevant code. Do not change code.
3. Propose a decision record if the work needs an architectural choice. Work that depends on it waits until it is accepted.
4. Map dependencies and agree on shared interfaces first.
5. Divide the work into vertical slices, with one Task for each slice.
6. Write each Task at the profile's `task` path, using its template. Include the source, criteria, allowed paths, checks, owner, independent verifier, dependencies, stop conditions and recovery. List the Task file in its own allowed paths.
   If project rules give each Task its own branch and pull request, put the ordered Tasks in the plan instead. Give each entry the planning details above, and leave out the template's Build and Verify fields. Add each Task file on its own branch when Build starts.
7. Save the order, checkpoints and risks at the profile's `plan` path. Skip this file for a single Task, and submit its Task file for approval instead.

If a plan or Task already exists with unfinished work for something else, stop and ask before writing.

Present the plan and stop. Build starts after the authority named in the profile approves it.
