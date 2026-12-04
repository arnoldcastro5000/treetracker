import { Given, When, Then } from "@wdio/cucumber-framework";
import { browser, expect } from "@wdio/globals";

const BASE_URL = process.env.WEB_MAP_URL || "http://localhost:8088";

Given("the web map is deployed", async () => {
  // nothing to do: the stack is already up
});

When("I open the web map home page", async () => {
  await browser.url(`${BASE_URL}/map/`);
});

Then("the page title is {string}", async (title: string) => {
  await expect(browser).toHaveTitle(title);
});
