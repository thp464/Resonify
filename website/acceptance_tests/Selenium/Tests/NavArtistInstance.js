import { ClickFirstArtist } from '../Pages/ArtistPage.js';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

async function ClickArtistInstance() {
    let options = new chrome.Options();
    options.addArguments("--start-maximized");
    let driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    
    await ClickFirstArtist(driver);
    driver.quit();
}

ClickArtistInstance()