# Afterhuman Crisis | Project overview

**Current phase — Product and engineering discovery.** The repository has contribution checks. There is no playable build yet. See the [live tracker](PROGRESS.md) for assignments, dependencies and evidence.

## What we are building and learning

Build an original zombie survival game and learn to deliver products with AI. The game is a portfolio project. The factory is the set of tools and practices we use to develop and evaluate it. Commercial release remains exploratory.

The proposed first private demonstration has two parts. A player moves, attracts a zombie, escapes or loses, and restarts. A delivery rehearsal shows that QA can reject a defective candidate while the previous version remains available. P01a must still define the encounter and its acceptance criteria.

| Direction | Commitment |
|---|---|
| Enemy behavior | Explore seeded variation, environmental reactions and group coordination. Scope the smallest useful baseline first. |
| Potential differentiator | Test bounded adaptation to player patterns against that baseline. |
| Research | Explore evolutionary training, reinforcement learning and local inference. Measure latency, cost, control and player experience before adopting a runtime model. |
| Open choices | Engine, first platform, perspective, runtime boundaries, hosting and distribution. Client, server and infrastructure directories in sketches are illustrative. |

## Architecture and method

Keep the game in `game/` independent of development tooling in `factory/`. Define domain boundaries and public contracts before changing producers or consumers. Supply agents with context matching those boundaries.

| Factory responsibility | What an agent does | What exists today |
|---|---|---|
| Know | Read the assignment, scoped rules, relevant accepted decisions and pinned contracts. Retrieve rationale on demand. | Instructions and templates. No accepted ADRs at baseline. |
| Do | Plan a small change, reproduce a failure, implement within scope and record recovery steps. | Git workflow and task records. Automated orchestration is planned. |
| Verify | Check structure, behavior and evidence separately. Return failures for repair and request independent review. | Contribution CI. Gameplay tests, agent evaluations and deployments are pending. |

Use short branches from main and isolated worktrees for concurrent changes. Start with one implementation writer and independent verification. The planned DEV → QA → PROD flow promotes a verified artifact. The first rehearsal stays private.

## Learning through delivery

For each experiment, write the question, baseline, expected outcome and result that would change the decision. Build the smallest comparison. Record observed results, limitations and the next decision in the Task or linked report.

- Learn model fundamentals, inference, token budgets and model selection by comparing hosted and open models on the same examples.
- Practice context and harness engineering with bounded assignments, tool permissions, recovery and agent CI. Compare direct retrieval with RAG before investing in an index.
- Use deterministic checks for objective rules. Calibrate an optional LLM judge against human ratings for qualitative criteria. Track regressions, latency and cost. Keep human playtesting for game feel.
- Use feedback and periodic cleanup to retire stale knowledge and improve the next run. See the [learning plan](planning/v2.1/Game_Software_Factory_Plan.md#learning-through-delivery).

## Where to look

| Question | Source |
|---|---|
| Where do we resume? | [Progress and evidence](PROGRESS.md) |
| How do we work? | [Agent instructions](../AGENTS.md) and [contribution rules](../CONTRIBUTING.md) |
| What governs implementation? | Accepted [decisions](adr/) and assigned [specifications](specs/) or [tasks](../factory/tasks/). Templates are examples. |
| What is planned? | [V2.1 plan](planning/v2.1/Game_Software_Factory_Plan.md) and [execution playbook](planning/v2.1/Factory_Execution_Playbook.md) |
| How do we start a session? | [Operating prompts](planning/v2.1/prompts/operating/) and individual assignment links in the tracker |

The V2.1 files preserve the planning snapshot from baseline `472c64a`. They describe PR #2 as proposed and predate contribution CI. Use current CONTRIBUTING.md for paths such as `docs/specs/SPEC-NNNN-short-title.md`. The archived prompt folder named tasks was imported as assignments to distinguish prompts from actual Task records. Planning text grants no permissions or approvals. Resolve conflicts before acting.
