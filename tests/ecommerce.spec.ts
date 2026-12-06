
import { test, expect } from '@playwright/test';

test('Customer can login and add a product to cart', async ({ page }) => {

  // Step 1: Open the e-commerce application
  await page.goto('https://www.saucedemo.com/');

  // Step 2: Enter customer credentials
  await page.locator('[data-test="username"]')
    .fill('standard_user');

  await page.locator('[data-test="password"]')
    .fill('secret_sauce');

  // Step 3: Click the Login button
  await page.locator('[data-test="login-button"]').click();

  // Step 4: Validate successful login
  await expect(page).toHaveURL(/inventory/);

  await expect(
    page.getByText('Products', { exact: true })
  ).toBeVisible();

  // Step 5: Add backpack to cart
  await page.locator(
    '[data-test="add-to-cart-sauce-labs-backpack"]'
  ).click();

  // Step 6: Validate cart count
  await expect(
    page.locator('[data-test="shopping-cart-badge"]')
  ).toHaveText('1');

});
