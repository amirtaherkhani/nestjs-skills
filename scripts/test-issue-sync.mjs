import assert from 'node:assert/strict';
import { linkedIssues, plan, run, skillLabel } from '../.github/scripts/issue-sync.mjs';

// Closing keywords, as GitHub reads them.
assert.deepEqual(linkedIssues('Closes #12\nfixes #3, resolved #12'), [12, 3]);
assert.deepEqual(linkedIssues('Related to #12, closes#4, Closes #'), []);
assert.deepEqual(linkedIssues(null), []);

// Topic form "Owning skill" field to label.
const form = (value) => `### Topic\n\nX\n\n### Owning skill\n\n${value}\n\n### Limits and notes\n\n_No response_`;
assert.equal(skillLabel(form('nestjs-features-performance')), 'skill:features-performance');
assert.equal(skillLabel(form('New skill')), 'skill:new');
assert.equal(skillLabel(form('Not sure')), null);
assert.equal(skillLabel(form('nestjs-made-up')), null);
assert.equal(skillLabel(form('Features and Performance')), null);
assert.equal(skillLabel('no form here'), null);

const pr = (extra) => ({ pull_request: { number: 30, body: 'Closes #7', state: 'open', merged: false,
  author_association: 'OWNER', ...extra } });

// Pull request status flow.
assert.deepEqual(plan('pull_request_target', 'opened', pr()),
  [{ issue: 7, add: ['in-progress'], remove: ['ready', 'blocked'], onlyOpen: true }]);
assert.deepEqual(plan('pull_request_target', 'opened', pr({ author_association: 'NONE' })), []);
assert.deepEqual(plan('pull_request_target', 'closed', pr({ state: 'closed', merged: true })), []);
const closed = plan('pull_request_target', 'closed', pr({ state: 'closed' }));
assert.deepEqual(closed[0].add, ['blocked']);
assert.match(closed[0].comment, /#30 was closed without merging/);

// Issue events.
assert.deepEqual(plan('issues', 'closed', { issue: { number: 7 } })[0].remove, ['ready', 'in-progress', 'blocked']);
assert.deepEqual(plan('issues', 'opened', { issue: { number: 7, body: form('nestjs-code-audit') } }),
  [{ issue: 7, add: ['skill:code-audit'], remove: [] }]);

// run() only changes labels that differ, and skips closed issues for pull request events.
function fakeGithub(issue) {
  const calls = [];
  const record = (name) => async (args) => { calls.push([name, args.labels ?? args.name ?? args.body]); };
  return { calls, rest: { issues: { get: async () => ({ data: issue }), addLabels: record('add'),
    removeLabel: record('remove'), createComment: record('comment') } } };
}
const context = (payload, eventName = 'pull_request_target') =>
  ({ repo: { owner: 'o', repo: 'r' }, eventName, payload });
const core = { info() {} };

let github = fakeGithub({ number: 7, state: 'open', labels: [{ name: 'ready' }, { name: 'topic' }] });
await run({ github, core, context: context({ action: 'opened', ...pr() }) });
assert.deepEqual(github.calls, [['add', ['in-progress']], ['remove', 'ready']]);

github = fakeGithub({ number: 7, state: 'closed', labels: [{ name: 'ready' }] });
await run({ github, core, context: context({ action: 'opened', ...pr() }) });
assert.deepEqual(github.calls, []);

github = fakeGithub({ number: 7, state: 'open', labels: [{ name: 'in-progress' }] });
await run({ github, core, context: context({ action: 'closed', ...pr({ state: 'closed' }) }) });
assert.deepEqual(github.calls.map(([name]) => name), ['add', 'remove', 'comment']);

github = fakeGithub({ number: 7, state: 'open', labels: [{ name: 'blocked' }] });
await run({ github, core, context: context({ action: 'closed', ...pr({ state: 'closed' }) }) });
assert.deepEqual(github.calls, []);

console.log('Verified issue sync: closing keywords, skill labels, trusted pull request status, and label diffs.');
