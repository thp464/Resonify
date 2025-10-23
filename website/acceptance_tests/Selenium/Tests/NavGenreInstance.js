import { ClickFirstGenre } from '../Pages/GenrePage.js';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

async function ClickGenreInstance() {
    let options = new chrome.Options();
    options.addArguments("--start-maximized");
    let driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    
    await ClickFirstGenre(driver);
    driver.quit();
}

ClickGenreInstance()