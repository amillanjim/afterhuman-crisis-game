# Factory skills

The factory's skills, evals, tests and hooks live in [`factory/agent-skills/`](agent-skills/). They started as a copy of [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) and we can adapt them. The original project uses the [MIT license](agent-skills/LICENSE).

| Source | Value |
| --- | --- |
| Upstream version | 0.6.21 |
| Upstream commit | [`702dac3bb2282d8c88c003acb15070e21331cd08`](https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08) |
| Local changes | None |

## Use the skills

The link `.claude/skills/agent-skills` loads the folder as a Claude Code plugin. Trust the project folder when Claude Code asks, then start a new session at the repository root. No installation is needed.

| Stage | Command |
| --- | --- |
| Define | `/agent-skills:spec` |
| Plan | `/agent-skills:plan` |
| Build | `/agent-skills:build` |
| Verify | `/agent-skills:test` |
| Review | `/agent-skills:review` |
| Ship | `/agent-skills:ship` |

Use the full names, because Claude Code has built-in commands that share some of the short ones. Agents can also select a skill from its description.

If the commands are missing, run `claude plugin list` and look for `agent-skills@skills-dir`. On Windows, enable Git symbolic links before cloning.

## What is included

| Asset | Path in `factory/agent-skills/` | Use |
| --- | --- | --- |
| Skills | `skills/` | Working method for each lifecycle stage |
| Commands | `.claude/commands/` | Entry point for each stage |
| Agents | `agents/` | Specialist reviewers. The Ship command uses three of them |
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

The script runs the structural checks, routing evals and tests. Behavioral evals start real agents that spend tokens and can reach host files and the network. Run them on demand in a container without credentials.

## Project rules take precedence

The copied skills keep some upstream defaults that differ from this repository. Follow the project rule until the skill is adapted.

| Topic | Upstream default | Project rule |
| --- | --- | --- |
| Specs | `SPEC.md` or `spec/` | `docs/specs/SPEC-NNNN-short-title.md` |
| Plans and tasks | `tasks/plan.md`, `tasks/todo.md` | Task records in `factory/tasks/` or the issue tracker |
| Decisions | `docs/decisions/` unless the project has a location | `docs/adr/ADR-NNNN-short-title.md` |
| Commits and branches | Upstream Git skill | [CONTRIBUTING.md](../CONTRIBUTING.md) |
| Failed verification | The test command can also implement the fix | Return the failure to the stage that owns it |
| Release | The Ship command recommends go or no-go | A recommendation does not authorize a release |

## Hooks

No hook is active. Enable each one through its own reviewed PR.

| Hook | Effect | Consider before enabling |
| --- | --- | --- |
| `session-start.sh` | Adds the skill selection guide to new sessions | Upstream leaves it off for hosts that already select skills, including Claude Code and Codex |
| `sdd-cache-*.sh` | Caches fetched documentation | Makes an extra network request on eligible fetches and stores page content locally |
| `simplify-ignore.sh` | Hides marked code blocks from the agent | Rewrites files on disk during a session |

## Change or update a skill

- **Adapt a skill** — Edit it in place without hard-coding this project's names or paths. Read those from project configuration, update its eval cases and set **Local changes** above to a short summary with the PR link.
- **Bring in upstream changes** — Compare the recorded commit with the new one, apply the changes we want and update the source table. Keep local adaptations.

Run `factory/check-skills.sh` in both cases and submit the change in its own PR.
