import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { bump, changelogSection, latestReleased } from '../.github/scripts/release.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// Semantic version bumps.
assert.equal(bump('2.5.0', 'patch'), '2.5.1');
assert.equal(bump('2.5.3', 'minor'), '2.6.0');
assert.equal(bump('2.5.3', 'major'), '3.0.0');
assert.throws(() => bump('2.5', 'patch'));
assert.throws(() => bump('2.5.0', 'huge'));

// Changelog sections.
const sample = '# Changelog\n\n## [Unreleased]\n\n## [1.1.0] - 2026-12-01\n\n### Added\n\n- A.\n\n## [1.0.0] - 2026-11-01\n\n- B.\n';
assert.equal(latestReleased(sample), '1.1.0');
assert.equal(changelogSection(sample, '1.1.0'), '### Added\n\n- A.');
assert.equal(changelogSection(sample, '1.0.0'), '- B.');
assert.equal(changelogSection(sample, '9.9.9'), null);

// The repository agrees with itself: package.json, package-lock.json and the newest CHANGELOG release.
const changelog = read('CHANGELOG.md');
const { version } = JSON.parse(read('package.json'));
const lock = JSON.parse(read('package-lock.json'));
assert.match(changelog, /^## \[Unreleased\]$/m, 'CHANGELOG.md needs an [Unreleased] section');
assert.equal(latestReleased(changelog), version, 'package.json version must match the newest CHANGELOG.md release');
assert.equal(lock.version, version, 'package-lock.json version must match package.json');
assert.equal(lock.packages[''].version, version, 'package-lock.json root version must match package.json');
assert.ok(changelogSection(changelog, version), `CHANGELOG.md section for ${version} is empty`);

// Every skill carries its own semantic version.
for (const skill of readdirSync(new URL('../skills', import.meta.url))) {
  const skillVersion = read(`skills/${skill}/SKILL.md`).match(/^  version: '([^']+)'$/m)?.[1];
  assert.match(skillVersion ?? '', /^\d+\.\d+\.\d+$/, `${skill} has no semantic metadata version`);
}

console.log(`Verified release flow: version ${version} matches package-lock.json and CHANGELOG.md, notes extraction, and skill versions.`);
