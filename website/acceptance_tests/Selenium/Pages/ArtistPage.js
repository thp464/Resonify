import { By, until } from 'selenium-webdriver';

const WEBSITE_URL_HOME = 'http://localhost:5173/artists';

export async function ClickFirstArtist(driver) {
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

export async function ClickFilter(driver) {
    try {
        await driver.get(WEBSITE_URL_HOME);
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        let filterBtn = await driver.wait(
            until.elementIsVisible(driver.findElement(By.xpath("//button[contains(text(), 'Filter') and @class = 'btn btn-secondary d-flex align-items-center']"))),
            10000
        );

        await filterBtn.click();
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log(`Successful!`);
    } catch (error) {
        console.error(error);
    }    
}
