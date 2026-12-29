# Afterhuman Crisis

An original zombie survival game and the AI-assisted software factory used to develop it.

This repository starts with documentation and working agreements. There is no build or runtime yet.

## First tasks

These two drafts can be prepared independently.

| ID | Assignment | Intended output |
| --- | --- | --- |
| P01a | Define the first playable encounter and the learning goal. | `docs/product/vision.md` |
| P03a | Assess repository, runner and deployment constraints using read-only evidence. | `docs/engineering/capabilities.md` |

The engine, target platform and release architecture remain open. Reserve `game/` for the game and `factory/` for development tooling.

## Working documents

See the [contributing guide](CONTRIBUTING.md) for naming conventions and when to use a Spec or a Task.

- Read the [agent instructions](AGENTS.md) before starting a task.
- Copy the [task template](factory/task.md) into the issue or work note.
- Use the [feature specification](docs/specs/template.md) for new behavior and the [ADR template](docs/adr/template.md) for architectural choices. Each ADR keeps the decision, rules and check references in YAML front matter. Read the Markdown body for rationale, trade-offs and examples.
