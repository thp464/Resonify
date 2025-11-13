import { By, until } from 'selenium-webdriver';

export async function NavTabsTest(driver, tabName, baseUrl = 'http://localhost:3000') {
  const tabPaths = {
    Home: '/',
    'About Us': '/about',
    Artists: '/artists',
    Concerts: '/concerts',
    Genres: '/genres'
  };

  try {
    await driver.get(baseUrl);
    await driver.sleep(2000);

    const selector = `a.nav-link[href='${tabPaths[tabName]}']`;

    const btn = await driver.wait(
      until.elementLocated(By.css(selector)),
      10000
    );

    await btn.click();
    await driver.sleep(1000);
    console.log(`Tab "${tabName}" clicked successfully!`);
  } catch (error) {
    console.error(`Error clicking tab "${tabName}":`, error);
  }
}
