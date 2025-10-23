import { NavTabsTest } from '../Pages/HomePage.js';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

describe('Home Page Selenium Test - Click Concerts Tab', () => {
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

  test('Click Concerts tab in navigation', async () => {
    await NavTabsTest(driver, 'Concerts');
  }, 30000); // test timeout
});
