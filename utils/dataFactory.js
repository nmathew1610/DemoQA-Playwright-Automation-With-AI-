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

/** Today's date as the browser sees it (its clock and time zone), as {day, month (1-12), year}. */
async function todayInBrowser(page) {
  return page.evaluate(() => {
    const d = new Date();
    return { day: d.getDate(), month: d.getMonth() + 1, year: d.getFullYear() };
  });
}

module.exports = { unique, webTableRecord, todayInBrowser };
