const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

jest.setTimeout(60000); 
let driver;

const baseUrl = "http://localhost:3000";

beforeAll(async () => {
  const options = new chrome.Options();
  options.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage");
  driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();
});

afterAll(async () => {
  if (driver) await driver.quit();
});

async function waitForNav() {
  await driver.wait(until.elementLocated(By.css("nav.navbar")), 10000);
}
