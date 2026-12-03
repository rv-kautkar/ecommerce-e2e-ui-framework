import { test, expect } from '../fixtures/baseTest';
import data from '../test-data/usersAndProducts.json';

test.describe('Cart Management & End-to-End Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(data.users.standard.username, data.users.standard.password);
    await inventoryPage.assertLoaded();
  });

  test('@smoke Complete E2E checkout flow with multiple products', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addProductToCart(data.products.backpack);
    await inventoryPage.addProductToCart(data.products.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await cartPage.assertItemInCart(data.products.backpack);
    await cartPage.assertItemInCart(data.products.bikeLight);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.finishOrder();
    await checkoutPage.assertOrderSuccess();
  });

  test('Remove product from cart updates cart item count', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart(data.products.backpack);
    await inventoryPage.addProductToCart(data.products.fleeceJacket);
    await inventoryPage.openCart();

    await cartPage.removeItem(data.products.backpack);
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.assertItemInCart(data.products.fleeceJacket);
  });

  test('@negative Checkout blocks progression when postal code is missing', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addProductToCart(data.products.backpack);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo('Aarav', 'Sharma', '');
    await checkoutPage.assertValidationError('Error: Postal Code is required');
  });
});
