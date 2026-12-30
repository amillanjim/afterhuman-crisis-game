# Orchestration Patterns

How to combine agents, roles and skills. Read this before you add a role or a skill that starts other agents. The patterns work in any host that can start a separate agent or open a new session.

| Part | What it is | Example |
|---|---|---|
| **Skill** | A process with steps and exit criteria | `code-review-and-quality` |
| **Role** | One point of view, its limits and its report format | [Code reviewer](role-code-reviewer.md) |
| **Orchestrator** | The user, or the agent that follows a stage's starting procedure | The session that starts Review |

The governing rule: **the orchestrator starts roles. Roles do not start other roles.** A role can use skills.

## Start a role

1. Use a separate agent with a fresh context. Without one, open a new session.
2. Give it the absolute path to the role file, the skill and the records it needs. A role file is plain Markdown, so any agent can read it.
3. Leave out your conclusions and any hint about what to look for.
4. For a role that only reports, use the host's mode without file editing when it can still run the checks. Compare the candidate before and after either way, because shell access can change files.

If a host supports its own agent definitions, a project can create them from the role files. Keep them outside this pack so that the role files stay the only source.

## Patterns

### 1. One role

```
orchestrator → role → report
```

Use it when the work is one point of view on one artifact. This is the default and the cheapest option. Verify always uses it, and so does Review when no specialist applies.

### 2. Parallel roles with one summary

```
                    ┌─→ code reviewer    ─┐
Ship → start roles ─┼─→ security auditor ─┼─→ summary → go or no-go
                    └─→ test engineer    ─┘
```

Use it when the parts are independent and each role finds something different. Start every role before you wait for a report. If your host cannot run agents in parallel, run them one after another without passing results between them.

Before you use it, confirm that:

- [ ] no role needs another role's result
- [ ] each role produces a different kind of finding
- [ ] the reports fit in the orchestrator's remaining context

### 3. Stages in sequence

```
Define → Plan → Build → Verify → Review → Ship
```

Each stage needs the previous result, and a person approves the points that the profile names. Hand over records and revisions instead of summaries.

Building a whole approved plan is a bounded exception to the approval between steps. It gives each new verifier the original records and stops when a decision is needed.

### 4. Isolated research

```
agent → research agent (reads many files) → short answer → agent continues
```

Use it when the reading is much larger than the answer. Give the research agent read-only access when the host allows it.

### 5. Competing hypotheses

Use it for a failure with several plausible causes that rule each other out. Give each agent one hypothesis and ask for evidence that would disprove it. If your host lets agents exchange messages, let them challenge each other. Otherwise, send each report to the other agents for a second round. Stop when the evidence leaves one cause.

This costs more than one agent. Use it only when a wrong fix is expensive.

## Anti-patterns

| Pattern | Why it fails | Do this instead |
|---|---|---|
| **A. Router role** that only decides which role to call | It adds a summary step and no judgment | Choose from the lifecycle stage |
| **B. Role that starts another role** | Context gets lost and the cost is hidden | Recommend the second pass in the report |
| **C. Orchestrator that summarizes between stages** | Errors build up and people lose their approval points | Hand over the original records |
| **D. Several layers of orchestrators** | Every layer adds delay, and failures become hard to trace | Keep one level: orchestrator, then roles |

## Choose a pattern

```
Is the work one point of view on one artifact?
├── Yes → One role
└── No  → Are the parts independent?
          ├── Yes → Parallel roles with one summary
          └── No  → Stages in sequence
```

## Add a role

1. Create `references/role-<name>.md` with its scope, rules and report format. Give it one point of view.
2. End it with a **Composition** section that says when to use it and which skill starts it.
3. Declare it under `roles` in `lifecycle.json`, with the skill it follows and whether it only reports.
4. Link it from each skill that starts it, then run `node scripts/sync-shared-references.js`.

Add a pattern here only after you have used it in real work and can explain why the existing ones do not fit.
