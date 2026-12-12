// Applies .github/labels.json to the repository: creates, renames ("from") and
// recolors labels. It never deletes one. Used by .github/workflows/labels.yml.
import { readFileSync } from 'node:fs';

const key = (name) => name.toLowerCase(); // GitHub label names ignore case.

export function labelPlan(existing, wanted) {
  const current = new Map(existing.map((label) => [key(label.name), label]));
  const changes = [];
  for (const label of wanted) {
    const same = current.get(key(label.name));
    const old = label.from && current.get(key(label.from));
    const target = same ?? old;
    if (!target) {
      changes.push({ op: 'create', name: label.name, color: label.color, description: label.description });
    } else if (target.name !== label.name || target.color.toLowerCase() !== label.color.toLowerCase()
      || (target.description ?? '') !== label.description) {
      changes.push({ op: 'update', name: target.name, new_name: label.name, color: label.color, description: label.description });
    }
  }
  return changes;
}

export async function run({ github, context, core, path }) {
  const wanted = JSON.parse(readFileSync(path, 'utf8'));
  const { owner, repo } = context.repo;
  const existing = await github.paginate(github.rest.issues.listLabelsForRepo, { owner, repo, per_page: 100 });
  for (const change of labelPlan(existing, wanted)) {
    const { op, ...fields } = change;
    if (op === 'create') await github.rest.issues.createLabel({ owner, repo, ...fields });
    else await github.rest.issues.updateLabel({ owner, repo, ...fields });
    core.info(`${op} ${change.name}${change.new_name && change.new_name !== change.name ? ` -> ${change.new_name}` : ''}`);
  }
}
