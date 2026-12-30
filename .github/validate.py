"""Validate PR metadata and repository documents against CONTRIBUTING.md."""
import json
import os
import re
import subprocess
from pathlib import Path

import yaml

TYPES = r"(?:feat|fix|refactor|docs|chore|test)"
SLUG = r"[a-z0-9]+(?:-[a-z0-9]+)*"
SUBJECT = TYPES + r"(?:\([^()\s]+\))?!?: \S.*"
# Sample inputs for skill evals can look like Task records.
SKILL_FIXTURES = "factory/agent-skills/evals/fixtures/"
TICKET = r"[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def filled(value):
    return isinstance(value, str) and value.strip() and not re.search(
        r"<[^>]+>|^(?:TBD|TODO|\.\.\.)$", value.strip(), re.I
    )


def sections(body, names, template):
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    parts = re.split(r"^## (.+)$", body, flags=re.M)
    require(parts[1::2] == names, f"Expected sections in order: {names}")
    for name, content in zip(names, parts[2::2]):
        require(content.strip() and content.strip() not in template.splitlines(), f"Fill in {name}")
    return parts[2::2]


def metadata(branch, title, body, template):
    match = re.fullmatch(TYPES + rf"/({TICKET})/{SLUG}", branch)
    require(match, "Expected type/TICKET-ID/short-description")
    require(re.fullmatch(SUBJECT, title), "Invalid PR title")
    outcome, _, _ = sections(body.replace("\r", ""), [
        "Task and outcome", "Verification", "Risks and recovery"
    ], template)
    require(re.search(r"(?<![\w-])" + re.escape(match[1]) + r"(?![\w-])", outcome),
            "Include the exact branch ticket in Task and outcome")
    require(re.search(r"https?://\S+|\]\([^)]+\)|#\d+", outcome), "Link the Task or issue")


def task(path, body, ticket):
    heading = re.fullmatch(r"# " + re.escape(ticket) + r" ([A-Z]\S* .+)", body.splitlines()[0])
    require(heading, "Expected # TICKET-ID Verb objective")
    slug = re.sub("[^a-z0-9]+", "-", heading[1].lower()).strip("-")
    require(Path(path).name == f"{ticket}-{slug}.md", "Filename must match Task heading")
    require(re.findall(r"^## (.+)$", body, re.M) == ["Plan", "Build", "Verify"], "Invalid Task sections")
    for label in re.findall(r"^- .+ —", Path("factory/task.md").read_text(), re.M):
        match = re.search("^" + re.escape(label) + r" (.+)$", body, re.M)
        require(match and filled(match[1]), f"Fill in {label}")


def spec(key, body):
    require(re.match(r"# " + key + r" — \S.+$", body, re.M) and "<feature>" not in body,
            "Invalid Spec heading")
    for label in ["Status", "Owner and revision"]:
        match = re.search(r"^- " + label + r" — (.+)$", body, re.M)
        require(match and filled(match[1]), f"Fill in {label}")
    _, _, table, _ = sections(body, ["Outcome", "Scope", "Acceptance criteria", "Learning"],
                              Path("docs/specs/template.md").read_text())
    rows = [[v.strip() for v in line.strip().strip("|").split("|")]
            for line in table.splitlines() if line.strip()]
    require(len(rows) >= 3 and rows[0] == ["ID", "Given", "When", "Then", "Verification"]
            and len(rows[1]) == 5 and all(re.fullmatch(":?-{3,}:?", x) for x in rows[1]),
            "Expected acceptance criteria table")
    ids = set()
    for row in rows[2:]:
        require(len(row) == 5 and all(map(filled, row)) and row[0] not in ids,
                "Fill all criterion cells and use unique IDs")
        ids.add(row[0])


