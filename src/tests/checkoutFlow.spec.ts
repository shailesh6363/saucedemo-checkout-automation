import { test, expect } from "../utils/testBase";
import data from "../data/testData.json";
import '@playwright/test';



test.describe("Checkout Flow - SauceDemo", () => {

  test("User completes successful checkout with 3 random items", async ({ 
    loginPage, productsPage, cartPage, checkoutPage 
  }) => {

    await loginPage.goto();
    await loginPage.login(data.validUser.username, data.validUser.password);
    await loginPage.assertInventoryPage();

    await productsPage.addRandomProducts(3);
    await productsPage.assertCartCount(3);
    await productsPage.goToCart();

    await cartPage.assertItems(3);
    await cartPage.checkout();

    await checkoutPage.enterInfo(
      data.checkoutInfo.firstName,
      data.checkoutInfo.lastName,
      data.checkoutInfo.postalCode
    );

    await checkoutPage.finishOrder();
    await checkoutPage.assertSuccess();
    
  });

});
