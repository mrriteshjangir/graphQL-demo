const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function loadResolvers() {
  let sequence = 0;
  const source = readFileSync(join(__dirname, '..', 'resolvers.js'), 'utf8')
    .replace(/import\s*\{\s*nanoid\s*\}\s*from\s*['"]nanoid['"];?/, '')
    .replace('export default resolvers;', 'module.exports = resolvers;');
  const context = { nanoid: () => `course-${++sequence}`, module: { exports: {} } };
  vm.runInNewContext(source, context, { filename: 'resolvers.js' });
  return context.module.exports;
}

test('unknown and inherited object keys never resolve to a course', () => {
  const resolvers = loadResolvers();
  for (const id of ['missing', '__proto__', 'constructor', 'toString']) {
    assert.equal(resolvers.getCourse({ id }), null);
  }
});

test('created courses remain retrievable with their complete input', () => {
  const resolvers = loadResolvers();
  const input = {
    courseName: 'GraphQL basics', category: 'Backend', price: 100,
    language: 'English', email: 'teacher@example.test', stack: 'WEB',
    teachingAssists: [{ firstName: 'A', lastName: 'B', experience: 2 }]
  };
  const created = resolvers.createCourse({ input });
  const fetched = resolvers.getCourse({ id: created.id });
  assert.equal(fetched.id, created.id);
  for (const key of Object.keys(input)) assert.deepEqual(fetched[key], input[key]);
  assert.equal(resolvers.getCourse({ id: 'another-course' }), null);
});
