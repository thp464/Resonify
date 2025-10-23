import { NavTabsTest } from '../Pages/HomePage.js';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

async function ClickHomeTab() {
    let options = new chrome.Options();
    options.addArguments("--start-maximized");
    let driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    
    await NavTabsTest(driver, 'About');
    await NavTabsTest(driver, 'Home');
    driver.quit();
}


ClickHomeTab()