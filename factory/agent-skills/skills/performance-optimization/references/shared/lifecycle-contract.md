# Lifecycle Contract

Every skill follows this contract. It connects the skill to the project, the other stages and the other agents.

## 1. Read the project profile

Read `factory.json` at the repository root, then the files listed in `instructions`. Project instructions and accepted decisions override the profile, and the profile overrides a skill.

| Field | Use |
|---|---|
| `artifacts` | Where to save each record. Follow its `template` when it has one |
| `product.capabilities` | Which conditional skills apply |
| `branch` | Branch name format |
| `checks` | Commands that verify the project |
| `authority` | Who approves a Spec, a plan, a merge and a release. The author never approves their own work |

Without a profile, follow the project's instructions and existing records. If they do not settle a location, use these defaults.

| Artifact | Default |
|---|---|
| `idea` | `docs/ideas/short-title.md` |
| `spec` | `SPEC.md` |
| `plan` | `tasks/plan.md` |
| `task` | `tasks/todo.md` |
| `decision` | `docs/decisions/` |
| `constraints` | `CONSTRAINTS.md` |

Save a change to an existing Spec as `SPEC-<change>.md`. When a request splits into modules, save `spec/capability-map.md` and one Spec for each module, such as `spec/SPEC-identity.md`.

The defaults for a split request apply only without a profile. With one, save the map at the `plan` path.

Without a profile, a human holds every authority. Infer capabilities from the repository. When a profile exists but omits something you need or marks it `undecided`, stop and report it.

A skill with a capability applies only when the product has it. For example, `web-ui` skills do not apply to a command-line tool.

## 2. Work in one stage

| Stage | Main skill | Role | Result |
|---|---|---|---|
| Define | `spec-driven-development` | Author | Draft Spec with testable criteria, or criteria in a small Task |
| Plan | `planning-and-task-breakdown` | Author | Approved Spec and ordered Tasks |
| Build | `incremental-implementation` | Builder | Candidate revision with tests |
| Verify | `independent-verification` | Verifier | Observed result for each criterion |
| Review | `code-review-and-quality` | Reviewer | Approval or findings |
| Ship | `shipping-and-launch` | Release coordinator | Recommendation, then a release record once authorized |

Each main skill has a **Start This Stage** section. Writing tests with `test-driven-development` belongs to Build and does not replace Verify. Record why a stage does not apply. For example, documentation may have nothing to release.

## 3. Keep judgment independent

- The agent that planned a fix, wrote the code or edited the candidate cannot verify or review it.
- Start the Verifier and Reviewer in a fresh context: a separate agent, or a new session if the host cannot start one. Give them the candidate revision, the criteria and the applicable rules. Leave out the Builder's reasoning and conclusions, and any hint about what to look for. A session that did not build the candidate does not analyze the code before it starts them.
- Verifiers and Reviewers do not change the candidate. Run experiments that edit files in a disposable copy. Whoever starts them confirms that the candidate is the same before and after.
- An agent that built the candidate may start the Verifier or Reviewer. It reports their verdict unchanged.
- A changed candidate returns to Verify. Earlier results do not carry over.

## 4. Return failures to their owner

| Finding | Return to |
|---|---|
| Defect in the implementation | Build |
| Task too large, or a missing dependency | Plan |
| Wrong or ambiguous requirement | Define |

Never weaken a requirement, test, eval or threshold to make a candidate pass.

## 5. Hand work over

Record these facts in the pull request or issue tracker. If the Task is a file in the repository, do not add results to it after you fix the candidate revision, because that edit creates a new candidate. Let the Task state the expected checks and point to the pull request for the results. Without a pull request or tracker, return the record in your report. Record them so that the next agent needs no conversation history:

- Task, Spec revision and criterion IDs
- Base and candidate revisions, with changed paths
- Checks run and results observed
- Checks not run, open risks and decisions needed
- Next stage

## 6. Stay within your authority

A recommendation, a passing check or a skill does not authorize the next step. Approve, merge, tag, publish or deploy only when `authority` or the assignment grants it to you. If nobody can approve, stop and report the decision needed.
