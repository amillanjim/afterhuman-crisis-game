'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const DIFF_LIMIT = 200_000;

/**
 * Run the coding agent that the user configured. Any agent works if its
 * command reads the prompt from stdin, writes its transcript to stdout and
 * exits with 0 only when it finished. The runner knows nothing else about it.
 *
 * The command runs in a shell, so it can hold flags, pipes and these variables:
 *   AGENT_EVAL_STEP       executor or grader
 *   AGENT_EVAL_MODEL      value of --model, or empty
 *   AGENT_EVAL_RESOURCES  folder with the skill files, for hosts that must grant access
 */
function runAgent(command, { step, input, model, resources, ...options }) {
  return execFileSync(command, [], {
    ...options,
    shell: true,
    input,
    encoding: 'utf8',
    env: {
      ...process.env,
      AGENT_EVAL_STEP: step,
      AGENT_EVAL_MODEL: model || '',
      AGENT_EVAL_RESOURCES: resources || '',
    },
  });
}

/** Run the grader in an empty folder, so that no project instructions reach it. */
function runGrader(command, options) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-skills-grader-'));
  try {
    return runAgent(command, { ...options, step: 'grader', cwd });
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
}

/**
 * What the agent left behind, read from Git. Transcript formats differ between
 * agents and some show only the last message, so the grader needs evidence that
 * does not depend on the host.
 */
function workspaceEvidence(workspace, baseline) {
  const git = (...args) => execFileSync('git', args, { cwd: workspace, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  try {
    git('add', '--all', '--intent-to-add');
    const log = git('log', '--reverse', '--stat', '--format=commit %h %s', `${baseline}..HEAD`);
    const status = git('status', '--short');
    let diff = git('diff', '--no-ext-diff', '--no-textconv', baseline);
    if (diff.length > DIFF_LIMIT) diff = `${diff.slice(0, DIFF_LIMIT)}\n[diff cut at ${DIFF_LIMIT} characters]`;
    return `COMMITS SINCE THE BASELINE\n${log || '(none)'}\nUNCOMMITTED FILES\n${status || '(none)'}\nDIFF FROM THE BASELINE\n${diff || '(none)'}`;
  } catch (error) {
    return `Workspace state unavailable: ${error.message}`;
  }
}

module.exports = { runAgent, runGrader, workspaceEvidence };
