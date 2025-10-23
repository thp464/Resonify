import { By, until } from 'selenium-webdriver';

const WEBSITE_URL_HOME = 'http://localhost:5173/';

export async function NavTabsTest(driver, tabName) {
    try {
        await driver.get(WEBSITE_URL_HOME);
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        let btn = await driver.wait(
            until.elementIsVisible(driver.findElement(By.id(tabName))),
            10000
        );

        await btn.click();
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log(`Successful!`);
    } catch (error) {
        console.error(error);
    }
}
