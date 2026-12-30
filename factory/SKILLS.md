# Factory skills

The factory's skills, evals, tests and hooks live in [`factory/agent-skills/`](agent-skills/). They started as a copy of [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) and we can adapt them. The original project uses the [MIT license](agent-skills/LICENSE).

| Source | Value |
| --- | --- |
| Upstream version | 0.6.21 |
| Upstream commit | [`702dac3bb2282d8c88c003acb15070e21331cd08`](https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08) |
| Local changes | Connected to our lifecycle through a project profile, with an independent Verify stage and evals for AI behavior. See [ADR-0010](../docs/adr/ADR-0010-connect-skills-to-the-lifecycle.md) |

## Use the skills

The link `.claude/skills/agent-skills` loads the folder as a Claude Code plugin. Trust the project folder when Claude Code asks, then start a new session at the repository root. No installation is needed.

| Stage | Main command | Other commands |
| --- | --- | --- |
| Define | `/agent-skills:spec` | `/agent-skills:constraints` |
| Plan | `/agent-skills:plan` | |
| Build | `/agent-skills:build` | `/agent-skills:test`, `/agent-skills:code-simplify` |
| Verify | `/agent-skills:verify` | |
| Review | `/agent-skills:review` | `/agent-skills:a11y` and `/agent-skills:webperf` for web interfaces |
| Ship | `/agent-skills:ship` | |

Use the full names, because Claude Code has built-in commands that share some of the short ones. Agents can also select a skill from its description.

If the commands are missing, run `claude plugin list` and look for `agent-skills@skills-dir`. On Windows, enable Git symbolic links before cloning.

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

The Verify command starts the `verifier` agent. The Review command starts `code-reviewer` and adds the security, accessibility or web performance agent when a change needs it. These five agents cannot use the file editing tools in Claude Code. They keep shell access to run checks, so their instructions also forbid changing the candidate through the shell. The `test-engineer` agent can write tests during Build and only reports during Ship.

## Project profile

[`factory.json`](../factory.json) tells the skills where this project keeps its records, which capabilities the product has, how to name branches and who approves each step. Another project can reuse the skills by writing its own profile. The [lifecycle contract](agent-skills/references/lifecycle-contract.md) explains each field and the defaults without a profile.

Update the profile when an accepted decision changes one of these facts. Add `web-ui` to `capabilities` if the game gets a web interface. Release authority is `undecided`, so the Ship command stops before any release.

## What is included

| Asset | Path in `factory/agent-skills/` | Use |
| --- | --- | --- |
| Skills | `skills/` | Working method for each lifecycle stage |
| Commands | `.claude/commands/` | Entry point for each stage |
| Agents | `agents/` | Independent verifier and specialists |
| References | `references/` | Checklists that the skills consult |
| Evals | `evals/` | Check that skills trigger correctly and change agent behavior |
| Tests | `scripts/`, `hooks/*-test.sh` | Check the skills, eval runner and hooks |
| Hooks | `hooks/` | Optional automation, inactive |

The folder also holds the manifests and commands for other coding agents, which the upstream checks compare. Upstream setup guides, CI workflows and contributor instructions are not copied.

## Check the skills

The checks need Node.js, Bash and `jq`:

```bash
factory/check-skills.sh
```

The script runs the structural checks, routing evals and tests. The lifecycle check confirms that every skill and command has a stage, that Verify and Review start an independent agent, and that no skill, command or agent contains a known project path. It also checks `factory.json`. It cannot show how an agent behaves. Behavioral evals start real agents that spend tokens and can reach host files and the network. Run them on demand in a container without credentials.

## Precedence

Project instructions and accepted ADRs come first, then the project profile, then the skill. If a skill still conflicts with a project rule, follow the rule and report the conflict.

## Hooks

No hook is active. Enable each one through its own reviewed PR.

| Hook | Effect | Consider before enabling |
| --- | --- | --- |
| `session-start.sh` | Adds the skill selection guide to new sessions | Upstream leaves it off for hosts that already select skills, including Claude Code and Codex |
| `sdd-cache-*.sh` | Caches fetched documentation | Makes an extra network request on eligible fetches and stores page content locally |
| `simplify-ignore.sh` | Hides marked code blocks from the agent | Rewrites files on disk during a session |

## Change or update a skill

- **Adapt a skill** — Edit it in place without hard-coding this project's names or paths. Read those from the project profile, update its eval cases and keep **Local changes** above accurate.
- **Add or move a skill** — Update its Lifecycle Role, `lifecycle.json` and the table in `using-agent-skills`. The lifecycle check compares them.
- **Bring in upstream changes** — Compare the recorded commit with the new one, apply the changes we want and update the source table. Keep local adaptations.

Run `factory/check-skills.sh` in both cases and submit the change in its own PR.
