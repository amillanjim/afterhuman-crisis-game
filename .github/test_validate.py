import unittest
from pathlib import Path
from unittest.mock import patch

import validate
from validate import adr, metadata, spec, task


class Rules(unittest.TestCase):
    def test_pr(self):
        args = ["feat/ABC-42/login", "feat(auth)!: add login",
                "## Task and outcome\nABC-42 #42\n## Verification\nTests passed\n## Risks and recovery\nRevert",
                ""]
        metadata(*args)
        for index, bad in [(0, "feat/ABC-42/Login"), (0, "fix/abc-42/login"),
                           (1, "feat:  login"), (2, "ABC-42 #42")]:
            candidate = args.copy()
            candidate[index] = bad
            with self.assertRaises(ValueError):
                metadata(*candidate)

    def test_spec(self):
        body = """# SPEC-0001 — Login
- Status — Draft
- Owner and revision — Alex v1
## Outcome
Users can sign in.
## Scope
Password only.
## Acceptance criteria
| ID | Given | When | Then | Verification |
| --- | --- | --- | --- | --- |
| AC-01 | Account | Login | Session | Request profile |
## Learning
Measure sign-in rate."""
        spec("SPEC-0001", body)
        with self.assertRaises(ValueError):
            spec("SPEC-0001", body.replace("Session", ""))

    def test_adr(self):
        body = Path("docs/adr/template.md").read_text().replace("NNNN", "0001")
        import re
        body = re.sub("<[^>]+>", "Example", body).replace("YYYY-MM-DD", "2026-12-29")
        body = re.sub(r"(?m)^(What .+)$", "Rationale and impact.", body)
        adr("ADR-0001", body, True)
        with self.assertRaises(ValueError):
            adr("ADR-0001", body.replace("[R1, R2]", "[R1]"), True)

    def test_task(self):
        body = Path("factory/task.md").read_text().replace(
            "<TICKET-ID> <Verb> <objective>", "ABC-42 Add login").replace("—", "— Details")
        task("ABC-42-add-login.md", body, "ABC-42")
        with self.assertRaises(ValueError):
            task("ABC-42-add-logout.md", body, "ABC-42")

    def test_skill_fixtures_are_not_tasks(self):
        fixture = "factory/agent-skills/evals/fixtures/example/tasks/plan.md"
        for path, exempt in [(fixture, True), ("factory/tasks/plan.md", False),
                             ("factory/agent-skills/tasks/plan.md", False)]:
            def fake_git(*args):
                return "" if args[0] == "ls-tree" else path
            with self.subTest(path), patch.object(validate, "git", fake_git), \
                    patch.object(Path, "is_symlink", return_value=False), \
                    patch.object(Path, "read_text", return_value="# Sample plan"), \
                    patch.object(validate, "task") as check:
                validate.documents("base", "ABC-42")
                self.assertEqual(check.called, not exempt)
