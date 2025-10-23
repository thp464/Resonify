import { By, until } from 'selenium-webdriver';

const WEBSITE_URL_HOME = 'http://localhost:5173/about';

export async function ClickGitLabRepo(driver) {
    try {
        await driver.get(WEBSITE_URL_HOME);

        // Wait 2 seconds for initial page render
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Wait until element is located
        let btn = await driver.wait(
            until.elementLocated(By.xpath("//a[contains(text(), 'View')]")),
            10000
        );

        await driver.executeScript("arguments[0].click();", btn);

        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log(`Clicked successfully!`);
    } catch (error) {
        console.error(error);
    }
}
