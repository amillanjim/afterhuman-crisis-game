#!/usr/bin/env node
/**
 * validate-lifecycle.js
 *
 * Checks that every skill, command and agent fits the lifecycle in
 * lifecycle.json: one declared role per skill, routes that match the stage,
 * independent verification and review, reviewers without editing tools, and no
 * known project paths in skills, commands or agents.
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

const EDIT_TOOLS = ['Edit', 'Write', 'NotebookEdit'];
const ARTIFACTS = ['idea', 'spec', 'plan', 'task', 'decision', 'constraints'];
const AUTHORITIES = ['spec', 'plan', 'merge', 'release'];
const CAPABILITY_RE = /^[a-z][a-z0-9-]*$/;
// Locations that belong to a project. Skills read them from its profile.
const FIXED_PATH_RE =
  /(?:docs\/(?:ideas|intent|decisions|specs|adr|plans|runbooks)\/(?!\*)|factory\/tasks\/|CONSTRAINTS\.md\W{1,3}(?:at|in) the (?:repo(?:sitory)?|project) root|tasks\/(?:plan|todo)\.md|\bSPEC(?:-[^\s`]+)?\.md)/g;
const COMMAND_SURFACES = [
  ['.claude/commands', '.md'],
  ['.gemini/commands', '.toml'],
  ['commands', '.toml'],
];
// A brief points to records. Any other field could carry a hint.
const BRIEF_FIELDS = ['Repository', 'Task', 'Spec', 'Approved plan entry', 'Rules', 'Checks', 'Verify report', 'Base', 'Candidate'];
const NO_HINTS = ['Do not open the code', 'Send only this brief', 'Do not add what to look for'];
const TOML_NAMES = { plan: 'planning' };

const read = (file) => fs.readFileSync(file, 'utf8');
const stems = (dir, ext) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith(ext)).map((f) => f.slice(0, -ext.length)).sort()
    : [];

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

  // Commands
  for (const { name, command } of lifecycle.stages) {
    if (!(lifecycle.commands[command] || []).includes(name)) {
      errors.push(`lifecycle.json: stage '${name}' has no command that covers it`);
    }
  }
  for (const [name, stages] of Object.entries(lifecycle.commands)) knownStages(`command '${name}'`, stages);
  for (const [dir, ext] of COMMAND_SURFACES) {
    const nameOf = (command) => (ext === '.toml' && TOML_NAMES[command]) || command;
    compareNames(errors, `${dir} command`, Object.keys(lifecycle.commands).map(nameOf), stems(path.join(root, dir), ext));
    for (const [command, stages] of Object.entries(lifecycle.commands)) {
      const file = `${dir}/${nameOf(command)}${ext}`;
      if (!fs.existsSync(path.join(root, file))) continue;
      const text = read(path.join(root, file));
      fixedPaths(errors, file, text);
      if (!text.includes(`**${stages[0]}**`)) errors.push(`${file}: does not state its stage (${stages[0]})`);
      if (!text.includes('factory.json')) errors.push(`${file}: does not read the project profile`);
      const agent = lifecycle.independentCommands[command];
      if (agent && !(text.includes(`\`${agent}\` agent in a fresh context`))) {
        errors.push(`${file}: must start the '${agent}' agent in a fresh context`);
      }
      if (agent && !NO_HINTS.every((phrase) => text.includes(phrase))) {
        errors.push(`${file}: must keep the brief free of hints`);
      }
      const brief = agent && (text.match(/```text\n([\s\S]*?)```/) || ['', ''])[1];
      for (const [, field] of (brief || '').matchAll(/^ *([A-Z][^:\n]*):/gm)) {
        if (!BRIEF_FIELDS.includes(field)) errors.push(`${file}: the brief has an unexpected field '${field}'`);
      }
      if (command === 'build' && !text.includes('any hint about what to check')) {
        errors.push(`${file}: must keep the brief free of hints`);
      }
    }
  }

  // Agents
  const agents = stems(path.join(root, 'agents'), '.md');
  for (const agent of Object.values(lifecycle.independentCommands)) {
    if (!lifecycle.agentSkills?.[agent]) errors.push(`lifecycle.json: agent '${agent}' has no skill to preload`);
  }
  for (const [agent, skill] of Object.entries(lifecycle.agentSkills || {})) {
    const file = path.join(root, 'agents', `${agent}.md`);
    if (!skills.includes(skill)) errors.push(`lifecycle.json: agent skill '${skill}' does not exist`);
    if (!fs.existsSync(file) || !read(file).split('\n---\n')[0].split('\n').includes(`skills: ${skill}`)) {
      errors.push(`agents/${agent}.md: must preload '${skill}'`);
    }
  }
  for (const agent of agents) fixedPaths(errors, `agents/${agent}.md`, read(path.join(root, 'agents', `${agent}.md`)));
  for (const agent of new Set([...lifecycle.reportOnlyAgents, ...Object.values(lifecycle.independentCommands)])) {
    if (!agents.includes(agent)) {
      errors.push(`lifecycle.json: agent '${agent}' does not exist`);
      continue;
    }
    if (!lifecycle.reportOnlyAgents.includes(agent)) errors.push(`lifecycle.json: '${agent}' must be report-only`);
    const text = read(path.join(root, 'agents', `${agent}.md`));
    const denied = (text.split('\n---\n')[0].match(/^disallowedTools: (.*)$/m) || ['', ''])[1].split(',').map((t) => t.trim());
    for (const tool of EDIT_TOOLS) {
      if (!denied.includes(tool)) errors.push(`agents/${agent}.md: must disallow ${tool}`);
    }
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
