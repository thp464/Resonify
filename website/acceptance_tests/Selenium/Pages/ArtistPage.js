import { By, until } from 'selenium-webdriver';

export async function ClickFirstArtist(driver, baseUrl = 'http://localhost:3000') {
  const ARTISTS_URL = `${baseUrl}/artists`;

  try {
    await driver.get(ARTISTS_URL);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const btn = await driver.wait(
      until.elementIsVisible(
        driver.findElement(By.xpath("(//a[@class='btn btn-primary w-100'])[1]"))
      ),
      10000
    );

    await btn.click();
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('First artist clicked successfully!');
  } catch (error) {
    console.error('Error clicking first artist:', error);
  }
}

export async function ClickFilter(driver, baseUrl = 'http://localhost:3000') {
  const ARTISTS_URL = `${baseUrl}/artists`;

  try {
    await driver.get(ARTISTS_URL);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const filterBtn = await driver.wait(
      until.elementIsVisible(
        driver.findElement(
          By.xpath("//button[contains(text(), 'Filter') and @class = 'btn btn-secondary d-flex align-items-center']")
        )
      ),
      10000
    );

    await filterBtn.click();
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Filter button clicked successfully!');
  } catch (error) {
    console.error('Error clicking filter button:', error);
  }
}
