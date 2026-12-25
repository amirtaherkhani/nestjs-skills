import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STATUS, linkedIssues, plan, reviewReasons, run, skillLabel, sourceLabel } from '../.github/scripts/issue-sync.mjs';
import { labelPlan } from '../.github/scripts/sync-labels.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// Closing keywords, as GitHub reads them.
assert.deepEqual(linkedIssues('Closes #12\nfixes #3, resolved #12'), [12, 3]);
assert.deepEqual(linkedIssues('Related to #12, closes#4, Closes #'), []);
assert.deepEqual(linkedIssues(null), []);

// Topic form "Owning skill" field to label.
const form = (value) => `### Topic\n\nX\n\n### Owning skill\n\n${value}\n\n### Limits and notes\n\n_No response_`;
assert.equal(skillLabel(form('nestjs-features-performance')), 'skill:features-performance');
assert.equal(skillLabel(form('nestjs-upgrade-roadmap')), 'skill:upgrade-roadmap');
assert.equal(skillLabel(form('New skill')), 'skill:new');
assert.equal(skillLabel(form('Not sure')), null);
assert.equal(skillLabel(form('nestjs-made-up')), null);
assert.equal(skillLabel(form('Features and Performance')), null);
assert.equal(skillLabel('no form here'), null);
const source = (value) => `### Where it came from\n\n${value}\n`;
assert.equal(sourceLabel(source('Security advisory')), 'source:advisory');
assert.equal(sourceLabel(source('Somewhere else')), null);
assert.deepEqual(plan('issues', 'opened', { issue: { number: 8, body: `${form('New skill')}\n\n${source('Maintainer')}` } }),
  [{ issue: 8, add: ['skill:new', 'source:maintainer'], remove: [] }]);

const pr = (extra) => ({ pull_request: { number: 30, body: 'Closes #7', state: 'open', merged: false,
  author_association: 'OWNER', ...extra } });

// Pull request status flow.
assert.deepEqual(plan('pull_request', 'opened', pr()),
  [{ issue: 7, add: ['status:in-progress'], remove: ['status:ready', 'status:blocked'], onlyOpen: true }]);
