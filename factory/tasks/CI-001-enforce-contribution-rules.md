# CI-001 Enforce contribution rules

- Owner and independent reviewer — amillanjim, independent reviewer pending
- Spec or issue and revision — Self-contained CI-001, revision 1
- Dependencies and accepted inputs — CONTRIBUTING.md and templates at 49a8570

## Plan

- Acceptance criteria and failure case — AC-01 block direct pushes and restrict merging to the owner. AC-02 reject malformed PRs, branches, commits and documents. AC-03 require the check before merge.
- Allowed paths, exclusions and permissions — GitHub rulesets, .github and this Task. Read-only workflow, no game changes.
- Budget and stop conditions — Five minutes per run. Stop on invalid structure.

## Build

- Smallest change and recovery steps — Add one required check. If it fails incorrectly, fix the validator through a PR. Remove the check requirement before retiring the workflow.

## Verify

- Revision and changed paths — Revision 1 against 49a8570, .github/workflows/contributions.yml, .github/validate.py, .github/test_validate.py and this Task.
- Checks, expected results and observed evidence — AC-01 GitHub returned active rules with user-only PR bypass on updates and no bypass on PR requirements. AC-02 four local test groups passed with valid and invalid examples. AC-03 verify the required context against the live PR before merging.
- Remaining risks, learning and handoff — Review meaning, evidence, external Tasks and workflow changes manually. Independent review pending.
