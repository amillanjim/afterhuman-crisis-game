# Progress and handoff

## Current handoff

Baseline reviewed at [a25d2c3](https://github.com/amillanjim/afterhuman-crisis-game/commit/a25d2c3). Read the [project overview](PROJECT.md) for goals and the [playbook](planning/v2.1/Factory_Execution_Playbook.md) for dependencies.

1. **P01a** — Draft the first encounter and learning goal for `docs/product/vision.md`. Include win, loss, restart, exclusions and one assumption to test.
2. **P03a** — Independently inventory delivery constraints using read-only evidence for `docs/engineering/capabilities.md`. Separate observed capabilities from unknowns.
3. Review both drafts. Use accepted inputs for P01b and P03b respectively. Leave technology choices open until discovery provides evidence.

## Completed foundations

- [PR #2](https://github.com/amillanjim/afterhuman-crisis-game/pull/2) and PRs [#3](https://github.com/amillanjim/afterhuman-crisis-game/pull/3), [#4](https://github.com/amillanjim/afterhuman-crisis-game/pull/4), [#5](https://github.com/amillanjim/afterhuman-crisis-game/pull/5) established decision templates, naming and agent guidance.
- [CI-001 / PR #6](https://github.com/amillanjim/afterhuman-crisis-game/pull/6) added [contribution checks](../.github/workflows/contributions.yml). At handoff, main required PRs and checks. The separate update restriction was removed. Merge exclusivity depended on write access. Recheck live permissions before adding writers. The [task](../factory/tasks/CI-001-enforce-contribution-rules.md) records intermediate settings.

## Keeping this record current

The task owner updates the row and current handoff when status changes. Include the owner, dated evidence link, remaining blocker or next step and a lesson where relevant. Use In progress, Blocked, In review or Done. Mark Done only after acceptance and link the merged change or approved result. Git history preserves earlier handoffs.

Ready means ready to draft. Planned means no accepted completion recorded. Partial indicates related changes awaiting comparison with the full criteria. Conditional items need a trigger. Prompt links describe work and do not prove completion.

## V2.1 backlog

| ID | Outcome | Status | Owner, evidence and next action |
|---|---|---|---|
| [P01a](planning/v2.1/prompts/assignments/P01a.md) | Define the playable slice | Ready | See current handoff |
| [P03a](planning/v2.1/prompts/assignments/P03a.md) | Inventory delivery constraints | Ready | See current handoff |
| [P01b](planning/v2.1/prompts/assignments/P01b.md) | Specify the encounter | Planned | — |
| [P03b](planning/v2.1/prompts/assignments/P03b.md) | Design the release authority | Planned | — |
| [P02a](planning/v2.1/prompts/assignments/P02a.md) | Choose the first target | Planned | — |
| [P02b](planning/v2.1/prompts/assignments/P02b.md) | Decide runtime boundaries | Planned | — |
| [P04a](planning/v2.1/prompts/assignments/P04a.md) | Define the delivery model | Planned | — |
| [P04b](planning/v2.1/prompts/assignments/P04b.md) | Record owner decisions | Planned | — |
| [F01a](planning/v2.1/prompts/assignments/F01a.md) | Reconcile the existing monorepo | Partial | Compare foundations above with full criteria |
| [F01b](planning/v2.1/prompts/assignments/F01b.md) | Protect main | Partial | Compare foundations above with full criteria |
| [D01a](planning/v2.1/prompts/assignments/D01a.md) | Map affected components | Partial | Compare foundations above with full criteria |
| [D02a](planning/v2.1/prompts/assignments/D02a.md) | Design isolated destinations | Planned | — |
| [F02a](planning/v2.1/prompts/assignments/F02a.md) | Provision isolated worktrees | Planned | — |
| [F03a](planning/v2.1/prompts/assignments/F03a.md) | Define the task contract | Partial | Compare foundations above with full criteria |
| [G01a](planning/v2.1/prompts/assignments/G01a.md) | Launch the smallest scene | Planned | — |
| [H01a](planning/v2.1/prompts/assignments/H01a.md) | Map Know, Do and Verify | Planned | — |
| [H02a](planning/v2.1/prompts/assignments/H02a.md) | Select and pin static checks | Planned | — |
| [D02b](planning/v2.1/prompts/assignments/D02b.md) | Verify approval enforcement | Planned | — |
| [F02b](planning/v2.1/prompts/assignments/F02b.md) | Reclaim worktrees safely | Planned | — |
| [F03b](planning/v2.1/prompts/assignments/F03b.md) | Enforce task boundaries | Planned | — |
| [G01b](planning/v2.1/prompts/assignments/G01b.md) | Implement movement and reset | Planned | — |
| [H01b](planning/v2.1/prompts/assignments/H01b.md) | Validate judgment at the evidence boundary | Planned | — |
| [L01a](planning/v2.1/prompts/assignments/L01a.md) | Measure direct repository search | Planned | — |
| [D01b](planning/v2.1/prompts/assignments/D01b.md) | Gate pull requests | Partial | Compare foundations above with full criteria |
| [F04a](planning/v2.1/prompts/assignments/F04a.md) | Schedule ready issues | Planned | — |
| [F05a](planning/v2.1/prompts/assignments/F05a.md) | Build a reference suite | Planned | — |
| [G02a](planning/v2.1/prompts/assignments/G02a.md) | Implement baseline perception | Planned | — |
| [F05b](planning/v2.1/prompts/assignments/F05b.md) | Calibrate the optional judge | Planned | — |
| [G02b](planning/v2.1/prompts/assignments/G02b.md) | Add seeded variation | Planned | — |
| [H02b](planning/v2.1/prompts/assignments/H02b.md) | Prove workers cannot bypass gates | Planned | — |
| [L01b](planning/v2.1/prompts/assignments/L01b.md) | Compare retrieval-grounded answers | Planned | — |
| [D03a](planning/v2.1/prompts/assignments/D03a.md) | Define artifact identity | Planned | — |
| [F04b](planning/v2.1/prompts/assignments/F04b.md) | Resume interrupted work | Planned | — |
| [G03a](planning/v2.1/prompts/assignments/G03a.md) | Connect the encounter | Planned | — |
| [H03a](planning/v2.1/prompts/assignments/H03a.md) | Close a measured feedback loop | Planned | — |
| [D03b](planning/v2.1/prompts/assignments/D03b.md) | Publish an immutable candidate | Planned | — |
| [G03b](planning/v2.1/prompts/assignments/G03b.md) | Complete restart and feedback | Planned | — |
| [H03b](planning/v2.1/prompts/assignments/H03b.md) | Rehearse continuous cleanup | Planned | — |
| [D04a](planning/v2.1/prompts/assignments/D04a.md) | Deploy the selected build to DEV | Planned | — |
| [R01a](planning/v2.1/prompts/assignments/R01a.md) | Add the first export target | Planned | — |
| [D04b](planning/v2.1/prompts/assignments/D04b.md) | Certify DEV eligibility | Planned | — |
| [R01b](planning/v2.1/prompts/assignments/R01b.md) | Test install and upgrade | Planned | — |
| [D05a](planning/v2.1/prompts/assignments/D05a.md) | Pin the QA candidate | Planned | — |
| [R02a](planning/v2.1/prompts/assignments/R02a.md) | Add minimal diagnostics | Planned | — |
| [D05b](planning/v2.1/prompts/assignments/D05b.md) | Issue a release verdict | Planned | — |
| [R02b](planning/v2.1/prompts/assignments/R02b.md) | Exercise incident response | Planned | — |
| [D06a](planning/v2.1/prompts/assignments/D06a.md) | Enforce promotion rules | Planned | — |
| [G04a](planning/v2.1/prompts/assignments/G04a.md) | Automate acceptance scenarios | Planned | — |
| [D06b](planning/v2.1/prompts/assignments/D06b.md) | Rehearse failure and recovery | Planned | — |
| [G04b](planning/v2.1/prompts/assignments/G04b.md) | Verify the integrated candidate | Planned | — |
| [R03a](planning/v2.1/prompts/assignments/R03a.md) | Run the portfolio demonstration | Planned | — |
| [R03b](planning/v2.1/prompts/assignments/R03b.md) | Prepare the go or hold record | Planned | — |
| [O01a](planning/v2.1/prompts/assignments/O01a.md) | Define one online contract | Conditional | — |
| [O02a](planning/v2.1/prompts/assignments/O02a.md) | Specify a separate web experience | Conditional | — |
| [O01b](planning/v2.1/prompts/assignments/O01b.md) | Implement the service slice | Conditional | — |
| [O04a](planning/v2.1/prompts/assignments/O04a.md) | Compare a local policy | Conditional | — |
| [O06a](planning/v2.1/prompts/assignments/O06a.md) | Prototype optional RAG for the harness | Conditional | — |
| [O05a](planning/v2.1/prompts/assignments/O05a.md) | Define factory metrics | Conditional | — |
| [O06b](planning/v2.1/prompts/assignments/O06b.md) | Decide whether to adopt RAG | Conditional | — |
| [O04b](planning/v2.1/prompts/assignments/O04b.md) | Prototype guarded inference | Conditional | — |
| [O05b](planning/v2.1/prompts/assignments/O05b.md) | Evaluate a process change | Conditional | — |
| [O03a](planning/v2.1/prompts/assignments/O03a.md) | Prepare distribution metadata | Conditional | — |
| [O02b](planning/v2.1/prompts/assignments/O02b.md) | Ship a private web preview | Conditional | — |
| [O03b](planning/v2.1/prompts/assignments/O03b.md) | Rehearse the internal channel | Conditional | — |
