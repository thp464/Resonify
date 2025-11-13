import { By, until } from 'selenium-webdriver';

export async function ClickFirstGenre(driver, baseUrl = 'http://localhost:3000') {
  const GENRES_URL = `${baseUrl}/genres`;

  try {
    await driver.get(GENRES_URL);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const btn = await driver.wait(
      until.elementIsVisible(
        driver.findElement(By.xpath("(//a[@class='btn btn-secondary w-100'])[1]"))
      ),
      10000
    );

    await btn.click();
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('First genre clicked successfully!');
  } catch (error) {
    console.error('Error clicking first genre:', error);
  }
}