def adr(key, body, new):
    import datetime
    start, front, markdown = body.split("---\n", 2)
    data = yaml.safe_load(front)
    require(not start and data["id"] == key and filled(data["title"])
            and markdown.strip().splitlines()[0] == "# " + data["title"], "Invalid ADR ID or title")
    status = data["status"]
    require(status in {"proposed", "accepted", "deprecated", "superseded", "rejected"},
            "Unknown ADR status")
    require(not new or status == "proposed" or (status == "accepted" and data["supersedes"]),
            "New ADR must be proposed unless replacing a decision")
    datetime.date.fromisoformat(str(data["date"]))
    require(filled(data["decision"]), "Missing decision")
    for field in ["contexts", "scope", "contracts", "references", "supersedes"]:
        require(isinstance(data[field], list) and all(map(filled, data[field])), field)
    require(data["contexts"] and data["scope"], "Missing contexts or scope")
    require(all(re.fullmatch(r".+@\S+", c) for c in data["contracts"]), "Expected path@revision")
    rules = set()
    for rule in data["rules"]:
        require(filled(rule["id"]) and rule["id"] not in rules and
                any(filled(rule.get(k)) for k in ["must", "must_not"]), "Invalid rule")
        rules.add(rule["id"])
    covered = set()
    for check in data["verification"]:
        require(filled(check["check"]) and isinstance(check["rule_ids"], list)
                and check["rule_ids"], "Missing verification")
        covered.update(check["rule_ids"])
    require(rules and rules == covered, "Map every rule to verification")
    sections(markdown.split("## Example (optional)")[0], ["Context and rationale", "Consequences"],
             Path("docs/adr/template.md").read_text())
    return data


def git(*args):
    return subprocess.check_output(["git", *args], text=True).rstrip("\n")


def documents(base, ticket):
    previous = set(git("ls-tree", "-r", "--name-only", base).splitlines())
    current = set(git("ls-files").splitlines())
    changed = set(git("diff", "--name-only", base).splitlines())
    decisions = {}
    for folder, prefix in [("adr", "ADR"), ("specs", "SPEC")]:
        directory = f"docs/{folder}/"
        def records(paths):
            result = {}
            for path in sorted(paths):
                if not path.startswith(directory) or path == directory + "template.md":
                    continue
                match = re.fullmatch(directory + prefix + rf"-(\d{{4}})-{SLUG}\.md", path)
                require(match and int(match[1]) not in result, f"Invalid or duplicate path: {path}")
                result[int(match[1])] = path
            return result

        old, now = records(previous), records(current)
        require(old.keys() <= now.keys(), f"Preserve existing {prefix} records")
        next_id = max(old, default=0) + 1
        for number, path in sorted(now.items()):
            key = f"{prefix}-{number:04}"
            if number not in old:
                require(number == next_id, f"Expected {prefix}-{next_id:04}: {path}")
                next_id += 1
            print("Checking", path)
            require(not Path(path).is_symlink(), "Expected regular document")
            body = Path(path).read_text()
            if prefix == "SPEC":
                spec(key, body)
            else:
                decisions[key] = adr(key, body, number not in old)
    for key, data in decisions.items():
        successor = data["superseded_by"]
        if data["status"] == "superseded":
            require(successor in decisions and decisions[successor]["status"] == "accepted"
                    and key in decisions[successor]["supersedes"], f"Invalid successor for {key}")
        else:
            require(successor is None, f"Unexpected successor for {key}")
        for predecessor in data["supersedes"]:
            require(predecessor in decisions and decisions[predecessor]["superseded_by"] == key,
                    f"Missing reciprocal link for {key}")
    for path in sorted(changed & current):
        if not path.endswith(".md") or path == "factory/task.md" or path.startswith(
                ("docs/specs/", "docs/adr/", SKILL_FIXTURES)):
            continue
        name = Path(path).name
        require(not re.match(r"(ADR|SPEC)-\d", name) or path.startswith(("docs/adr/", "docs/specs/")),
                f"Wrong document directory: {path}")
        require(not Path(path).is_symlink(), "Expected regular Markdown file")
        body = Path(path).read_text()
        if (name.startswith(ticket + "-") or "tasks" in Path(path).parts
                or re.match(r"[A-Za-z]+-\d+-", name)
                or body.startswith("# " + ticket + " ") or "- Revision and changed paths —" in body):
            print("Checking Task", path)
            task(path, body, ticket)


if __name__ == "__main__":
    pr = json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text())["pull_request"]
    branch = pr["head"]["ref"]
    base, head = pr["base"]["sha"], pr["head"]["sha"]
    metadata(branch, pr["title"], pr["body"] or "", git("show", base + ":.github/pull_request_template.md"))
    for subject in git("log", "--format=%s", base + ".." + head).splitlines():
        require(re.fullmatch(SUBJECT, subject), f"Invalid commit subject: {subject!r}")
    documents(base, branch.split("/")[1])
    print("Contribution structure passed")