assert.deepEqual(plan('pull_request', 'opened', pr({ author_association: 'NONE' })), []);
assert.deepEqual(plan('pull_request', 'closed', pr({ state: 'closed', merged: true })), []);
const closed = plan('pull_request', 'closed', pr({ state: 'closed' }));
assert.deepEqual(closed[0].add, ['status:blocked']);
assert.match(closed[0].comment, /#30 was closed without merging/);

// Issue events.
assert.deepEqual(plan('issues', 'closed', { issue: { number: 7 } })[0].remove, ['status:ready', 'status:in-progress', 'status:blocked']);
assert.deepEqual(plan('issues', 'opened', { issue: { number: 7, body: form('nestjs-code-audit') } }),
  [{ issue: 7, add: ['skill:code-audit'], remove: [] }]);

// run() only changes labels that differ, and skips closed issues for pull request events.
function fakeGithub(issue, files = [], prLabels = []) {
  const calls = [];
  const record = (name) => async (args) => { calls.push([name, args.labels ?? args.name ?? args.body]); };
  return { calls, paginate: async () => files, rest: { pulls: { listFiles: {} }, issues: { get: async () => ({ data: issue }), listLabelsOnIssue: async () => ({ data: prLabels }),
    addLabels: record('add'), removeLabel: record('remove'), createComment: record('comment') } } };
}
const context = (payload, eventName = 'pull_request') =>
  ({ repo: { owner: 'o', repo: 'r' }, eventName, payload });
const core = { info() {} };

let github = fakeGithub({ number: 7, state: 'open', labels: [{ name: 'status:ready' }, { name: 'kind:topic' }] });
await run({ github, core, context: context({ action: 'opened', ...pr() }) });
assert.deepEqual(github.calls, [['add', ['status:in-progress']], ['remove', 'status:ready']]);

github = fakeGithub({ number: 7, state: 'closed', labels: [{ name: 'status:ready' }] });
await run({ github, core, context: context({ action: 'opened', ...pr() }) });
assert.deepEqual(github.calls, []);

github = fakeGithub({ number: 7, state: 'open', labels: [{ name: 'status:in-progress' }] });
await run({ github, core, context: context({ action: 'closed', ...pr({ state: 'closed' }) }) });
assert.deepEqual(github.calls.map(([name]) => name), ['add', 'remove', 'comment']);

github = fakeGithub({ number: 7, state: 'open', labels: [{ name: 'status:blocked' }] });
await run({ github, core, context: context({ action: 'closed', ...pr({ state: 'closed' }) }) });
assert.deepEqual(github.calls, []);

// Review detection for automatic merge.
const file = (filename, status = 'modified', previous) => ({ filename, status, previous_filename: previous });
assert.deepEqual(reviewReasons([file('skills/nestjs-code-audit/references/x.md'), file('CHANGELOG.md')]), []);
assert.deepEqual(reviewReasons([file('README.md')], ['version:major']), ['major version']);
assert.deepEqual(reviewReasons([file('skills/nestjs-new/SKILL.md', 'added')]), ['new skill']);
assert.deepEqual(reviewReasons([file('skills/nestjs-code-audit/SKILL.md')]), []);
assert.match(reviewReasons([file('.claude/rules/merge-policy.md')])[0], /^safety rules/);
assert.match(reviewReasons([file('docs/x.md', 'renamed', '.github/workflows/old.yml')])[0], /^safety rules/);
for (const path of ['AGENTS.md', 'LICENSE', '.github/labels.json', '.github/scripts/release.mjs', '.claude/skills/update-docs/SKILL.md']) {
  assert.equal(reviewReasons([file(path)]).length, 1, path);
}
assert.deepEqual(reviewReasons([file('.github/ISSUE_TEMPLATE/topic.yml'), file('docs/guide/getting-started.md')]), []);

// Label file: unique names, valid colors, and every label the code and forms use is defined.
const labels = JSON.parse(read('.github/labels.json'));
const names = new Set(labels.map((label) => label.name.toLowerCase()));
assert.equal(names.size, labels.length, 'duplicate label name');
for (const label of labels) {
  assert.match(label.color, /^[0-9A-Fa-f]{6}$/, label.name);
  assert.ok(label.description && label.description.length <= 100, label.name);
  assert.ok(!label.from || !names.has(label.from.toLowerCase()), `${label.name}: "from" is also a current name`);
}
const used = new Set([...STATUS, 'skill:new', 'pr:no-issue']);
for (const text of [read('.github/scripts/issue-sync.mjs'), read('.github/workflows/issue-link.yml'),
  read('.github/ISSUE_TEMPLATE/topic.yml'), read('.github/ISSUE_TEMPLATE/task.yml'),
  read('.claude/commands/task.md'), read('.claude/commands/scout.md'), read('.claude/rules/issue-workflow.md'),
  read('.claude/rules/task-style.md'), read('AGENTS.md'),
  read('.claude/rules/versioning.md'), read('.claude/rules/merge-policy.md'), read('.claude/skills/update-docs/SKILL.md')]) {
  for (const [name] of text.matchAll(/\b(?:kind|status|priority|area|source|resolution|pr|version):[a-z-]+/g)) used.add(name);
}
for (const name of used) assert.ok(names.has(name), `label used but not defined: ${name}`);
for (const skill of readFileSync(new URL('../.github/scripts/issue-sync.mjs', import.meta.url), 'utf8')
  .match(/new Set\(\[\s*([^\]]+)\]\)/)[1].match(/'[^']+'/g)) {
  assert.ok(names.has(`skill:${skill.slice(1, -1)}`), `skill label missing: ${skill}`);
}

// Label plan: create, rename from an old name, recolor, and leave matching labels alone.
assert.deepEqual(labelPlan(
  [{ name: 'ready', color: '0e8a16', description: 'old' }, { name: 'Kind:Chore', color: '1D76DB', description: 'x' },
    { name: 'area:ci', color: '5319e7', description: 'same' }],
  [{ name: 'status:ready', from: 'ready', color: '0E8A16', description: 'new' },
    { name: 'kind:chore', color: '1D76DB', description: 'x' }, { name: 'area:ci', color: '5319E7', description: 'same' },
    { name: 'priority:high', color: 'D93F0B', description: 'p' }]),
  [{ op: 'update', name: 'ready', new_name: 'status:ready', color: '0E8A16', description: 'new' },
    { op: 'update', name: 'Kind:Chore', new_name: 'kind:chore', color: '1D76DB', description: 'x' },
    { op: 'create', name: 'priority:high', color: 'D93F0B', description: 'p' }]);

// A pull request that touches safety rules gets pr:needs-review and one comment, once.
github = fakeGithub(null, [file('.claude/rules/merge-policy.md')]);
await run({ github, core, context: context({ action: 'synchronize', ...pr({ body: '' }) }) });
assert.deepEqual(github.calls.map(([name]) => name), ['add', 'comment']);
assert.deepEqual(github.calls[0][1], ['pr:needs-review']);
// The event payload is stale; the label already on GitHub wins, so a second run stays quiet.
github = fakeGithub(null, [file('.claude/rules/merge-policy.md')], [{ name: 'pr:needs-review' }]);
await run({ github, core, context: context({ action: 'labeled', ...pr({ body: '', labels: [] }) }) });
assert.deepEqual(github.calls, []);
github = fakeGithub(null, [file('skills/nestjs-code-audit/SKILL.md')]);
await run({ github, core, context: context({ action: 'synchronize', ...pr({ body: '' }) }) });
assert.deepEqual(github.calls, []);

console.log('Verified issue automation: closing keywords, form labels, trusted pull request status, label diffs, and the label file.');
