import { By, until } from 'selenium-webdriver';

export async function ClickGitLabRepo(driver, baseUrl = 'http://localhost:3000') {
  const ABOUT_PAGE_URL = `${baseUrl}/about`;

  try {
    await driver.get(ABOUT_PAGE_URL);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const btn = await driver.wait(
      until.elementLocated(By.xpath("//a[contains(text(), 'View')]")),
      10000
    );

    await driver.executeScript("arguments[0].click();", btn);

    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('GitLab repository button clicked successfully!');
  } catch (error) {
    console.error('Error clicking GitLab repo button:', error);
  }
}
