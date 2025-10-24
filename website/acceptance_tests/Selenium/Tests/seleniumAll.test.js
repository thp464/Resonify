import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { ClickFilter, ClickFirstArtist } from '../Pages/ArtistPage.js';
import { ClickGitLabRepo } from '../Pages/AboutPage.js';
import { NavTabsTest } from '../Pages/HomePage.js';
import { ClickFirstConcert } from '../Pages/ConcertPage.js';
import { ClickFirstGenre } from '../Pages/GenrePage.js';

describe('Selenium Test Suite', () => {
    let driver;

    // Shared driver setup
    beforeAll(async () => {
        const options = new chrome.Options();
        options.addArguments(
        "--headless=new", // Headless for CI/CD
        "--disable-gpu",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--window-size=1920,1080"
        );

        driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .usingServer(`http://${process.env.SELENIUM_HOST || 'localhost'}:${process.env.SELENIUM_PORT || '4444'}/wd/hub`)
        .build();
    }, 30000); // setup timeout

    afterAll(async () => {
        if (driver) await driver.quit();
    });

    // Artist Page Tests
    test('Click artist filter button', async () => {
        await ClickFilter(driver);
        console.log('Filter button clicked successfully!');
    }, 30000);

    test('Click first artist instance', async () => {
        await ClickFirstArtist(driver);
        console.log('First artist clicked successfully!');
    }, 30000);

    // About Page Test
    test('Click GitLab repository button', async () => {
        await ClickGitLabRepo(driver);
        console.log('GitLab repository button clicked successfully!')
    }, 30000);

    // Home Page Navigation Tabs (Parameterized)
    const navTabs = ['Home', 'About Us', 'Artists', 'Concerts', 'Genres'];
    for (const tab of navTabs) {
        test(`Click "${tab}" tab in navigation`, async () => {
            await NavTabsTest(driver, tab);
        }, 30000);
    }

    // Concert Page Tests
    test('Click first concert instance', async () => {
        await ClickFirstConcert(driver);
        console.log('First concert clicked successfully!');
    }, 30000);

    // Genre Page Tests
    test('Click first genre instance', async () => {
        await ClickFirstGenre(driver);
        console.log("First genre instance clicked successfully!")
    }, 30000);
});
