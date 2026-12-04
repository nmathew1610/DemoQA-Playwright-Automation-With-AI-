/**
 * Custom fixtures: every test can ask for the page object it needs by name,
 * e.g. `test('...', async ({ textBoxPage }) => { ... })`.
 * The page object is created and the page is already opened via the menu.
 */
const base = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { TextBoxPage } = require('../pages/elements/TextBoxPage');
const { CheckBoxPage } = require('../pages/elements/CheckBoxPage');
const { RadioButtonPage } = require('../pages/elements/RadioButtonPage');
const { WebTablesPage } = require('../pages/elements/WebTablesPage');
const { ButtonsPage } = require('../pages/elements/ButtonsPage');
const { LinksPage } = require('../pages/elements/LinksPage');
const { BrokenLinksPage } = require('../pages/elements/BrokenLinksPage');
const { UploadDownloadPage } = require('../pages/elements/UploadDownloadPage');
const { DynamicPropertiesPage } = require('../pages/elements/DynamicPropertiesPage');
const { PracticeFormPage } = require('../pages/forms/PracticeFormPage');
const { BrowserWindowsPage } = require('../pages/alertsFrameWindows/BrowserWindowsPage');
const { AlertsPage } = require('../pages/alertsFrameWindows/AlertsPage');
const { FramesPage, NestedFramesPage } = require('../pages/alertsFrameWindows/FramesPage');
const { ModalDialogsPage } = require('../pages/alertsFrameWindows/ModalDialogsPage');
const { AccordianPage } = require('../pages/widgets/AccordianPage');
const { AutoCompletePage } = require('../pages/widgets/AutoCompletePage');
const { DatePickerPage } = require('../pages/widgets/DatePickerPage');
const { SliderPage } = require('../pages/widgets/SliderPage');
const { ProgressBarPage } = require('../pages/widgets/ProgressBarPage');
const { TabsPage } = require('../pages/widgets/TabsPage');
const { ToolTipsPage } = require('../pages/widgets/ToolTipsPage');
const { MenuPage } = require('../pages/widgets/MenuPage');
const { SelectMenuPage } = require('../pages/widgets/SelectMenuPage');
const { SortablePage } = require('../pages/interactions/SortablePage');
const { SelectablePage } = require('../pages/interactions/SelectablePage');
const { ResizablePage } = require('../pages/interactions/ResizablePage');
const { DroppablePage } = require('../pages/interactions/DroppablePage');
const { DragabblePage } = require('../pages/interactions/DragabblePage');
const { LoginPage } = require('../pages/bookStore/LoginPage');
const { RegisterPage } = require('../pages/bookStore/RegisterPage');
const { BookStorePage, ProfilePage, BookStoreApiPage } = require('../pages/bookStore/BookStorePages');

const pageObjects = {
  homePage: HomePage,
  textBoxPage: TextBoxPage,
  checkBoxPage: CheckBoxPage,
  radioButtonPage: RadioButtonPage,
  webTablesPage: WebTablesPage,
  buttonsPage: ButtonsPage,
  linksPage: LinksPage,
  brokenLinksPage: BrokenLinksPage,
  uploadDownloadPage: UploadDownloadPage,
  dynamicPropertiesPage: DynamicPropertiesPage,
  practiceFormPage: PracticeFormPage,
  browserWindowsPage: BrowserWindowsPage,
  alertsPage: AlertsPage,
  framesPage: FramesPage,
  nestedFramesPage: NestedFramesPage,
  modalDialogsPage: ModalDialogsPage,
  accordianPage: AccordianPage,
  autoCompletePage: AutoCompletePage,
  datePickerPage: DatePickerPage,
  sliderPage: SliderPage,
  progressBarPage: ProgressBarPage,
  tabsPage: TabsPage,
  toolTipsPage: ToolTipsPage,
  menuPage: MenuPage,
  selectMenuPage: SelectMenuPage,
  sortablePage: SortablePage,
  selectablePage: SelectablePage,
  resizablePage: ResizablePage,
  droppablePage: DroppablePage,
  dragabblePage: DragabblePage,
  loginPage: LoginPage,
  registerPage: RegisterPage,
  bookStorePage: BookStorePage,
  profilePage: ProfilePage,
  bookStoreApiPage: BookStoreApiPage,
};

const fixtures = {};
for (const [name, PageClass] of Object.entries(pageObjects)) {
  fixtures[name] = async ({ page }, use) => {
    const po = new PageClass(page);
    await po.open();
    await use(po);
  };
}

const test = base.test.extend(fixtures);

module.exports = { test, expect: base.expect };
