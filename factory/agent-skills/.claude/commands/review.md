---
description: Conduct a five-axis code review — correctness, readability, architecture, security, performance
disable-model-invocation: true
---

Invoke the agent-skills:code-review-and-quality skill.

This command covers the **Review** stage. Read `factory.json` and the project instructions first, following the lifecycle contract in the skill's references.

$ARGUMENTS

1. **Check that the candidate is ready.** Find the Verify report for this exact revision. If it is missing, failed or belongs to another revision, return the candidate to Verify.
2. **Start the `code-reviewer` agent in a fresh context.** Give it the Task, Spec, applicable rules, Verify report, and base and candidate revisions. Leave out the Builder's reasoning. If agents are unavailable, use a new session that did not contribute to the candidate.
3. **Add a specialist when the change needs one.** Start `security-auditor` for untrusted input, secrets, permissions or dependencies. For products with the `web-ui` capability, start `accessibility-auditor` or `web-performance-auditor` when the interface changes. Run them in parallel.

The review covers all five axes:

1. **Correctness** — Does it match the Spec? Edge cases handled? Tests adequate?
2. **Readability** — Clear names? Straightforward logic? Well-organized?
3. **Architecture** — Follows accepted decisions and existing patterns? Clean boundaries?
4. **Security** — Input validated? Secrets safe? Permissions checked?
5. **Performance** — Within the agreed budget? No unbounded work?

Categorize findings as Critical, Required, Optional, or Nit, with file:line references and recommendations. Critical and Required findings block approval. A Critical or High finding from a specialist counts as Critical or Required here. Name the stage that owns each one.

Report the verdict and do not change the candidate. Approval does not authorize a merge or release.
