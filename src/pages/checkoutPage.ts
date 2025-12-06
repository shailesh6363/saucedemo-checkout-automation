import { Page, expect } from "@playwright/test";

export class CheckoutPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async enterInfo(first: string, last: string, zip: string) {
    await this.page.locator('[data-test="firstName"]').fill(first);
    await this.page.locator('[data-test="lastName"]').fill(last);
    await this.page.locator('[data-test="postalCode"]').fill(zip);
    await this.page.locator('[data-test="continue"]').click();
  }

  async finishOrder() {
    await this.page.locator('[data-test="finish"]').click();
  }

  async assertSuccess() {
    await expect(this.page.locator(".complete-header"))
      .toHaveText("Thank you for your order!");
  }
}
