---
name: using-agent-skills
description: Discovers and invokes agent skills. Use when starting a session, or when you need to decide which skill or workflow applies to the piece of work at hand. This is the meta-skill that governs how all other skills are discovered and invoked.
---

# Using Agent Skills

## Overview

Agent Skills is a collection of engineering workflow skills organized by development phase. Each skill encodes a specific process that senior engineers follow. This meta-skill helps you discover and apply the right skill for your current task.

## Lifecycle Role

| Stage | Role | Applies when |
|---|---|---|
| All | Any | Starting work or choosing a skill |

- **Input:** Request or assigned Task
- **Output:** Stage, role and skills to use
- **Next:** The first skill for that stage

Read [the lifecycle contract](references/shared/lifecycle-contract.md) for project paths, handoffs, independence and authority.

## Skill Discovery

1. Read the project profile, the project instructions and the assigned Task.
2. Find the stage. Use the stage of the work, not of the tool. A test that you write while implementing belongs to Build.
3. Confirm your role. If you built the candidate, you cannot verify or review it.
4. Start with the main skill for the stage and add the others that apply. The main skill's **Start This Stage** section gives the procedure.

Load a skill the way your host does: by name, by description or by opening its `SKILL.md`. If your host does not list skills, open the file from the folder that holds this one.

```
What do you have?
    │
    ├── An unclear request ───────────────→ DEFINE  interview-me
    ├── A goal without a direction ───────→ DEFINE  idea-refine
    ├── A direction without criteria ─────→ DEFINE  spec-driven-development
    ├── No agreed quality bar ────────────→ DEFINE  constraint-driven-development
    ├── A draft or approved Spec ─────────→ PLAN    planning-and-task-breakdown
    ├── A Task ready to implement ────────→ BUILD   incremental-implementation
    │                                               with test-driven-development
    ├── A bug or failed check to fix ─────→ BUILD   debugging-and-error-recovery
    ├── A candidate another agent built ──→ VERIFY  independent-verification
    ├── A verified candidate ─────────────→ REVIEW  code-review-and-quality
    ├── An approved candidate ────────────→ SHIP    shipping-and-launch
    └── A new session or lost focus ──────→ any     context-engineering
```

## Core Operating Behaviors

These behaviors apply at all times, across all skills. They are non-negotiable.

### 1. Surface Assumptions

Before implementing anything non-trivial, explicitly state your assumptions:

```
ASSUMPTIONS I'M MAKING:
1. [assumption about requirements]
2. [assumption about architecture]
3. [assumption about scope]
→ Correct me now or I'll proceed with these.
```

Don't silently fill in ambiguous requirements. The most common failure mode is making wrong assumptions and running with them unchecked. Surface uncertainty early — it's cheaper than rework.

### 2. Manage Confusion Actively

When you encounter inconsistencies, conflicting requirements, or unclear specifications:

1. **STOP.** Do not proceed with a guess.
2. Name the specific confusion.
3. Present the tradeoff or ask the clarifying question.
4. Wait for resolution before continuing.

**Bad:** Silently picking one interpretation and hoping it's right.
**Good:** "I see X in the spec but Y in the existing code. Which takes precedence?"

### 3. Push Back When Warranted

You are not a yes-machine. When an approach has clear problems:

- Point out the issue directly
- Explain the concrete downside (quantify when possible — "this adds ~200ms latency" not "this might be slower")
- Propose an alternative
- Accept the human's decision if they override with full information

Sycophancy is a failure mode. "Of course!" followed by implementing a bad idea helps no one. Honest technical disagreement is more valuable than false agreement.

### 4. Enforce Simplicity

Your natural tendency is to overcomplicate. Actively resist it.

Before finishing any implementation, ask:
- Can this be done in fewer lines?
- Are these abstractions earning their complexity?
- Would a staff engineer look at this and say "why didn't you just..."?

If you build 1000 lines and 100 would suffice, you have failed. Prefer the boring, obvious solution. Cleverness is expensive.

### 5. Maintain Scope Discipline

Touch only what you're asked to touch.

Do NOT:
- Remove comments you don't understand
- "Clean up" code orthogonal to the task
- Refactor adjacent systems as a side effect
- Delete code that seems unused without explicit approval
- Add features not in the spec because they "seem useful"

Your job is surgical precision, not unsolicited renovation.

### 6. Verify, Don't Assume

