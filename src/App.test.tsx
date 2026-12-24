import { PROJECTS, SERVICES, absoluteUrl, findProject, projectPath } from './seo/site';

const fs = require('fs');
const path = require('path');

test('every project photo exists in public/', () => {
  const missing = PROJECTS.flatMap((p) => [p.thumbnail, ...p.images]).filter(
    (src) => !fs.existsSync(path.join(process.cwd(), 'public', src))
  );
  expect(PROJECTS.length).toBeGreaterThan(0);
  expect(missing).toEqual([]);
});

test('project and service URLs are unique and resolve', () => {
  expect(new Set(PROJECTS.map(projectPath)).size).toBe(PROJECTS.length);
  expect(new Set(SERVICES.map((s) => s.slug)).size).toBe(SERVICES.length);
  PROJECTS.forEach((p) => expect(findProject(p.category, p.slug)).toBe(p));
});

test('old project links still find the project', () => {
  PROJECTS.forEach((p) => expect(findProject(p.category, p.legacyId)).toBe(p));
});

test('photo URLs for link previews are absolute', () => {
  expect(absoluteUrl('/photos/a.webp')).toBe('https://epic-egypt.com/photos/a.webp');
});
