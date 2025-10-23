import { ClickGitLabRepo } from '../Pages/AboutPage.js';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

describe('About Page Selenium Test - Click GitLab Repo', () => {
  let driver;

  beforeAll(async () => {
    const options = new chrome.Options();
    options.addArguments("--start-maximized");

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .usingServer(`http://${process.env.SELENIUM_HOST || 'localhost'}:${process.env.SELENIUM_PORT || '4444'}/wd/hub`)
      .build();
  }, 20000); 

  afterAll(async () => {
    if (driver) await driver.quit();
  });

  test('Click GitLab repository button', async () => {
    await ClickGitLabRepo(driver);
  }, 30000); 
});