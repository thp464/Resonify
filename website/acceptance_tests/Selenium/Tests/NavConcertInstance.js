import { ClickFirstConcert } from '../Pages/ConcertPage.js';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

async function ClickConcertInstance() {
    let options = new chrome.Options();
    options.addArguments("--start-maximized");
    let driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    
    await ClickFirstConcert(driver);
    driver.quit();
}

ClickConcertInstance()