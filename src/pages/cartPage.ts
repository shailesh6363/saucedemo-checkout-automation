import { Page, expect } from "@playwright/test";

export class CartPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async assertItems(count: number) {
    const items = this.page.locator(".cart_item");
    await expect(items).toHaveCount(count);
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}
