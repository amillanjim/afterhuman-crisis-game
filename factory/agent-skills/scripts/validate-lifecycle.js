#!/usr/bin/env node
/**
 * validate-lifecycle.js
 *
 * Checks that every skill and role fits the lifecycle in lifecycle.json: one
 * declared role per skill, a starting procedure for each stage, independent
 * verification and review, reviewers that never change the candidate, and no
 * known project paths.
 *
 * It also keeps the pack agent-neutral. The same files must work in any coding
 * agent, so nothing may depend on one host's folders, tools or commands.
 *
 * With --profile <file>, it also checks a project's factory.json.
 *
 * It checks structure. Only the behavioral evals show what an agent does.
 *
 * Exit codes: 0 = all clear, 1 = one or more problems.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ARTIFACTS = ['idea', 'spec', 'plan', 'task', 'decision', 'constraints'];
const AUTHORITIES = ['spec', 'plan', 'merge', 'release'];
const CAPABILITY_RE = /^[a-z][a-z0-9-]*$/;
// Locations that belong to a project. Skills read them from its profile.
const FIXED_PATH_RE =
  /(?:docs\/(?:ideas|intent|decisions|specs|adr|plans|runbooks)\/(?!\*)|factory\/tasks\/|CONSTRAINTS\.md\W{1,3}(?:at|in) the (?:repo(?:sitory)?|project) root|tasks\/(?:plan|todo)\.md|\bSPEC(?:-[^\s`]+)?\.md)/g;
// A brief points to records. Any other field could carry a hint.
const BRIEF_FIELDS = ['Role', 'Skill', 'Repository', 'Task', 'Spec', 'Approved plan entry', 'Rules', 'Checks', 'Verify report', 'Base', 'Candidate'];
const NO_HINTS = ['Do not open the code', 'Send only this brief', 'Do not add what to look for'];
const START = 'Start This Stage';
// Fields that the Agent Skills format defines. Hosts add their own, which others ignore.
const PORTABLE_FIELDS = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'];
// Folders, tools, settings and commands that exist in one host only.
const HOST_RE =
  /\.(?:claude|codex|gemini|cursor|opencode)\b|\b(?:CLAUDE|GEMINI)\.md\b|\bclaude -p\b|\bcodex exec\b|\bgemini -p\b|\bopencode run\b|\bClaude Code\b|\bCodex CLI\b|\bGemini CLI\b|\bsubagent_type\b|\bdisallowedTools\b|\$ARGUMENTS\b|\bAskUserQuestion\b|\bTodoWrite\b|\bAgent Teams\b|\bAgent tool\b|`\/(?:[a-z-]+:)?(?:spec|constraints|plan|build|test|code-simplify|verify|review|a11y|webperf|ship)\b/g;
// Folders that a host reads by name. The pack has one source for every host.
const HOST_DIRS = ['commands', 'agents', 'hooks'];
const HOST_FILES = ['CLAUDE.md', 'GEMINI.md', '.mcp.json'];

const read = (file) => fs.readFileSync(file, 'utf8');
function section(text, heading) {
  const start = text.indexOf(`\n## ${heading}\n`);
  if (start < 0) return null;
  const end = text.indexOf('\n## ', start + 1);
  return text.slice(start, end < 0 ? undefined : end);
}

function compareNames(errors, kind, declared, present) {
  for (const name of present) if (!declared.includes(name)) errors.push(`lifecycle.json: ${kind} '${name}' has no stage`);
  for (const name of declared) if (!present.includes(name)) errors.push(`lifecycle.json: ${kind} '${name}' does not exist`);
}

function fixedPaths(errors, file, text) {
  for (const match of text.match(FIXED_PATH_RE) || []) {
    errors.push(`${file}: names the project path '${match}'. Read it from the project profile`);
  }
}

function hostTerms(errors, file, text) {
  for (const match of new Set(text.match(HOST_RE) || [])) {
    errors.push(`${file}: depends on one host ('${match}'). Describe the action so that any agent can do it`);
  }
}

function textFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? textFiles(file) : [file];
  });
}

function validate(root) {
  const errors = [];
  const lifecycle = JSON.parse(read(path.join(root, 'lifecycle.json')));
  const stageNames = lifecycle.stages.map((stage) => stage.name);
  const knownStages = (label, stages) => {
    if (!Array.isArray(stages) || stages.length === 0) errors.push(`lifecycle.json: ${label} has no stage`);
    for (const stage of stages || []) {
      if (!stageNames.includes(stage)) errors.push(`lifecycle.json: ${label} uses unknown stage '${stage}'`);
    }
  };

  // Skills
  const skillsDir = path.join(root, 'skills');
  const skills = fs.readdirSync(skillsDir).filter((d) => fs.existsSync(path.join(skillsDir, d, 'SKILL.md'))).sort();
  compareNames(errors, 'skill', Object.keys(lifecycle.skills), skills);
  const router = read(path.join(skillsDir, 'using-agent-skills', 'SKILL.md'));
  for (const name of skills) {
    const file = `skills/${name}/SKILL.md`;
    const text = read(path.join(root, file));
    fixedPaths(errors, file, text);
    for (const [, field] of text.split('\n---')[0].matchAll(/^([A-Za-z][\w-]*):/gm)) {
      if (!PORTABLE_FIELDS.includes(field)) errors.push(`${file}: '${field}' is not a portable frontmatter field`);
    }
    const entry = lifecycle.skills[name];
    if (!entry) continue;
    knownStages(`skill '${name}'`, entry.stages);
    const stages = entry.stages.length === stageNames.length ? 'All' : entry.stages.join(', ');
    const role = section(text, 'Lifecycle Role');
    if (!role) {
      errors.push(`${file}: missing '## Lifecycle Role'`);
    } else {
      if (!role.includes(`| ${stages} | ${entry.role} |`)) {
        errors.push(`${file}: Lifecycle Role does not match lifecycle.json (${stages}, ${entry.role})`);
      }
      for (const label of ['Input', 'Output', 'Next']) {
        if (!role.includes(`- **${label}:** `)) errors.push(`${file}: Lifecycle Role has no ${label}`);
      }
      if (!role.includes('references/shared/lifecycle-contract.md')) {
        errors.push(`${file}: Lifecycle Role does not link the lifecycle contract`);
      }
      if (entry.capability && !role.includes(`Product has \`${entry.capability}\``)) {
        errors.push(`${file}: Lifecycle Role does not state the '${entry.capability}' condition`);
      }
    }
    if (!router.includes(`| ${stages} | \`${name}\` | ${entry.role} |`)) {
      errors.push(`skills/using-agent-skills/SKILL.md: '${name}' is missing or has another stage or role`);
    }
  }

  // Stages
  for (const { name, skill, role } of lifecycle.stages) {
    if (!(lifecycle.skills[skill]?.stages || []).includes(name)) {
      errors.push(`lifecycle.json: stage '${name}' has no main skill that covers it`);
    }
    const file = `skills/${skill}/SKILL.md`;
    if (!skills.includes(skill)) continue;
    const start = section(read(path.join(root, file)), START);
    if (!start) {
      errors.push(`${file}: missing '## ${START}'`);
      continue;
    }
    if (!start.includes(`**${name}**`)) errors.push(`${file}: '${START}' does not state its stage (${name})`);
    if (!start.includes('factory.json')) errors.push(`${file}: '${START}' does not read the project profile`);
    if (name === 'Build' && !start.includes('any hint about what to check')) {
      errors.push(`${file}: must keep the brief free of hints`);
    }
    if (!['Verify', 'Review'].includes(name)) continue;
    // These stages need an agent that did not build the candidate.
    if (!lifecycle.roles[role]?.reportOnly) errors.push(`lifecycle.json: stage '${name}' needs a report-only role`);
    if (!start.includes(`references/shared/role-${role}.md`) || !start.includes('in a fresh context')) {
      errors.push(`${file}: must start the '${role}' role in a fresh context`);
    }
    if (!NO_HINTS.every((phrase) => start.includes(phrase))) errors.push(`${file}: must keep the brief free of hints`);
    const brief = (start.match(/```text\n([\s\S]*?)```/) || ['', ''])[1];
    if (!brief) errors.push(`${file}: '${START}' has no brief`);
    for (const [, field] of brief.matchAll(/^ *([A-Z][^:\n]*):/gm)) {
      if (!BRIEF_FIELDS.includes(field)) errors.push(`${file}: the brief has an unexpected field '${field}'`);
    }
  }

  // Roles
  const referencesDir = path.join(root, 'references');
  const roles = fs.readdirSync(referencesDir)
    .map((f) => (f.match(/^role-(.+)\.md$/) || [])[1]).filter(Boolean).sort();
  for (const name of roles) if (!lifecycle.roles[name]) errors.push(`lifecycle.json: role '${name}' is not declared`);
  for (const [name, { skill, reportOnly }] of Object.entries(lifecycle.roles)) {
    const file = `references/role-${name}.md`;
    if (!skills.includes(skill)) errors.push(`lifecycle.json: role skill '${skill}' does not exist`);
    if (!roles.includes(name)) {
      errors.push(`lifecycle.json: role '${name}' does not exist`);
      continue;
    }
    const text = read(path.join(root, file));
    fixedPaths(errors, file, text);
    if (!text.includes(`\`${skill}\` skill`)) errors.push(`${file}: must follow the '${skill}' skill`);
    if (reportOnly && !/Never (?:change|edit)[^.\n]*candidate[^.\n]*, including through shell commands/.test(text)) {
      errors.push(`${file}: must forbid changing the candidate`);
    }
  }

  // Agent neutrality
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (entry.isDirectory() && (entry.name.startsWith('.') || HOST_DIRS.includes(entry.name))) {
      errors.push(`${entry.name}/: belongs to specific hosts. Put the content in a skill or a reference`);
    }
  }
  for (const file of textFiles(root)) {
    if (HOST_FILES.includes(path.basename(file))) {
      errors.push(`${path.relative(root, file)}: belongs to one host. Use AGENTS.md or a skill`);
    }
  }
  for (const file of [...textFiles(skillsDir), ...textFiles(referencesDir)]) {
    hostTerms(errors, path.relative(root, file).split(path.sep).join('/'), read(file));
  }
  return errors;
}

function validateProfile(file) {
  let profile;
  try {
    profile = JSON.parse(read(file));
  } catch (err) {
    return [`${file}: ${err.message}`];
  }
  if (profile === null || typeof profile !== 'object') return [`${file}: must be an object`];
  const errors = [];
  const base = path.dirname(path.resolve(file));
  const text = (value) => typeof value === 'string' && value.trim() !== '';
  const inside = (value) => text(value) && !path.isAbsolute(value) && !value.split(/[\\/]/).includes('..');
  const existing = (label, value) => {
    if (!inside(value)) errors.push(`${file}: ${label} must be a path inside the project`);
    else if (!fs.existsSync(path.join(base, value))) errors.push(`${file}: ${label} '${value}' does not exist`);
  };
  if (profile.version !== 1) errors.push(`${file}: version must be 1`);
  if (!Array.isArray(profile.instructions) || profile.instructions.length === 0) {
    errors.push(`${file}: instructions must list at least one file`);
  } else {
    for (const entry of profile.instructions) existing('instructions', entry);
  }
  const capabilities = profile.product?.capabilities;
  if (!Array.isArray(capabilities) || !capabilities.every((c) => typeof c === 'string' && CAPABILITY_RE.test(c))) {
    errors.push(`${file}: product.capabilities must be a list of lowercase names`);
  }
  for (const name of ARTIFACTS) {
    const artifact = profile.artifacts?.[name];
    if (!inside(artifact?.path)) errors.push(`${file}: artifacts.${name}.path must be a path inside the project`);
    if (artifact?.template !== undefined) existing(`artifacts.${name}.template`, artifact.template);
  }
  for (const name of AUTHORITIES) {
    if (!text(profile.authority?.[name])) errors.push(`${file}: authority.${name} must name who approves, or 'undecided'`);
  }
  if (!text(profile.branch)) errors.push(`${file}: branch must give the branch name format`);
  if (!profile.checks || !Object.values(profile.checks).length || !Object.values(profile.checks).every(text)) {
    errors.push(`${file}: checks must name at least one command`);
  }
  return errors;
}

if (require.main === module) {
  const at = process.argv.indexOf('--profile');
  const errors = validate(path.resolve(__dirname, '..'));
  if (at > 0) errors.push(...(process.argv[at + 1] ? validateProfile(process.argv[at + 1]) : ['--profile needs a file']));
  for (const error of errors) console.log(`  ✗  ${error}`);
  console.log(`Lifecycle fit: ${errors.length} error(s) — ${errors.length ? 'FAILED' : 'PASSED'}`);
  process.exit(errors.length ? 1 : 0);
}

module.exports = { validate, validateProfile };
