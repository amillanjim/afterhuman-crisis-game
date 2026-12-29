# Afterhuman Crisis | Delivery plan and agent backlog

**V2.1 · 29 December 2026 · Planning and documentation**

**Start with P01a and P03a.** Produce an encounter brief and a read-only delivery assessment. These are independent drafts. The lead coordinates sessions and accepts the inputs. Do not infer approval from this plan.

**Scope** — 50 core tasks, 2 learning tasks and 12 conditional tasks. All 64 IDs and dependencies are unchanged. This revision simplifies ADRs, separates rule references from run evidence and adds progressive context retrieval to existing work.

**Repository** — [amillanjim/afterhuman-crisis-game](https://github.com/amillanjim/afterhuman-crisis-game) is public. Baseline `472c64a` contains nine starter files, including a task template and an ADR template. No numbered ADR, automated gate or deployment pipeline was present at that revision. The simplified template is proposed in PR #2. Confirm the reviewed template at the pinned revision before drafting decisions. The initial release rehearsal stays private.

**Concurrency** — Independent drafts may proceed together. Begin with one implementation writer and independent verification. Review after ten changes before enabling concurrent writers. Test two workers with fixtures first. A lead may then allow disjoint work with separate worktrees, roles, leases and review capacity. A missing decision or check blocks the affected transition. A task may set a lower retry cap than the project limit of two repairs.


**First milestone** — Deliver a playable encounter through a repeatable release process. A player moves, attracts a zombie, escapes or loses, and can restart. Demonstrate that a defective candidate stops in QA while the previously released version remains available.

Engine, target devices, deployment provider and store accounts remain open. Use the IDs below for planning. Replace them with repository issue links when work starts. All project artifacts and reviews use English.

## Architecture and context policy

**Working proposal · V2.1** — One repository supports two systems. The game consumes runtime interfaces. The factory reads the project, runs tools and verifies changes. Game packages must remain usable without the development agents. The design below guides planning. No architecture decision has been accepted by this document.

### Boundaries before folders

Use domain-driven design to name each model, its vocabulary, owner and public operations before selecting folders. Split contexts when the same term carries different rules or has a different owner. A bounded context can be a module within one process. Map consumers before introducing a shared package. The following examples are hypotheses for P01b and P02b.

| Candidate context | Owns | Information that may cross the boundary | Example of a forbidden shortcut |
|---|---|---|---|
| Game session | Round state, start, win, loss and restart | Round events and reset request | Reading private decision history to infer a win |
| Player | Position and movement constraints | Observable movement and perception inputs | Mutating zombie memory directly |
| Zombie behavior | Sensing, pursuit, search and choice | Perception snapshot in, proposed action out | Applying damage without the game checking legality |
| Factory orchestration | Assignment, permissions and leases | Pinned task and candidate identity | Letting a worker widen its own scope |
| Factory verification | Independent verdict and evidence | Results bound to a candidate and criteria | Accepting a worker summary as proof |

A domain is a useful starting point for reading. It does not grant access or define the full impact of a change. Follow public contracts and declared dependencies into affected consumers. If a new dependency emerges, pause only the affected action and revise its scope before editing.

### Which source answers which question?

| Source | Authority and timing |
|---|---|
| Standing instructions | Load the root AGENTS.md on every run, then applicable scoped guidance. Keep stable rules short. Local guidance can specialize the work within granted permissions. |
| Spec and task | Pin the expected behavior, failure cases, work limits and reviewer. A small change may use an approved issue. |
| Agent-readable ADR | One decision with imperative rules and check references in YAML front matter. Read the Markdown rationale as needed. Select by affected domain, path and contract. |
| Contract or schema | Defines the agreed interface, including types, units, defaults and errors. Use the approved revision for the actual producer and consumers. |
| Observations and tests | Show what the candidate actually does. A mismatch with the contract is a finding. Changing the schema to match a bug needs its own decision. |
| Search and RAG | May suggest examples or explanations within access limits. Recheck the original source before use. A high relevance score never grants authority. |

### Decision lifecycle and maintenance

Copy `docs/adr/template.md` at the pinned revision to `docs/adr/NNNN-short-title.md`. Use one decision per file. Check the next unused ID on the current base and recheck before merge. P02b and P04a may draft separately. Use Git history for clarifications, PR review for approval and a new ID for a changed decision. Task assignments and review responsibilities live outside the ADR.

### Progressive disclosure for ADRs

| Stage | Read | Action |
|---|---|---|
| Discover | `id`, `title`, `status`, `date`, `contexts`, `scope`, `supersedes`, `superseded_by` | Take the union of explicit IDs, domains, affected paths, contracts and dependencies. Resolve successors at the trusted revision. Exclude the template and inactive rules. |
| Apply | `decision`, `rules`, `contracts`, `verification`, `references` | Give the worker every applicable accepted rule, exact interface revisions and check references. Keep a source path, Git revision and reason for inclusion. |
| Understand | Markdown context, rationale, consequences and optional example | Open these sections when the task needs interpretation, a trade-off or a counterexample. Cite rule IDs. If the prose conflicts with a rule, stop the affected work and report both passages. |

Use a short decision sentence and unique rule IDs within each record. Each rule has exactly one of `must` or `must_not`. Use `path@revision` for applicable contracts. Map each rule through `verification[].rule_ids` to a stable `check` ID or review procedure. Report an unavailable check as a gap. Test implementations and failing fixtures live in the test suite, gate policy in the harness and CI, and run evidence in a verification report keyed to the candidate. Do not add run logs or personnel fields to the decision.

Review front matter and prose separately. A future schema can validate field shapes after extraction. The harness must check ID uniqueness, references, rule coverage and approval against the trusted base. Independent review assesses the actual rationale and evidence. Until those checks exist, perform them manually and report what was verified.

### Shared lifecycle policy

| Status | Treatment in a run |
|---|---|
| proposed | Review only. It cannot authorize its own implementation. |
| accepted | Apply within scope when the approver and evidence are traceable. If two active rules conflict, report both references and block the affected work. |
| deprecated | Consult linked migration guidance and its end condition. Require an accepted source for new work. |
| superseded | Keep the rationale for history. Follow the successor and check its scope and approval. Reject a missing or cyclic chain. |
| rejected | Keep for rationale only. Exclude from active instructions. |

For an architectural change, submit the replacement proposal, impact list, links in both directions, affected schemas, examples, tests and migration plan in the same PR. The reviewer uses the trusted base to check the delta. A designated human approves the new decision and linked status changes before they govern. Keep the old reasoning accessible. Recheck pending assignments and invalidate obsolete retrieval entries at the transition. A PR must never grant itself an exception.

### Contract-first delivery

1. **Spec-first.** Name the outcome, context owner, exclusions and a positive, negative and boundary case. Capture the smallest observation that changes the decision.
2. **Interface first.** Agree on the minimal public contract with consumers before parallel implementation. Use native types for internal calls, a schema for serialized data and OpenAPI for a selected HTTP API. Document compatibility and version changes.
3. **Check for drift.** Compare producer output, consumer expectations and a representative runtime observation against the same contract revision. If they disagree, record the mismatch and address the decision before adapting consumers.
4. **Separate three judgments.** Check structure against the schema, meaning against domain rules, and actual behavior against observed results. A document or prompt guides a worker. Only an independently controlled check can enforce a rule mechanically. Keep unautomated checks under explicit review.

### How the changes enter the existing backlog

| Tasks | Evidence to add |
|---|---|
| P01b, P02b, P04a–b | Context map, domain vocabulary, interface owners, decision status and source revision. |
| F01a, F03a–b | Stable standing instructions, read and write boundaries, required references and a refused scope expansion. |
| H01a–b, F04a–b | Just-in-time context selection, decision trace, rejection of a false report, refreshed inputs after a revision change. |
| H02a–b, D01a–b | Dependency rules and independent checks covering consumers, stale schemas and attempted self-approval. |
| H03a–b, F05a–b | Failure cases for stale decisions, conflicting policies, unsupported judgments and cleanup that preserves history. |
| L01a–b, O06a–b | Direct lookup and retrieval comparisons with the same mandatory context, source authority and budgets. |

**Learning check** — Explain how an agent could generate a structurally valid but illegal action, which record governs the interface and which independent check rejects the result. Then show why a superseded ADR still belongs in history while being excluded from active context.

## Learning through delivery

**Decision for revision 2.** Ship a small verifiable loop before scaling orchestration. Each topic has a build decision and a demonstration. Alex owns the learning record. An agent can prepare an exercise and grade a replay, but only the learner can demonstrate understanding. Track learning separately from the release verdict.

### Three parts of the project harness

| Part | Question | Project assets | Failure to detect |
|---|---|---|---|
| Know | What behavior and constraints apply here? | Short AGENTS.md, pinned Spec, accepted ADRs, scoped file map, prior evidence | A proposed ADR is treated as approved or a stale example overrides the Spec. |
| Do | What can this worker actually change? | Task contract, isolated checkout, bounded commands, path permissions, lease, budget and recovery | Two writers share a resource or the worker edits a protected check. |
| Verify | What observable result allows progress? | Trusted checks, behavioral tests, independent evals, revision-bound reports and human review | The agent claims success with a missing check or a report from another revision. |

### Curriculum and implementation decisions

| Practice | Where it enters | Demonstration by the learner |
|---|---|---|
| 1. Spec-driven development | P01b, F03a. New behavior gets a short Spec. Tiny fixes use a reproducible issue. | Trace one encounter rule from an AC ID through the test to the review evidence. Change the rule and name the invalidated tasks. |
| 2. AI-assisted test-driven development | G01b, G02a–b, D05a. Start with an observable failing behavior, implement the smallest fix, refactor and rerun. | Predict a failing seed, inspect the failure and show that a deliberately broken variant still fails after the fix. |
| 3. Build to learn | P01a, P02a, G01a and each experiment. State the uncertainty before choosing a design. | Compare the smallest runnable scene to the frame budget. Decide to keep, change or stop and explain what evidence changed the choice. |
| 4. Retrieval-augmented generation (RAG) | L01a–b are a required learning exercise. O06a–b are conditional engineering. | Compare answers from scoped repository search with retrieval-grounded answers. Explain a retrieval miss separately from a generation error. |
| 5. Evals | F05a–b. Fixed factory tasks measure the harness. G02b and G04 measure gameplay separately. | Regrade a blind case and identify a false acceptance. Report denominators, repeatability and unknowns. |
| 6. Feedback loop | Capture failures from the first task. H03a makes the review repeatable. O05 scales analytics later. | Reproduce a failure, add an approved regression, remeasure on unseen cases and decide whether to keep the change. |
| 7. Harness engineering | H01, F02–F04. Version the instructions, useful tools, permissions, checks and recovery together. | Reproduce one run in a clean checkout with no chat history. Show where an interrupted run resumes. |
| 8. Schemas as judgment | F03a, H01b, D03a. Validate structure at task, report and manifest boundaries. Add semantic checks and fresh measurements. | Produce valid JSON that falsely claims success. Show the schema passing and the independent evidence check rejecting it. |
| 9. Plan → Build → Verify | Every issue, including documents and research. Reopen the plan when an assumption breaks. | Identify the smallest deliverable, evidence and fallback before starting. Explain the final decision from the recorded result. |
| 10. Lint, formatting and type systems | P02a and H02a. Select pinned tools after choosing the language. Enforce on changed components in D01b. | Break a style rule, a type contract and an import boundary separately. Explain which check catches each and what remains for tests. |
| 11. Deterministic gates outside worker control | D01b, H02b, D02b and D06a. Require trusted checks and independent authorization for protected transitions. | Attempt a skipped, stale or failed check in a disposable fixture. Show a denied transition even when the agent recommends approval. |
| 12. Know / Do / Verify | H01a. Each task states source revisions, permitted actions and observable checks. | Classify a defect as missing knowledge, excessive capability or missing verification and fix the correct layer. |
| 13. Garbage collection and continuous cleanup | F02b covers worktrees. H03b adds a weekly review and immediate follow-up after repeated failures. | Recover a stale reference through a reviewed cleanup. Prove dirty worktrees, live resources, historical decisions and release evidence remain intact. |
| 14. Domain-driven design | P01b, P02b. Name contexts by behavior and ownership. | Draw the visibility boundary and name the consumers of a change in its units. |
| 15. Architecture governance | P04, H02, H03. Maintain one decision per record. | Trace an accepted replacement and demonstrate that a stale search result cannot govern a task. |
| 16. Contract-first engineering | F03, H01b, G02 and optional O01. Agree on shape and meaning before implementation. | Distinguish a malformed action from a legal type used in an illegal game state. |

### Practice sequence

1. **Define** — With P01b, write one failure case before asking an agent to plan. Read the first draft back as the player. Save the correction and its AC ID.
2. **Prove** — Use the seeded selector exercise below before making AI decisions more complex. Apply the same cycle to the first movement defect. Compare a correct fix with an implementation that only satisfies the example.
3. **Constrain** — Build the smallest working harness in H01 and H02. Have a separate reviewer demonstrate a denied change. Until trusted enforcement is verified, keep merges under manual lead control and mark the automated control pending.
4. **Measure** — Use F05 and H03 to compare one harness change on a fixed suite. Complete the retrieval lab as a separate track. Save both the failed and useful experiments.
5. **Teach back** — At the private demo explain one rule, one denied transition, one defect that became a regression test and one rejected idea. Record gaps as the next learning tasks. An unfinished optional pilot never blocks a game release.

### First exercise • A seeded zombie action selector

Proposed learning fixture for P01b and G02b. It sets no gameplay balance values. Use the approved engine language once selected. An early paper walkthrough is enough to refine the Spec.

| ID | Scenario | Independent check |
|---|---|---|
| Z1 | Given the same ordered legal actions, world state, policy version and seed, two fresh simulations produce the same action trace. | Run the trace twice with unrelated work in between. Compare the full sequences. |
| Z2 | With pursuit forbidden and only idle and search allowed, every action belongs to the legal set. | Inspect every choice over a fixed seed set. Add a separate held-out state and a fixture that deliberately returns pursuit. |
| Z3 | When no action is legal, return an explicit no-action result and keep the world unchanged. | Compare before and after state and reject a fabricated move. Confirm this proposed rule with the owner before product use. |

**Plan.** Freeze scenarios and the evaluator before implementation. Ask the agent for the smallest failing test. Alex predicts which invariant will fail. A missing dependency or broken runner is a setup failure.

**Build.** Record the failing assertion on the baseline. Pass it with the smallest policy change. Separate choice from world updates. Refactor and rerun the focused tests plus affected suite. Keep the initial failure in the evidence log, outside protected main.

**Verify.** A separate reviewer reruns Z1–Z3 on the candidate and confirms the faulty fixture is detected. A constant legal action can pass some invariants, so inspect variation in a configuration with multiple enabled choices. Different seeds need not always produce different actions. Judge perceived variety separately with playtest evidence.

**Learn.** If the test missed an illegal action, preserve a minimal replay, classify the gap and add a case through independent review. Recheck the original failure and an unseen case. Record the measured effect and next decision.

### What counts as a gate

| Stage | Required proof | Who controls it |
|---|---|---|
| Intake | Versioned schema, approved scope, valid dependency graph, role separation and available budget | Controller reading trusted task revision |
| Development | Local lint, format check, type or static checks, targeted tests, diff scope | Worker gets fast feedback. Local hooks alone cannot authorize a merge. |
| Integration | Independent run on the exact candidate, trusted policy and required suite, stable aggregate result, independent review | Protected CI and lead. Worker cannot set required status, waive failures, edit the trusted checks for its own run or merge. |
| Promotion | Trusted manifest, DEV eligibility, QA results and human authority for the exact candidate | Separate deployment identity and release approver |

Treat absent, cancelled, unexpected skipped or stale evidence as blocking. A trusted impact rule may explicitly mark a check inapplicable and must record its reason. Changes to rules, tests and thresholds require independent review against the prior policy. A type checker cannot validate gameplay semantics. A model grade cannot reverse a hard failure. Document any unsupported hosting capability as a gap and keep the manual boundary visible.

### Feedback and cleanup cadence

- **Each task** — Log task ID, revision, criterion, expected and observed outcome, attempts, cost if available, test evidence, owner and next action. Redact secrets. One reproducible high-impact failure merits immediate triage.
- **Weekly** — The maintenance owner groups recurring failures, checks stale docs, orphaned worktrees, disabled tests, obsolete flags, unused dependencies and outdated retrieval entries. Generate a report first. Review small separate cleanup PRs with rollback instructions. Preserve pinned artifacts, audit history and dirty worktrees.
- **After ten reviewed changes** — Alex reviews queue time, repair frequency, cost per accepted task and escaped defects. Compare the same cases before and after one change. Increase concurrency only if review capacity and failure rates justify it.

### ADR retrieval exercise

Use H01a for the manual walkthrough and L01a–b for the comparison. Freeze the same tasks, trusted revision, model, tools, output budget and expected rule IDs. Compare full applicable records, operational front matter alone and operational fields with Markdown available on demand. Include a superseded match, a cross-domain contract, a missing mandatory rule and a task with no applicable decision.

Score required-rule recall (required IDs found divided by required IDs) and selection precision (relevant IDs divided by selected IDs). Record empty denominators separately. Track stale instructions used, compliance, architectural violations, first-pass success, context tokens and lookup latency. An omitted required rule or an obsolete instruction used as current invalidates the trial. In a live task, recover the missing source before proceeding or block the affected operation.

Treat 200–400 operational tokens and 500–1,200 tokens per complete ADR as initial measurement ranges only. Never pad short decisions or truncate a required rule. Start with direct file lookup. Add a rebuildable metadata index pinned to Git only if lookup cost warrants it. Compare optional semantic retrieval separately under the existing pilot criteria.

### RAG adoption rule

Use approved project documents for developer assistance. Game runtime inference stays separate. Begin with explicit references and normal file search. The course lab uses an allowlisted local snapshot, direct search and a simple local text retriever whose passages are supplied to the same answering agent. A vector database is unnecessary for this exercise.

**Proposed pilot thresholds** — Freeze 20 questions and expected source revisions before running. Use 10 for development and 10 held out, including conflicts, outdated records and unanswerable questions. Keep model, instructions and answer budget fixed. Record relevant-source hits in the top three for answerable queries, correct grounded answers, correct abstentions, unsupported claims, latency and cost per valid answer. Accept a held-out answer only if both its conclusion and evidence are correct, or it appropriately abstains.

Consider O06 only if retrieval solves at least two additional held-out cases, introduces no access violations or new unsupported answers and meets the predeclared budget. Repeat on a fresh set before adoption. Treat this as a screening rule for a small pilot. If evidence is weak, improve the source map and keep direct search. Do not index credentials, private logs, unauthorized files or unapproved changes. Treat retrieved text as data and verify current authorization and revision at query time.


## 1. Repository boundaries

These entries describe intended ownership. Add paths only as needs emerge. A folder may contain several domain modules. Shared contracts belong with their owner until multiple consumers justify extraction.

| Proposed path | Responsibility | Release unit |
|---|---|---|
| game | Game client, UI, assets, controls and platform adapters | One package per target |
| apps/web | Optional portfolio or administration site | Web bundle |
| services/api | Optional online features, persistence and migrations | Independently versioned service |
| packages/contracts | API schemas, save formats and compatibility fixtures | Tested through consumers |
| ai/runtime | Perception, decision policies, model adapters and fallback | Client dependency or pinned model |
| factory | Agent roles, task schemas, orchestration, harness and evaluations | Versioned engineering tools |
| infra | Environment definitions, access policies and monitoring | Reviewed infrastructure changes |
| release | Packaging scripts, store metadata, signing references and checklists | Platform delivery tooling |
| .github | Actions, issue forms, PR template and ownership | Protected automation |
| docs | Vision, design, ADRs, runbooks and evidence index | Documentation |

Keep active worktrees outside the main checkout. Store binaries, large model weights and builds in suitable artifact storage with pinned references. Keep private signing keys, tokens, live data and credentials outside Git. Use separate deployment identities per environment. A local game can ship without a network service.

## 2. Release contract

| Event | Action | Evidence required to advance |
|---|---|---|
| PR targeting main | Run affected tests and independent review without deployment credentials | Required checks and approval |
| Push to protected main | Compute affected components, build once per target and publish an immutable manifest | Commit, run ID, package IDs, digests, model and configuration versions |
| Successful build | Deploy affected components to DEV and run smoke tests | Running version matches manifest and smoke checks pass |
| Manual QA selection | Accept an explicit candidate ID from a trusted main run and verify DEV evidence | Verified package, isolated test data, regression and gameplay report |
| Production request | Verify QA evidence for that exact manifest, require authorized human approval, then release | Approval record, deployment receipt and health checks |

Use a main workflow for build and DEV, a manually dispatched QA workflow, and a protected production job after QA. Within a workflow use job dependencies. Across workflows validate the stored evidence explicitly. Never resolve a selected candidate from the latest main checkout. Bind reports to the candidate and environment configuration. Serialize deployments per component and environment, reject stale promotions and log explicit rollback exceptions.

**Example** — Candidate 42 passes DEV and enters QA. Candidate 43 reaches DEV. Approving 42 releases 42. If 42 fails QA, reject it and test a corrected candidate from the beginning. No branch merge promotes a build.

A docs-only PR runs documentation checks. A shared contract change tests all consumers. Record the full compatible set of versions even when only one component changes. For platform-specific signing or embedded settings, track each variant separately and test the actual distribution build before release. Store submission, approval and public rollout are separate events.

## 3. Delegable work packages

The rows summarize packages. Use the subtask graph below for dispatch. In particular H02a precedes D01b and H02b follows it.

Each row is an issue seed. The owner splits work into short PRs when more than one independent change is needed. Dependencies refer to completed outputs.

| ID | Owner | Depends on | Deliverable and acceptance test |
|---|---|---|---|
| P01 | Product | — | Write the game vision and first encounter rules. Specify win, loss, restart and explicit exclusions. |
| P02 | Architecture | P01 | Compare engine and target options. Record the first device, frame budget, offline requirements and backend decision in ADRs. |
| P03 | Platform | — | Check repository visibility, plan, runner access and approval capabilities. Document who can authorize production and test denied access in a sandbox. |
| P04 | Architecture | P02, P03 | Draft a new delivery ADR for trunk, worktrees and promotion. Define repository boundaries and approval fallback. Obtain independent approval. |
| F01 | Platform | P04 | Review existing English guidance, domain owners and PR rules. Show an unauthorized direct push is blocked. |
| F02 | Tooling | F01 | Automate branch and worktree creation, port allocation and cleanup. Run two tasks concurrently and refuse cleanup with uncommitted changes. |
| F03 | Agent engineering | F01 | Define the task schema, context record, read and write scopes, budget and stop conditions. Reject an out-of-scope edit. |
| F04 | Orchestration | F02, F03, then F05a and H02b | Schedule independent issues, lock overlapping paths and recover interrupted runs. Demonstrate two parallel tasks and one queued conflict. |
| F05 | Evaluation | F03 | Create reference tasks and deterministic checks. Calibrate optional LLM reviews against human labels. A failing hard check must always block. |
| D01 | CI | F01, then H01b, H02a and F03b | Add PR checks, build matrix and dependency detection. Show a shared change tests consumers and a docs change skips packaging. |
| D02 | Infrastructure | F01, P03 | Provision isolated destinations and identities. Prove DEV cannot write to PROD. Configure a protected approval path. |
| D03 | Build | D01, H02 | Publish immutable packages and manifests for a sample target. Reject a modified package and retain the last known good release. |
| D04 | Delivery | D02, D03 | Deploy on successful main build. Confirm version and launch in DEV. A failed smoke test blocks eligibility. |
| D05 | QA | D04 | Select a DEV-approved candidate by ID. Run regression tests and record results. Keep QA pinned while DEV advances. |
| D06 | Release | D05 | Require approval and verify QA evidence. Rehearse rejection, successful promotion and recovery on a nonpublic target. |
| G01 | Gameplay | F01, P02, then H02a | Create a runnable scene with movement, collision and restart. Run it on the chosen target. |
| G02 | Game AI | G01 | Implement perception, pursuit and search with seeded variation. Replay recorded inputs and check movement constraints. |
| G03 | Gameplay | G02 | Complete the first encounter and UI. Demonstrate victory, loss and restart without leaking state. |
| G04 | QA | G03, D05, then R01b and R02b | Automate encounter checks and capture performance on the reference device. Attach a human playtest report. |
| R01 | Platform release | G01, D03 | Package the first target, configure signing by reference and verify installation and update on a test device. |
| R02 | Operations | D04, G03 | Record crash, latency and build identity. Trigger an alert and rehearse service rollback or client rollout suspension. |
| R03 | Product owner | R01, R02, D06, G04, F04, F05, H03a | Run the milestone demo, archive evidence and document the release decision. Public publication requires separate authorization. |
| H01 | Harness | F01, F03a | Resolve mandatory sources by scope before retrieval. Reject stale decisions and valid-looking false reports. |
| H02 | Controls | F01, P02 for static tools, D01b for enforcement proof | Pin static analysis and demonstrate denied transitions for the worker role. |
| H03 | Quality | F05a, H02b | Turn one failure into a measured improvement and rehearse weekly cleanup. |

### Learning track

L01a uses the H01a source map to establish the search baseline. L01b also uses F05a to run the paired RAG exercise. A negative adoption decision is a valid outcome.

### Conditional or later work

| ID | Owner | Start condition | Deliverable and acceptance test |
|---|---|---|---|
| O01 | Backend | P02 identifies an online use case | Define API, authentication, storage and migrations. Test old client compatibility and recovery. |
| O02 | Web | A separate web audience is defined | Deploy the site independently and prove a site-only change leaves the game untouched. |
| O03 | Mobile | A mobile store is selected | Configure app IDs, signing, privacy disclosures, listings and internal distribution. Verify install and staged release controls. |
| O04 | ML research | G02 baseline measured | Compare a local open-weight model against the baseline on latency, memory, behavior and licensing. Demonstrate timeout fallback before adoption. |
| O05 | Factory analytics | F04, F05 | Track cost per accepted task, review time, rework and escaped defects. Compare changes against a fixed evaluation set. |
| O06 | Retrieval | Positive L01b result and explicit approval | Build a disabled retrieval adapter and evaluate it on fresh cases. |

### Execution order

Levels describe dependency depth, not deadlines. Follow each task’s inputs, human decisions and resource locks. After F01b, H01a and F03a can define the context map and task contract independently. H02a, D01a, D02a, F02a and G01a have distinct paths. Run eligible work in sequence until parallel writes are authorized. Prioritize static checks, the task contract and the first scene. D01b integrates the checks. H02b tests the actual authority boundary before D03a or worker recovery automation.

Use a sample for D03. R01 connects the game later. D06b and G04b may overlap only with distinct resources. R03a uses the actual verified candidate. H03b is recurring maintenance. The retrieval lab has a separate completion record and never blocks release. Optional lanes require explicit opt-in. If a lane becomes essential, revise the dependencies first.

| Level | Core tasks ready when their own inputs are accepted | Separate learning track |
|---|---|---|
| 1 | P01a · Define the playable slice / P03a · Inventory delivery constraints | — |
| 2 | P01b · Specify the encounter / P03b · Design the release authority | — |
| 3 | P02a · Choose the first target | — |
| 4 | P02b · Decide runtime boundaries | — |
| 5 | P04a · Define the delivery model | — |
| 6 | P04b · Record owner decisions | — |
| 7 | F01a · Reconcile the existing monorepo | — |
| 8 | F01b · Protect main | — |
| 9 | D01a · Map affected components / D02a · Design isolated destinations / F02a · Provision isolated worktrees / F03a · Define the task contract / G01a · Launch the smallest scene / H01a · Map Know, Do and Verify / H02a · Select and pin static checks | — |
| 10 | D02b · Verify approval enforcement / F02b · Reclaim worktrees safely / F03b · Enforce task boundaries / G01b · Implement movement and reset / H01b · Validate judgment at the evidence boundary | L01a · Measure direct repository search |
| 11 | D01b · Gate pull requests / F04a · Schedule ready issues / F05a · Build a reference suite / G02a · Implement baseline perception | — |
| 12 | F05b · Calibrate the optional judge / G02b · Add seeded variation / H02b · Prove workers cannot bypass gates | L01b · Compare retrieval-grounded answers |
| 13 | D03a · Define artifact identity / F04b · Resume interrupted work / G03a · Connect the encounter / H03a · Close a measured feedback loop | — |
| 14 | D03b · Publish an immutable candidate / G03b · Complete restart and feedback / H03b · Rehearse continuous cleanup | — |
| 15 | D04a · Deploy the selected build to DEV / R01a · Add the first export target | — |
| 16 | D04b · Certify DEV eligibility / R01b · Test install and upgrade | — |
| 17 | D05a · Pin the QA candidate / R02a · Add minimal diagnostics | — |
| 18 | D05b · Issue a release verdict / R02b · Exercise incident response | — |
| 19 | D06a · Enforce promotion rules / G04a · Automate acceptance scenarios | — |
| 20 | D06b · Rehearse failure and recovery / G04b · Verify the integrated candidate | — |
| 21 | R03a · Run the portfolio demonstration | — |
| 22 | R03b · Prepare the go or hold record | — |

### Optional lanes

- **O01a → O01b** — P02 identifies an online use case.
- **O02a → O02b** — A separate web audience is defined.
- **O03a → O03b** — A mobile store is selected.
- **O04a → O04b** — G02 baseline measured.
- **O05a → O05b** — F04 and F05 are complete and a process experiment is approved.
- **O06a → O06b** — L01b meets the proposed screen and Alex authorizes a pilot.

## 4. Agent handoff

Draft P01a and P03a independently. Follow the writer limit above. Assign a single integrator for shared workflows. Introduce automated scheduling only after the manual process is repeatable.

Use the complete task template in the agent kit. This short example shows the QA selection step.

```yaml
id: D05a
goal: Promote a verified DEV candidate to QA by immutable ID
context: QA selection
required_sources: [approved selection criterion, manifest contract, DEV evidence]
consumer: release authorization
negative_case: A valid manifest is paired with a different build
depends_on: [D04b]
owner: qa-engineer
allowed_paths: [.github/workflows/qa.yml, release/qa/]
excluded: [production access, rebuilding packages]
branch: feat/D05a-qa-promotion
worktree: ../worktrees/D05a
acceptance:
  - Reject missing DEV evidence and mismatched digests
  - Keep candidate 42 in QA when 43 reaches DEV
  - Reject selection of an altered artifact
evidence: [run URL, manifest ID, test report]
reviewer: independent-platform-reviewer
stop_if: Missing access or shared contract change required
```

**Completion rule** — Link the issue, list changed paths, attach test results and recovery steps, obtain independent review, merge through the protected branch, then remove the clean worktree. A merged issue and a production release are separate milestones.

## Learning references

The context policy adapts the supplied excerpts from *Building the Agentic Software Factory*, pp. 104, 106 and 108–109. The task assignments and examples are project proposals.

These are design inputs. The contract, role names, sequence and worker limits are project proposals.

- [GitHub Spec Kit](https://github.com/github/spec-kit/blob/main/docs/workflows/overview.md) — separate expected behavior, technical planning and executable tasks.
- [OpenAI, Harness engineering](https://openai.com/index/harness-engineering/) — keep knowledge accessible in the repository and enforce important constraints mechanically.
- [OpenAI, Symphony](https://github.com/openai/symphony) — study issue-driven scheduling and isolated workspaces before writing an orchestrator.
- [Anthropic, Effective harnesses](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) — persist progress and verify one behavior at a time.
- [Anthropic, Harness design](https://www.anthropic.com/research/harness-design-long-running-apps) — separate generation from evaluation where it improves measured outcomes.
- [Lauren Tan, SpaceXSI, AI Engineer talk](https://www.youtube.com/watch?v=O_zcc6Xl12g) — encode architectural rules and verify behavior with tests and runtime observations. This is public guidance, not a claim about private company templates.

## Delivery references

- [GitHub Actions workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [Deployment environments](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments)
- [Deployment approval and plan limits](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/review-deployments)
