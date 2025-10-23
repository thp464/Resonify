import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { ClickFilter, ClickFirstArtist } from '../Pages/ArtistPage.js';
import { ClickGitLabRepo } from '../Pages/AboutPage.js';
import { NavTabsTest } from '../Pages/HomePage.js';
import { ClickFirstConcert } from '../Pages/ConcertPage.js';
import { ClickFirstGenre } from '../Pages/GenrePage.js';

describe('Selenium Test Suite', () => {
  let driver;

  // Shared driver setup
  beforeAll(async () => {
    const options = new chrome.Options();
    options.addArguments(
      "--headless=new", // Headless for CI/CD
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--window-size=1920,1080"
    );

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .usingServer(`http://${process.env.SELENIUM_HOST || 'localhost'}:${process.env.SELENIUM_PORT || '4444'}/wd/hub`)
      .build();
  }, 30000); // setup timeout

  afterAll(async () => {
    if (driver) await driver.quit();
  });

  // Artist Page Tests
  test('Click artist filter button', async () => {
    await ClickFilter(driver);
    // Optional assertion: ensure filtered element exists
    const filtered = await driver.findElement({ css: '.filtered-item' });
    expect(await filtered.isDisplayed()).toBe(true);
  }, 30000);

  test('Click first artist instance', async () => {
    await ClickFirstArtist(driver);
    const artistName = await driver.findElement({ css: '.artist-name' });
    expect((await artistName.getText()).length).toBeGreaterThan(0);
  }, 30000);

  // About Page Test
  test('Click GitLab repository button', async () => {
    await ClickGitLabRepo(driver);
    const tabs = await driver.getAllWindowHandles();
    expect(tabs.length).toBeGreaterThan(1); // New tab opened
  }, 30000);

  // Home Page Navigation Tabs (Parameterized)
  const navTabs = ['About', 'Home', 'Artists', 'Concerts', 'Genres'];
  for (const tab of navTabs) {
    test(`Click "${tab}" tab in navigation`, async () => {
      await NavTabsTest(driver, tab);
      const header = await driver.findElement({ css: 'h1.page-title' });
      expect(await header.getText()).toMatch(new RegExp(tab, 'i'));
    }, 30000);
  }

  // Concert Page Tests
  test('Click first concert instance', async () => {
    await ClickFirstConcert(driver);
    const concertTitle = await driver.findElement({ css: '.concert-title' });
    expect((await concertTitle.getText()).length).toBeGreaterThan(0);
  }, 30000);

  // Genre Page Tests
  test('Click first genre instance', async () => {
    await ClickFirstGenre(driver);
    const genreName = await driver.findElement({ css: '.genre-name' });
    expect((await genreName.getText()).length).toBeGreaterThan(0);
  }, 30000);
});
