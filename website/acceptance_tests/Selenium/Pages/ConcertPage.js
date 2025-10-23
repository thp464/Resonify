import { By, until } from 'selenium-webdriver';

const WEBSITE_URL_HOME = 'http://localhost:5173/concerts';

export async function ClickFirstConcert(driver) {
    try {
        await driver.get(WEBSITE_URL_HOME);
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        let btn = await driver.wait(
            until.elementIsVisible(driver.findElement(By.xpath("(//a[@class='btn btn-primary w-100'])[1]"))),
            10000
        );

        await btn.click();
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log(`Successful!`);
    } catch (error) {
        console.error(error);
    }
}
