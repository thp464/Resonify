import { By, until } from 'selenium-webdriver';

export async function ClickFirstConcert(driver, baseUrl = 'http://localhost:3000') {
  const CONCERTS_URL = `${baseUrl}/concerts`;

  try {
    await driver.get(CONCERTS_URL);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const btn = await driver.wait(
      until.elementIsVisible(
        driver.findElement(By.xpath("(//a[@class='btn btn-primary w-100'])[1]"))
      ),
      10000
    );

    await btn.click();
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('First concert clicked successfully!');
  } catch (error) {
    console.error('Error clicking first concert:', error);
  }
}
