import { By, until } from 'selenium-webdriver';

const WEBSITE_URL_HOME = 'http://resonify.me/';

export async function NavTabsTest(driver, tabName) {
    try {
        await driver.get(WEBSITE_URL_HOME);
        await driver.sleep(2000); 

        const tabPaths = {
            Home: '/',
            'About Us': '/about',
            Artists: '/artists',
            Concerts: '/concerts',
            Genres: '/genres'
        };

        const selector = `a.nav-link[href='${tabPaths[tabName]}']`;

        let btn = await driver.wait(
            until.elementLocated(By.css(selector)),
            10000
        );

        await btn.click();
        await driver.sleep(1000);
        console.log(`Tab "${tabName}" clicked successfully!`);
    } catch (error) {
        console.error(error);
    }
}