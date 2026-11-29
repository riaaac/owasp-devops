import { expect, APIResponse } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { JuiceShopPage } from '../pages/JuiceShopPage';

const { Given, When, Then } = createBdd();

let lastApiResponse!: APIResponse;

Given('I open the Juice Shop home page', async ({ page }) => {
  const shop = new JuiceShopPage(page);
  await shop.open('/');
});

Given('I open the Juice Shop login page', async ({ page }) => {
  const shop = new JuiceShopPage(page);
  await shop.open('/#/login');
});

When('I log in with email {string} and password {string}', async ({ page }, email: string, password: string) => {
  const shop = new JuiceShopPage(page);
  await shop.login(email, password);
});

Then('I should see products listed on the storefront', async ({ page }) => {
  const shop = new JuiceShopPage(page);
  await shop.expectProductsVisible();
});

Then('I should be logged in with access to the shopping cart', async ({ page }) => {
  const shop = new JuiceShopPage(page);
  await shop.expectLoggedIn();
});

Then('I should see the login error {string}', async ({ page }, message: string) => {
  const shop = new JuiceShopPage(page);
  await shop.expectLoginError(message);
});

When('I send a GET request to {string}', async ({ request }, endpoint: string) => {
  lastApiResponse = await request.get(endpoint);
});

When('I authenticate via API with email {string} and password {string}', async ({ request }, email: string, password: string) => {
  lastApiResponse = await request.post('/rest/user/login', {
    data: { email, password },
  });
});

Then('the API response status should be {int}', async ({}, expectedStatus: number) => {
  expect(lastApiResponse.status()).toBe(expectedStatus);
});

Then('the product search results should not be empty', async () => {
  const body = await lastApiResponse.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
});

Then('the response should contain an authentication token', async () => {
  const body = await lastApiResponse.json();
  expect(body.authentication?.token).toBeTruthy();
});