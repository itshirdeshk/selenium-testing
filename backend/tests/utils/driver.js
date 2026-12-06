import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

export async function createDriver() {
  const options = new chrome.Options();

  // comment this line to see browser
//   options.addArguments("--headless=new");

  return await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();
}
