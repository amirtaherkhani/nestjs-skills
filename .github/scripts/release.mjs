// Release helpers. The Release workflow publishes the GitHub release for the
// version in package.json, with notes from its CHANGELOG.md section.
// CLI: node .github/scripts/release.mjs notes <version>
import { readFileSync } from 'node:fs';

const SEMVER = /^(\d+)\.(\d+)\.(\d+)$/;

export function changelogSection(text, version) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => line.startsWith(`## [${version}] - `));
  if (start < 0) return null;
  const next = lines.findIndex((line, index) => index > start && line.startsWith('## ['));
  return lines.slice(start + 1, next < 0 ? lines.length : next).join('\n').trim() || null;
}

export function latestReleased(text) {
  return text.match(/^## \[(\d+\.\d+\.\d+)\] - \d{4}-\d{2}-\d{2}$/m)?.[1] ?? null;
}

export function bump(version, level) {
  const [, major, minor, patch] = version.match(SEMVER)?.map(Number) ?? [];
  if (major === undefined) throw new Error(`Not a semantic version: ${version}`);
  if (level === 'major') return `${major + 1}.0.0`;
  if (level === 'minor') return `${major}.${minor + 1}.0`;
  if (level === 'patch') return `${major}.${minor}.${patch + 1}`;
  throw new Error(`Unknown level: ${level}`);
}

if (process.argv[2] === 'notes') {
  const notes = changelogSection(readFileSync('CHANGELOG.md', 'utf8'), process.argv[3]);
  if (!notes) {
    console.error(`CHANGELOG.md has no section for ${process.argv[3]}.`);
    process.exit(1);
  }
  console.log(notes);
}
