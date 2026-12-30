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
  for (const name of ['skills', 'references', 'lifecycle.json']) {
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
  ['a fixed Spec path', 'skills/spec-driven-development/SKILL.md', '## When to Use', 'Save it to SPEC.md.\n\n## When to Use', /project path 'SPEC\.md'/],
  ['a fixed decision folder', 'skills/documentation-and-adrs/SKILL.md', '## When to Use', 'Use docs/decisions/ here.\n\n## When to Use', /docs\/decisions\//],
  ['a fixed runbook folder', 'skills/observability-and-instrumentation/SKILL.md', '## When to Use', 'Use docs/runbooks/ here.\n\n## When to Use', /docs\/runbooks\//],
  ['a fixed constraints location', 'skills/constraint-driven-development/SKILL.md', '## When to Use', 'Save CONSTRAINTS.md at the repo root.\n\n## When to Use', /CONSTRAINTS\.md/],
  ['a fixed path in a role', 'references/role-verifier.md', '## Inputs', 'Read docs/plans/x.md.\n\n## Inputs', /role-verifier\.md: names the project path/],
  ['a stage without a starting procedure', 'skills/shipping-and-launch/SKILL.md', '## Start This Stage', '## Other', /missing '## Start This Stage'/],
  ['a stage that hides its name', 'skills/incremental-implementation/SKILL.md', '**Build**', 'Build', /does not state its stage/],
  ['a stage that ignores the profile', 'skills/planning-and-task-breakdown/SKILL.md', 'Read `factory.json`', 'Read the profile', /does not read the project profile/],
  ['a review in the current session', 'skills/code-review-and-quality/SKILL.md', 'in a fresh context', 'here', /must start the 'code-reviewer' role/],
  ['a verification that allows hints', 'skills/independent-verification/SKILL.md', 'Do not open the code', 'Open the code', /must keep the brief free of hints/],
  ['a brief without the hint rule', 'skills/independent-verification/SKILL.md', 'Do not add what to look for', 'Add what to look for', /must keep the brief free of hints/],
  ['a brief with a field for hints', 'skills/code-review-and-quality/SKILL.md', '   Base: <revision>', '   Suspected defects: <list>\n   Base: <revision>', /unexpected field 'Suspected defects'/],
  ['a stage without a brief', 'skills/independent-verification/SKILL.md', '```text', '```', /has no brief/],
  ['a build loop that passes hints', 'skills/incremental-implementation/SKILL.md', 'any hint about what to check', 'nothing else', /must keep the brief free of hints/],
  ['a role without its skill', 'references/role-test-engineer.md', '`test-driven-development` skill', 'usual process', /must follow the 'test-driven-development' skill/],
  ['a verifier that can edit', 'references/role-verifier.md', 'including through shell commands', 'if possible', /must forbid changing the candidate/],
  ['a verifier that may report and repair', 'lifecycle.json', '"skill": "independent-verification", "reportOnly": true', '"skill": "independent-verification", "reportOnly": false', /needs a report-only role/],
  ['a host folder in a skill', 'skills/idea-refine/SKILL.md', '## When to Use', 'Save it in .claude/skills.\n\n## When to Use', /depends on one host \('\.claude'\)/],
  ['a host tool in a skill', 'skills/idea-refine/SKILL.md', '## When to Use', 'Call AskUserQuestion.\n\n## When to Use', /depends on one host \('AskUserQuestion'\)/],
  ['a host command in a reference', 'references/definition-of-done.md', '\n## ', '\nRun `/verify` first.\n\n## ', /depends on one host \('`\/verify'\)/],
  ['a host instruction file in a skill', 'skills/idea-refine/SKILL.md', '## When to Use', 'Add it to CLAUDE.md.\n\n## When to Use', /depends on one host \('CLAUDE\.md'\)/],
  ['a host command line in a skill', 'skills/idea-refine/SKILL.md', '## When to Use', 'Run claude -p here.\n\n## When to Use', /depends on one host \('claude -p'\)/],
  ['a host field in a skill', 'skills/idea-refine/SKILL.md', 'name: idea-refine', 'name: idea-refine\nuser-invocable: true', /'user-invocable' is not a portable/],
];
for (const [name, file, from, to, expected] of BREAKS) {
  test(`rejects ${name}`, (t) => {
    const dir = copyPack(t);
    edit(dir, file, from, to);
    const errors = validate(dir);
    assert.ok(errors.some((e) => expected.test(e)), errors.join('\n') || 'no error reported');
  });
}

for (const name of ['.claude', '.gemini', '.codex-plugin', 'commands', 'agents', 'hooks']) {
  test(`rejects the host folder ${name}`, (t) => {
    const dir = copyPack(t);
    fs.mkdirSync(path.join(dir, name));
    assert.ok(validate(dir).some((e) => e.startsWith(`${name}/: belongs to specific hosts`)));
  });
}

test('rejects a host instruction file in the pack', (t) => {
  const dir = copyPack(t);
  fs.writeFileSync(path.join(dir, 'CLAUDE.md'), '');
  assert.ok(validate(dir).some((e) => e.startsWith('CLAUDE.md: belongs to one host')));
});

test('rejects a skill, role or stage without an owner', (t) => {
  const dir = copyPack(t);
  const file = path.join(dir, 'lifecycle.json');
  const lifecycle = JSON.parse(fs.readFileSync(file, 'utf8'));
  delete lifecycle.skills['idea-refine'];
  delete lifecycle.roles['test-engineer'];
  lifecycle.stages[3].skill = 'idea-refine';
  fs.writeFileSync(file, JSON.stringify(lifecycle));
  const errors = validate(dir).join('\n');
  assert.match(errors, /skill 'idea-refine' has no stage/);
  assert.match(errors, /role 'test-engineer' is not declared/);
  assert.match(errors, /stage 'Verify' has no main skill/);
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
