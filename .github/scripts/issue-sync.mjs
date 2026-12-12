// Keeps issue status and skill labels in step with issues and pull requests.
// Used by .github/workflows/issue-sync.yml; tested by scripts/test-issue-sync.mjs.

export const STATUS = ['ready', 'in-progress', 'blocked'];
const SKILLS = new Set([
  'architecture-principles', 'code-audit', 'feature-audit', 'features-performance',
  'git-commit-pr-message', 'oop-design-patterns', 'professional-software-engineering',
]);
// Anyone can open a pull request on a public repository; only these may move an issue's status.
const TRUSTED = new Set(['OWNER', 'MEMBER', 'COLLABORATOR']);

export function linkedIssues(body = '') {
  const numbers = [...(body ?? '').matchAll(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?) +#(\d+)\b/gi)]
    .map((match) => Number(match[1]));
  return [...new Set(numbers)];
}

// The topic issue form writes "### Owning skill" followed by the chosen option.
export function skillLabel(body = '') {
  const value = (body ?? '').match(/^### Owning skill[ \t]*\r?\n\s*([^\r\n]+)/m)?.[1]?.trim();
  if (value === 'New skill') return 'skill:new';
  const name = value?.replace(/^nestjs-/, '');
  return name && value.startsWith('nestjs-') && SKILLS.has(name) ? `skill:${name}` : null;
}

// Returns the wanted changes: [{ issue, add, remove, comment, onlyOpen }].
export function plan(eventName, action, payload) {
  if (eventName === 'issues') {
    const { number, body } = payload.issue;
    if (action === 'opened' || action === 'edited') {
      const skill = skillLabel(body);
      return skill ? [{ issue: number, add: [skill], remove: [] }] : [];
    }
    if (action === 'closed') return [{ issue: number, add: [], remove: STATUS }];
    if (action === 'reopened') return [{ issue: number, add: [], remove: ['in-progress'] }];
    return [];
  }

  if (eventName === 'pull_request_target') {
    const pr = payload.pull_request;
    if (!TRUSTED.has(pr.author_association)) return [];
    const issues = linkedIssues(pr.body);
    if (['opened', 'reopened', 'edited'].includes(action) && pr.state === 'open') {
      return issues.map((issue) => ({ issue, add: ['in-progress'], remove: ['ready', 'blocked'], onlyOpen: true }));
    }
    if (action === 'closed' && !pr.merged) {
      return issues.map((issue) => ({
        issue, add: ['blocked'], remove: ['in-progress'], onlyOpen: true,
        comment: `Pull request #${pr.number} was closed without merging. Add \`ready\` to start this issue again.`,
      }));
    }
  }
  return [];
}

export async function run({ github, context, core }) {
  const { owner, repo } = context.repo;
  for (const change of plan(context.eventName, context.payload.action, context.payload)) {
    const { data: issue } = await github.rest.issues.get({ owner, repo, issue_number: change.issue })
      .catch(() => ({ data: null }));
    if (!issue || issue.pull_request || (change.onlyOpen && issue.state !== 'open')) continue;

    const current = new Set(issue.labels.map((label) => label.name));
    const add = change.add.filter((name) => !current.has(name));
    const remove = change.remove.filter((name) => current.has(name));
    if (add.length) await github.rest.issues.addLabels({ owner, repo, issue_number: issue.number, labels: add });
    for (const name of remove) {
      await github.rest.issues.removeLabel({ owner, repo, issue_number: issue.number, name });
    }
    // Comment only when the status really changed, so repeated events stay quiet.
    if (change.comment && (add.length || remove.length)) {
      await github.rest.issues.createComment({ owner, repo, issue_number: issue.number, body: change.comment });
    }
    core.info(`#${issue.number}: +[${add}] -[${remove}]`);
  }
}
