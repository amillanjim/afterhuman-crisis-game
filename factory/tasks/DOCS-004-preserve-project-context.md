# DOCS-004 Preserve project context

- Owner and independent reviewer — Documentation agent, independent review requested from project owner
- Spec or issue and revision — Self-contained DOCS-004 revision 1
- Dependencies and accepted inputs — V2.1 planning files and repository at a25d2c3

## Plan

- Acceptance criteria and failure case — AC-01 recover both guides and all 69 prompts. AC-02 expose all 64 unique tasks through working links from a shared tracker. Missing entries fail verification.
- Allowed paths, exclusions and permissions — README.md, AGENTS.md, docs and this Task. Publish PR only.
- Budget and stop conditions — Stop publication if recovery is incomplete.

## Build

- Smallest change and recovery steps — Preserve the snapshot, add overview and progress links. Revert the documentation commit to roll back.

## Verify

- Revision and changed paths — Revision 1 against a25d2c3 in the paths above.
- Checks, expected results and observed evidence — AC-01 compare the recovered text with the originals ignoring final empty lines. AC-02 resolve local links and compare unique IDs with the prompt inventory. See PR for results.
- Remaining risks, learning and handoff — Archived instructions may be stale. Confirm the current handoff during independent review.
