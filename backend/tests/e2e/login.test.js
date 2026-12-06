import { By, until } from "selenium-webdriver";
import { createDriver } from "../utils/driver.js";

(async function loginTest() {
  const driver = await createDriver();

  try {
    console.log("Opening login page...");
    await driver.get("http://localhost:3000/login");

    console.log("Entering email...");
    await driver.findElement(By.id("email"))
      .sendKeys("test@test.com");

    console.log("Entering password...");
    await driver.findElement(By.id("password"))
      .sendKeys("123456");

    console.log("Clicking login button...");
    await driver.findElement(By.tagName("button")).click();

    // Example validation (alert appears)
    await driver.wait(until.alertIsPresent(), 3000);
    const alert = await driver.switchTo().alert();

    const alertText = await alert.getText();
    console.log("Alert text:", alertText);

    await alert.accept();

    console.log("✅ Selenium login test passed");
  } catch (err) {
    console.error("❌ Selenium login test failed");
    console.error(err);
  } finally {
    await driver.quit();
  }
})();
