const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

jest.setTimeout(60000);

let driver;

const baseUrl = process.env.BASE_URL || "https://resonify.me";

beforeAll(async () => {
  const options = new chrome.Options();
  options.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage");
  options.addArguments("--disable-gpu");
  options.addArguments("--window-size=1920,1080");

  const builder = new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options);

  if (process.env.SELENIUM_HOST) {
    builder.usingServer(
      `http://${process.env.SELENIUM_HOST}:${process.env.SELENIUM_PORT}/wd/hub`
    );
  }

  driver = await builder.build();
});

afterAll(async () => {
  if (driver) await driver.quit();
});

async function waitForNav() {
  await driver.wait(until.elementLocated(By.css("nav.navbar")), 10000);
}

module.exports = { driver: () => driver, waitForNav, baseUrl };