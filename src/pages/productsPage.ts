import { Page, expect } from "@playwright/test";

export class ProductsPage {
  page: Page;
  inventoryItems;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator(".inventory_item");
  }

  // Select 3 random items
  async addRandomProducts(count: number = 3) {
    const productsCount = await this.inventoryItems.count();
    const selectedIndexes = new Set<number>();

    while (selectedIndexes.size < count) {
      const randomIndex = Math.floor(Math.random() * productsCount);
      selectedIndexes.add(randomIndex);
    }

    for (const index of selectedIndexes) {
      await this.inventoryItems.nth(index).locator('button').click();
    }
  }

  async goToCart() {
    await this.page.locator(".shopping_cart_link").click();
  }

  async assertCartCount(count: number) {
    const badge = this.page.locator(".shopping_cart_badge");
    await expect(badge).toHaveText(count.toString());
  }
}
