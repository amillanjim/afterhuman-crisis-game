# Agentic development lifecycle

Six stages take an idea to a release. Plan → Build → Verify remains the core loop. Define comes before it, and Review and Ship follow it.

```text
DEFINE ──▶ PLAN ──▶ BUILD ──▶ VERIFY ──▶ REVIEW ──▶ SHIP
 idea      spec      code      test       QA        go
 refine    PRD       impl      debug      gate      live
/spec     /plan     /build    /verify    /review   /ship
```

| Stage | Purpose | Input | Output | Exit condition |
| --- | --- | --- | --- | --- |
| Define `/spec` | Refine the idea and expected behavior | Idea, problem or defect | Draft Spec, or criteria in a small Task | Outcome, scope and criteria are testable |
| Plan `/plan` | Settle the Spec and divide the work | Draft Spec, accepted ADRs | Approved Spec and ordered Tasks | Each Task has criteria, allowed paths and checks |
| Build `/build` | Implement one Task | Task and pinned sources | Candidate revision with tests | The implementer's own checks pass |
| Verify `/verify` | Test the candidate independently and diagnose failures | Candidate and criteria | Result for each criterion | Every required check passes |
| Review `/review` | Judge quality as the QA gate | Verified candidate and evidence | Approval or findings | No blocking finding remains |
| Ship `/ship` | Release and confirm it works live | Approved candidate | Release and recovery record | Release is authorized and healthy |

## Who does the work

| Role | Stages | Limit |
| --- | --- | --- |
| Author | Define, Plan | Cannot approve their own Spec or plan |
| Builder | Build | Cannot verify or review the candidate |
| Verifier | Verify | Did not contribute to the candidate and does not change it |
| Reviewer | Review | Did not contribute to the candidate and does not change it |
| Release coordinator | Ship | Recommends a release that another authority approves |

`/test` belongs to Build because it writes tests and code. The [skills guide](SKILLS.md) lists every skill and command by stage.

## When a stage fails

Send the work back to the stage that owns the problem. Repeat every later stage for the new candidate.

| Finding | Return to |
| --- | --- |
| Defect in the implementation | Build |
| Task too large, or a missing dependency | Plan |
| Wrong or ambiguous requirement | Define |

## Where records live

The [Task template](task.md) keeps its Plan, Build and Verify sections. Define is recorded in the Spec or in the Task's criteria. Review is recorded in the pull request. Ship is recorded in the release record, whose format is still open.

Scale the record to the change. A small fix can define its criteria in one line of the Task, but it still passes through each applicable stage. A change with nothing to release ends when its PR is merged.
