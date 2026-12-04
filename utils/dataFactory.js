/** Small helpers for unique, readable test data (no external dependency). */
const unique = () => `${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;

function webTableRecord(overrides = {}) {
  const id = unique();
  return {
    firstName: `Test${id}`.slice(0, 20),
    lastName: 'Automation',
    email: `qa.${id}@example.com`,
    age: '30',
    salary: '45000',
    department: 'QA',
    ...overrides,
  };
}

module.exports = { unique, webTableRecord };
