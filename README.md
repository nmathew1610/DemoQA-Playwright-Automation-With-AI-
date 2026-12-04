# DemoQA – Playwright (JavaScript) automation

End-to-end and API tests for **https://demo-qa-app.azurewebsites.net/**, written with
[Playwright Test](https://playwright.dev) in plain JavaScript using the **Page Object Model**.

## Quick start

```bash
npm ci                        # installs the exact versions in package-lock.json
npx playwright install        # downloads the browsers (first time only)

npm test                      # all tests, Chromium
npm run test:all              # Chromium + Firefox + WebKit
npm run test:headed           # watch the browser
npm run test:ui               # Playwright UI mode (great for learning/debugging)
npm run test:smoke            # only tests tagged @smoke
npm run test:api              # only API tests
npm run test:known-bugs       # only tests that document known site bugs
npm run report                # open the last HTML report
```

Run one file or one test:

```bash
npx playwright test tests/forms/practiceForm.spec.js
npx playwright test -g "add a new record"
```

## Project structure

```
├── playwright.config.js        # base URL, browsers, timeouts, reporters, traces/videos
├── fixtures/pages.js           # custom fixtures: each page object, already opened
├── pages/                      # Page Object Model - one class per page
│   ├── BasePage.js             # shared navigation (home → card → left menu)
│   ├── HomePage.js
│   ├── elements/               # Text Box, Check Box, Radio, Web Tables, Buttons, Links, ...
│   ├── forms/                  # Practice Form
│   ├── alertsFrameWindows/     # Browser Windows, Alerts, Frames, Nested Frames, Modals
│   ├── widgets/                # Accordian, Auto Complete, Date Picker, Slider, Progress Bar, ...
│   ├── interactions/           # Sortable, Selectable, Resizable, Droppable, Dragabble
│   └── bookStore/              # Login, Register, Book Store, Profile, Book Store API
├── tests/                      # specs, mirroring the site sections
│   ├── home/ elements/ forms/ alertsFrameWindows/ widgets/ interactions/ bookStore/
│   └── api/                    # API tests with the `request` fixture (no browser)
├── test-data/                  # test data + files used for uploads
├── utils/                      # mouse drag helper, data factory, backend probes
└── .github/workflows/          # CI: runs every browser on push / PR
```

## How a test looks

```js
const { test, expect } = require('../../fixtures/pages');

test('submitting all fields shows them in the output', async ({ textBoxPage }) => {
  await textBoxPage.fillForm({ fullName: 'Nivi', email: 'nivi@example.com' });
  await textBoxPage.submit();
  await expect(textBoxPage.outputName).toHaveText('Name:Nivi');
});
```

Asking for the `textBoxPage` fixture gives you a `TextBoxPage` object with the page already open.
All fixtures are listed in `fixtures/pages.js`.

## Coverage

| Section | Pages covered |
|---|---|
| Home | title, cards, card navigation, logo |
| Elements | Text Box, Check Box, Radio Button, Web Tables (add / edit / delete / search / sort / validation), Buttons, Links, Broken Links - Images, Upload and Download, Dynamic Properties |
| Forms | Practice Form (full and minimal submit, validation, date picker, subjects, state/city) |
| Alerts, Frame & Windows | Browser Windows, Alerts (alert, timed alert, confirm, prompt), Frames, Nested Frames, Modal Dialogs |
| Widgets | Accordian, Auto Complete, Date Picker, Slider, Progress Bar, Tabs, Tool Tips, Menu, Select Menu |
| Interactions | Sortable, Selectable, Resizable, Droppable, Dragabble |
| Book Store | Login, Register, Profile, Book Store, Book Store API |
| API | static resources, 404 handling, response time, Book Store REST API |

## Things specific to this site

* **No deep links.** The server returns 404 for every URL except `/`, so pages are opened the
  way a user would: home page → section card → left menu (`BasePage.open()`).
* **Known bugs (`@known-bug`).** This deployment has no backend, so some features cannot work:
  * Links page: all 7 API links return 404 (6 known bugs; for "Not Found" 404 is correct)
  * Nested Frames: `/sampleiframe` returns 404
  * Book Store: `/BookStore/v1/*` and `/Account/v1/*` return 404, so books never load and login hangs
  * Book Store API: `/swagger` is an empty page with no Swagger UI

  These tests describe the *correct* behaviour. Each one first probes the missing endpoint
  (`utils/backend.js`) and is marked `test.fail()` only while it really returns 404. So they show
  as expected failures today, and once the backend is deployed they run as normal tests and must pass.
* Ids that change on each load (the "Click Me" button, the dynamic link) are found by
  role/text instead.
* jQuery UI drag & drop needs real mouse moves in small steps - see `utils/mouse.js`.
