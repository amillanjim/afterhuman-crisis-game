# Factory skills

The factory's skills, roles, evals and tests live in [`factory/agent-skills/`](agent-skills/). Any coding agent can use them. They started as a copy of [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) and we can adapt them. The original project uses the [MIT license](agent-skills/LICENSE).

| Source | Value |
| --- | --- |
| Upstream version | 0.6.21 |
| Upstream commit | [`702dac3bb2282d8c88c003acb15070e21331cd08`](https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08) |
| Local changes | Connected to our lifecycle through a project profile, with an independent Verify stage and evals for AI behavior. See [ADR-0010](../docs/adr/ADR-0010-connect-skills-to-the-lifecycle.md). Commands became procedures in the skills, agent definitions became role files, and evals run with any agent. Hooks, manifests and evals for one host were removed. See [ADR-0011](../docs/adr/ADR-0011-keep-the-factory-agent-neutral.md) |

## Use the skills

Name the skill or describe the work, for example "use `independent-verification` on this candidate". No installation is needed.

| Your agent | How it finds the skills |
| --- | --- |
| Reads `.agents/skills`, such as Codex, Gemini CLI, GitHub Copilot or OpenCode | Lists them when it starts in this repository. The link points to `factory/agent-skills/skills/` |
| Reads `AGENTS.md` only, such as Claude Code | Follows `AGENTS.md` to this guide and opens the skill files |
| Reads neither | Tell it to read `AGENTS.md` first |

Each stage has a main skill. Its **Start This Stage** section gives the procedure.

| Stage | Main skill | Also useful |
| --- | --- | --- |
| Define | [`spec-driven-development`](agent-skills/skills/spec-driven-development/SKILL.md) | [`constraint-driven-development`](agent-skills/skills/constraint-driven-development/SKILL.md) for the quality bar |
| Plan | [`planning-and-task-breakdown`](agent-skills/skills/planning-and-task-breakdown/SKILL.md) | |
| Build | [`incremental-implementation`](agent-skills/skills/incremental-implementation/SKILL.md) | [`test-driven-development`](agent-skills/skills/test-driven-development/SKILL.md), [`code-simplification`](agent-skills/skills/code-simplification/SKILL.md) |
| Verify | [`independent-verification`](agent-skills/skills/independent-verification/SKILL.md) | |
| Review | [`code-review-and-quality`](agent-skills/skills/code-review-and-quality/SKILL.md) | Accessibility and performance audits for web interfaces |
| Ship | [`shipping-and-launch`](agent-skills/skills/shipping-and-launch/SKILL.md) | |

On Windows, enable Git symbolic links before cloning. Without them, open the skills from `factory/agent-skills/skills/`.

## How skills fit the lifecycle

Each skill has a **Lifecycle Role** section with its stage, role, input, output and next step. A skill in two stages has different limits in each one. For example, a Verifier uses the debugging skill to find a cause, and a Builder uses it to fix the problem.

| Stage | Skills |
| --- | --- |
| Every stage | `using-agent-skills`, `context-engineering` |
| Define | `interview-me`, `idea-refine`, `spec-driven-development` |
| Define and Build | `constraint-driven-development` |
| Plan | `planning-and-task-breakdown` |
| Plan and Build | `api-and-interface-design`, `documentation-and-adrs`, `deprecation-and-migration`, `source-driven-development`, `doubt-driven-development` |
| Build | `incremental-implementation`, `test-driven-development`, `code-simplification`, `observability-and-instrumentation`, `frontend-ui-engineering` * |
| Build and Verify | `debugging-and-error-recovery`, `browser-testing-with-devtools` * |
| Verify | `independent-verification` |
| Build and Review | `security-and-hardening`, `performance-optimization`, `accessibility-engineering` * |
| Review | `code-review-and-quality` |
| Build and Ship | `git-workflow-and-versioning`, `ci-cd-and-automation` |
| Ship | `shipping-and-launch` |

\* Applies only when the product has the `web-ui` capability. This project has not chosen a platform, so these skills stay unused for now.

## Roles

A role file describes one point of view, its limits and its report. The skill that starts a role gives the file to a separate agent, or to a new session if the host cannot start one.

| Role | Started in |
| --- | --- |
| [Verifier](agent-skills/references/role-verifier.md) | Verify |
| [Code reviewer](agent-skills/references/role-code-reviewer.md) | Review and Ship |
| [Security auditor](agent-skills/references/role-security-auditor.md) | Review when a change crosses a trust boundary, and Ship |
| [Accessibility auditor](agent-skills/references/role-accessibility-auditor.md) * | Review when a web interface changes |
| [Web performance auditor](agent-skills/references/role-web-performance-auditor.md) * | Review when a web interface changes |
| [Test engineer](agent-skills/references/role-test-engineer.md) | Build to write tests, or Ship to report gaps |

Every role except the test engineer only reports. The factory cannot block file editing in every host, so the role forbids it and whoever starts the role confirms that the candidate did not change. Use the host's read-only mode when it can still run the checks.

## Project profile

[`factory.json`](../factory.json) tells the skills where this project keeps its records, which capabilities the product has, how to name branches and who approves each step. Another project can reuse the skills by writing its own profile. The [lifecycle contract](agent-skills/references/lifecycle-contract.md) explains each field and the defaults without a profile.

Update the profile when an accepted decision changes one of these facts. Add `web-ui` to `capabilities` if the game gets a web interface. Release authority is `undecided`, so the Ship stage stops before any release.

## What is included

| Asset | Path in `factory/agent-skills/` | Use |
| --- | --- | --- |
| Skills | `skills/` | Working method for each lifecycle stage |
| Roles | `references/role-*.md` | Independent verifier and specialists |
| References | `references/` | Checklists that the skills consult, copied into each skill that links them |
| Evals | `evals/` | Check that skills trigger correctly and change agent behavior |
| Tests | `scripts/` | Check the skills and eval runner |

Upstream setup guides, CI workflows and contributor instructions are not copied.

## Check the skills

The checks need Node.js and Bash:

```bash
factory/check-skills.sh
```

The script runs the structural checks, routing evals and tests. The lifecycle check confirms that every skill has a stage, that Verify and Review start an independent role without hints, that nothing depends on one host, and that no skill or role contains a known project path. It also checks `factory.json`. It cannot show how an agent behaves. [Behavioral evals](agent-skills/evals/README.md) run with the agent you choose. They start real agents that spend tokens and can reach host files and the network. Run them on demand in a container without credentials.

## Precedence

Project instructions and accepted ADRs come first, then the project profile, then the skill. If a skill still conflicts with a project rule, follow the rule and report the conflict.

## Change or update a skill

- **Adapt a skill** — Edit it in place without hard-coding this project's names or paths. Read those from the project profile, update its eval cases and keep **Local changes** above accurate.
- **Add or move a skill** — Update its Lifecycle Role, `lifecycle.json` and the table in `using-agent-skills`. The lifecycle check compares them.
- **Add or change a role** — Follow [Add a role](agent-skills/references/orchestration-patterns.md#add-a-role).
- **Keep it neutral** — Describe what to do instead of naming a host's tool, command or folder. The lifecycle check rejects known ones.
- **Bring in upstream changes** — Leave out files made for one host. Compare the recorded commit with the new one, apply the changes we want and update the source table. Keep local adaptations.

Run `factory/check-skills.sh` in every case and submit the change in its own PR.