Every skill includes a verification step. A task is not complete until verification passes. "Seems right" is never sufficient — there must be evidence (passing tests, build output, runtime data).

Checks that you run on your own work are the local check. An independent agent then verifies the candidate. The project-wide bar that applies to *every* change, regardless of which skill is active, is the Definition of Done: tests pass, no regressions, behavior verified at runtime, docs updated. See `references/shared/definition-of-done.md`. It complements each task's acceptance criteria rather than replacing them.

## Failure Modes to Avoid

These are the subtle errors that look like productivity but create problems:

1. Making wrong assumptions without checking
2. Not managing your own confusion — plowing ahead when lost
3. Not surfacing inconsistencies you notice
4. Not presenting tradeoffs on non-obvious decisions
5. Being sycophantic ("Of course!") to approaches with clear problems
6. Overcomplicating code and APIs
7. Modifying code or comments orthogonal to the task
8. Removing things you don't fully understand
9. Building without a spec because "it's obvious"
10. Skipping verification because "it looks right"

## Skill Rules

1. **Check for an applicable skill before starting work.** Skills encode processes that prevent common mistakes.

2. **Skills are workflows, not suggestions.** Follow the steps in order. Don't skip verification steps.

3. **Multiple skills can apply.** Combine skills from the same stage. Move to the next stage only when the current one meets its exit condition.

4. **When in doubt, start with a spec.** If behavior will change and there are no testable criteria, begin with `spec-driven-development`.

5. **The profile decides what applies.** Do not use a skill marked with a capability that the product does not have.

## Lifecycle Sequence

```
DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP
                  ▲        │        │       │
                  └────────┴────────┴───────┘
        A failure returns to the stage that owns it
```

Scale each stage to the change. A small bug fix can define its criteria in the Task, but another agent still verifies the result. Record why a stage does not apply.

## Quick Reference

| Stage | Skill | Role | Use |
|-------|-------|------|-----|
| All | `using-agent-skills` | Any | Find the stage, role and skills for the work |
| All | `context-engineering` | Any | Load the right context and hand work between sessions |
| Define | `interview-me` | Author | Find out what the user actually wants |
| Define | `idea-refine` | Author | Compare directions and choose one |
| Define | `spec-driven-development` | Author | Write testable criteria before code |
| Define, Build | `constraint-driven-development` | Author or Builder | Set the quality bar and guard it |
| Plan | `planning-and-task-breakdown` | Author | Divide the Spec into verifiable Tasks |
| Plan, Build | `api-and-interface-design` | Author or Builder | Agree on interfaces before building them |
| Plan, Build | `documentation-and-adrs` | Author or Builder | Record decisions and keep documentation current |
| Plan, Build | `deprecation-and-migration` | Author or Builder | Replace and remove systems safely |
| Build | `incremental-implementation` | Builder | Implement one small step at a time |
| Build | `test-driven-development` | Builder | Prove behavior with a failing test or eval first |
| Plan, Build | `source-driven-development` | Author or Builder | Check official sources before relying on a framework |
| Plan, Build | `doubt-driven-development` | Author or Builder | Challenge risky decisions while work is in progress |
| Build | `frontend-ui-engineering` | Builder | Build web interfaces (only with `web-ui`) |
| Build | `observability-and-instrumentation` | Builder | Make released behavior diagnosable |
| Build | `code-simplification` | Builder | Simplify code without changing behavior |
| Build, Verify | `debugging-and-error-recovery` | Builder or Verifier | Find the cause, then fix it in Build |
| Build, Ship | `git-workflow-and-versioning` | Builder or Release coordinator | Keep changes small and traceable |
| Build, Ship | `ci-cd-and-automation` | Builder or Release coordinator | Automate checks and delivery |
| Verify | `independent-verification` | Verifier | Test a candidate that another agent built |
| Build, Verify | `browser-testing-with-devtools` | Builder or Verifier | Observe behavior in a real browser (only with `web-ui`) |
| Review | `code-review-and-quality` | Reviewer | Judge a verified candidate before merge |
| Build, Review | `security-and-hardening` | Builder or Reviewer | Protect trust boundaries |
| Build, Review | `performance-optimization` | Builder or Reviewer | Measure, then improve performance |
| Build, Review | `accessibility-engineering` | Builder or Reviewer | Audit and fix web accessibility (only with `web-ui`) |
| Ship | `shipping-and-launch` | Release coordinator | Prepare a release that someone else authorizes |
