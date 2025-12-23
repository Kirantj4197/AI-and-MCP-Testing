// @ts-check
import { test, expect } from '@playwright/test';

test('Login and place an order on Rahul Shetty Academy client', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  // Fill in the email
  await page.fill('[id="userEmail"]', 'ranjith@example.com');

  // Fill in the password
  await page.fill('[id="userPassword"]', 'Password123!');

  // Click the Login button
  await page.click('[id="login"]');

  // Wait for navigation after login
  await page.waitForURL('**/dashboard/dash');

  // Verify login success by checking for dashboard or products
  await expect(page).toHaveURL(/dashboard\/dash/);

  // Select a product - assuming products are listed, select the first one
  await page.locator('.card').first().click();

  // Add to cart - assuming there's an "Add to Cart" button
  await page.click('button:has-text("Add to Cart")');

  // Go to cart
  await page.click('[routerlink="/dashboard/cart"]');

  // Proceed to checkout
  await page.click('button:has-text("Checkout")');

  // Fill checkout details if needed - assuming minimal form
  // For example, if there's a country field
  await page.locator('[placeholder*="Country"]').fill('India');
  await page.waitForTimeout(1000);
  await page.locator('.ta-results button').first().click();

  // Place order
  await page.click('.action__submit');

  // Verify order success - check for order number or success message
  await expect(page.locator('.hero-primary')).toContainText('Thankyou for the order.');
  const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
  console.log('Order ID:', orderId);
  expect(orderId).toBeTruthy();
});