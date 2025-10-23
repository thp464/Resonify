const { Builder, By, until } = require('selenium-webdriver');

async function testAboutPage() {
  const driver = await new Builder().forBrowser('chrome').build();
  try {
    await driver.get('http://localhost:5173');

    const aboutLink = await driver.findElement(By.linkText('About Us'));
    await aboutLink.click();

    await driver.wait(until.urlContains('/about'), 5000);

    const aboutHeader = await driver.findElement(By.css('h1'));
    const headerText = await aboutHeader.getText();

    if (!headerText.includes('About Resonify')) {
      throw new Error("About page header text didn't match.");
    }

    console.log('Test passed: About page loads!');
  } catch (error) {
    console.error('Test failed:', error);
  } finally {
    await driver.quit();
  }
}

testAboutPage();
