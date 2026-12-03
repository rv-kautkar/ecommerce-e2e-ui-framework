import { test, expect } from '../fixtures/baseTest';
import data from '../test-data/usersAndProducts.json';

test.describe('Product Catalog Search & Filter Sorting', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(data.users.standard.username, data.users.standard.password);
    await inventoryPage.assertLoaded();
  });

  test('Filter products by Price: Low to High', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  });

  test('Filter products by Price: High to Low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrices);
  });

  test('Filter products by Name: Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getAllProductNames();
    const sortedNames = [...names].sort().reverse();
    expect(names).toEqual(sortedNames);
  });

  test('Discover matching products in catalog by keyword', async ({ inventoryPage }) => {
    const matches = await inventoryPage.findMatchingProducts('Sauce Labs');
    expect(matches.length).toBeGreaterThanOrEqual(4);
    expect(matches).toContain(data.products.backpack);
  });
});
