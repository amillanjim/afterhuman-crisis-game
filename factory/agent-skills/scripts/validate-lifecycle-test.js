'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { validate, validateProfile } = require('./validate-lifecycle');

const ROOT = path.resolve(__dirname, '..');

function copyPack(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lifecycle-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const name of ['skills', 'agents', 'commands', '.claude', '.gemini', 'lifecycle.json']) {
    fs.cpSync(path.join(ROOT, name), path.join(dir, name), { recursive: true });
  }
  return dir;
}

function edit(dir, file, from, to) {
  const target = path.join(dir, file);
  const before = fs.readFileSync(target, 'utf8');
  assert.ok(before.includes(from), `${file} should contain ${from}`);
  fs.writeFileSync(target, before.replace(from, () => to));
}

test('the pack fits its lifecycle', () => assert.deepStrictEqual(validate(ROOT), []));

const BREAKS = [
  ['a skill without a role', 'skills/idea-refine/SKILL.md', '## Lifecycle Role', '## Something Else', /missing '## Lifecycle Role'/],
  ['a skill in the wrong stage', 'skills/test-driven-development/SKILL.md', '| Build | Builder |', '| Verify | Verifier |', /does not match lifecycle\.json/],
  ['a web skill without its condition', 'skills/frontend-ui-engineering/SKILL.md', 'Product has `web-ui`. ', '', /'web-ui' condition/],
  ['a router that omits a skill', 'skills/using-agent-skills/SKILL.md', '| Verify | `independent-verification` |', '| Verify | `other` |', /'independent-verification' is missing/],
  ['a fixed Spec path', '.claude/commands/spec.md', 'Finish with', 'Save it to SPEC.md. Finish with', /project path 'SPEC\.md'/],
  ['a fixed decision folder', 'skills/documentation-and-adrs/SKILL.md', '## When to Use', 'Use docs/decisions/ here.\n\n## When to Use', /docs\/decisions\//],
  ['a fixed runbook folder', 'skills/observability-and-instrumentation/SKILL.md', '## When to Use', 'Use docs/runbooks/ here.\n\n## When to Use', /docs\/runbooks\//],
  ['a fixed constraints location', '.claude/commands/constraints.md', 'the constraints record** at', 'CONSTRAINTS.md** at the repo root, not', /CONSTRAINTS\.md/],
  ['a fixed path in an agent', 'agents/verifier.md', '## Inputs', 'Read docs/plans/x.md.\n\n## Inputs', /agents\/verifier\.md: names the project path/],
  ['a command that hides its stage', '.gemini/commands/test.toml', '**Build**', 'Build', /does not state its stage/],
  ['a review in the current session', 'commands/review.toml', 'agent in a fresh context', 'skill here', /must start the 'code-reviewer' agent/],
  ['a verifier command that allows hints', '.claude/commands/verify.md', 'Do not open the code', 'Open the code', /must keep the brief free of hints/],
  ['a brief without the hint rule', 'commands/verify.toml', 'Do not add what to look for', 'Add what to look for', /must keep the brief free of hints/],
  ['a brief with a field for hints', '.gemini/commands/review.toml', '   Base: <revision>', '   Suspected defects: <list>\n   Base: <revision>', /unexpected field 'Suspected defects'/],
  ['a build loop that passes hints', '.claude/commands/build.md', 'any hint about what to check', 'nothing else', /must keep the brief free of hints/],
  ['an independent agent without a mapped skill', 'lifecycle.json', '"verifier": "independent-verification"', '"test-engineer": "test-driven-development"', /'verifier' has no skill to preload/],
  ['a reviewer without its skill', 'agents/code-reviewer.md', 'skills: code-review-and-quality', 'color: blue', /must preload 'code-review-and-quality'/],
  ['a verifier that can edit', 'agents/verifier.md', 'disallowedTools: Edit, Write', 'disallowedTools: Write', /must disallow Edit/],
];
for (const [name, file, from, to, expected] of BREAKS) {
  test(`rejects ${name}`, (t) => {
    const dir = copyPack(t);
    edit(dir, file, from, to);
    const errors = validate(dir);
    assert.ok(errors.some((e) => expected.test(e)), errors.join('\n') || 'no error reported');
  });
}

test('rejects a skill or command without a stage', (t) => {
  const dir = copyPack(t);
  const file = path.join(dir, 'lifecycle.json');
  const lifecycle = JSON.parse(fs.readFileSync(file, 'utf8'));
  delete lifecycle.skills['idea-refine'];
  delete lifecycle.commands.verify;
  fs.writeFileSync(file, JSON.stringify(lifecycle));
  const errors = validate(dir).join('\n');
  assert.match(errors, /skill 'idea-refine' has no stage/);
  assert.match(errors, /command 'verify' has no stage/);
  assert.match(errors, /stage 'Verify' has no command/);
});

const PROFILE = {
  version: 1,
  instructions: ['RULES.md'],
  product: { capabilities: ['web-ui'] },
  artifacts: Object.fromEntries(['idea', 'spec', 'plan', 'task', 'decision', 'constraints'].map((n) => [n, { path: `records/${n}.md` }])),
  branch: 'topic/name',
  checks: { all: 'make test' },
  authority: { spec: 'lead', plan: 'lead', merge: 'lead', release: 'undecided' },
};
function profileErrors(t, change) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'profile-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(path.join(dir, 'RULES.md'), '');
  const profile = structuredClone(PROFILE);
  change(profile);
  fs.writeFileSync(path.join(dir, 'factory.json'), JSON.stringify(profile));
  return validateProfile(path.join(dir, 'factory.json'));
}

test('accepts a complete profile', (t) => assert.deepStrictEqual(profileErrors(t, () => {}), []));

const PROFILE_BREAKS = [
  ['a missing artifact', (p) => delete p.artifacts.spec, /artifacts\.spec\.path/],
  ['a path outside the project', (p) => { p.artifacts.task.path = '../tasks.md'; }, /artifacts\.task\.path/],
  ['a template that does not exist', (p) => { p.artifacts.spec.template = 'none.md'; }, /'none\.md' does not exist/],
  ['a missing instruction file', (p) => { p.instructions = ['none.md']; }, /'none\.md' does not exist/],
  ['an unnamed authority', (p) => delete p.authority.release, /authority\.release/],
  ['a malformed capability list', (p) => { p.product.capabilities = 'web-ui'; }, /product\.capabilities/],
];
for (const [name, change, expected] of PROFILE_BREAKS) {
  test(`rejects a profile with ${name}`, (t) => {
    assert.ok(profileErrors(t, change).some((e) => expected.test(e)));
  });
}
