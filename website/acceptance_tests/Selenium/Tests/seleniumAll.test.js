import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { ClickFilter, ClickFirstArtist } from '../Pages/ArtistPage.js';
import { ClickGitLabRepo } from '../Pages/AboutPage.js';
import { NavTabsTest } from '../Pages/HomePage.js';
import { ClickFirstConcert } from '../Pages/ConcertPage.js';
import { ClickFirstGenre } from '../Pages/GenrePage.js';

jest.setTimeout(60000); // Increase Jest timeout for slower CI/CD runs

describe('Selenium Test Suite', () => {
  let driver;
  const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
  const SELENIUM_HOST = process.env.SELENIUM_HOST || 'localhost';
  const SELENIUM_PORT = process.env.SELENIUM_PORT || '4444';

  // Shared driver setup
  beforeAll(async () => {
    const options = new chrome.Options();
    options.addArguments(
      '--headless=new', // Headless for CI/CD
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--window-size=1920,1080'
    );

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .usingServer(`http://${SELENIUM_HOST}:${SELENIUM_PORT}/wd/hub`)
      .build();
  });

  afterAll(async () => {
    if (driver) await driver.quit();
  });

  // Artist Page Tests
  test('Click artist filter button', async () => {
    await ClickFilter(driver, BASE_URL);
    console.log('Filter button clicked successfully!');
  });

  test('Click first artist instance', async () => {
    await ClickFirstArtist(driver, BASE_URL);
    console.log('First artist clicked successfully!');
  });

  // About Page Test
  test('Click GitLab repository button', async () => {
    await ClickGitLabRepo(driver, BASE_URL);
    console.log('GitLab repository button clicked successfully!');
  });

  // Home Page Navigation Tabs (Parameterized)
  const navTabs = ['Home', 'About Us', 'Artists', 'Concerts', 'Genres'];
  for (const tab of navTabs) {
    test(`Click "${tab}" tab in navigation`, async () => {
      await NavTabsTest(driver, tab, BASE_URL);
    });
  }

  // Concert Page Tests
  test('Click first concert instance', async () => {
    await ClickFirstConcert(driver, BASE_URL);
    console.log('First concert clicked successfully!');
  });

  // Genre Page Tests
  test('Click first genre instance', async () => {
    await ClickFirstGenre(driver, BASE_URL);
    console.log('First genre instance clicked successfully!');
  });
});
