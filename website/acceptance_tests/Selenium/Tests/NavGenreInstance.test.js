import { ClickFirstGenre } from '../Pages/GenrePage.js';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

describe('Genre Page Selenium Test - Click First Genre', () => {
  let driver;

  beforeAll(async () => {
    const options = new chrome.Options();
    options.addArguments("--start-maximized");

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .usingServer(`http://${process.env.SELENIUM_HOST || 'localhost'}:${process.env.SELENIUM_PORT || '4444'}/wd/hub`)
      .build();
  }, 20000); // setup timeout

  afterAll(async () => {
    if (driver) await driver.quit();
  });

  test('Click first genre instance', async () => {
    await ClickFirstGenre(driver);
  }, 30000); // test timeout
});
