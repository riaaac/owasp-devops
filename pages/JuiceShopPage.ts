import { Page, Locator, expect } from '@playwright/test';

export class JuiceShopPage {
  readonly page: Page;
  readonly welcomeDismissBtn: Locator;
  readonly cookieDismissBtn: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly errorAlert: Locator;
  readonly shoppingCartBtn: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeDismissBtn = page.locator('button[aria-label="Close Welcome Banner"]');
    this.cookieDismissBtn = page.locator('a[aria-label="dismiss cookie message"]');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.loginBtn = page.locator('#loginButton');
    this.errorAlert = page.locator('.error');
    this.shoppingCartBtn = page.locator('button[aria-label="Show the shopping cart"]');
    this.productCards = page.locator('mat-card');
  }

  async open(path: string = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    const hasWelcome = await this.welcomeDismissBtn
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);
    if (hasWelcome) {
      await this.welcomeDismissBtn.click();
    }
    const hasCookie = await this.cookieDismissBtn
      .waitFor({ state: 'visible', timeout: 1500 })
      .then(() => true)
      .catch(() => false);
    if (hasCookie) {
      await this.cookieDismissBtn.click();
    }
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }

  async expectLoggedIn() {
    await expect(this.shoppingCartBtn).toBeVisible({ timeout: 10000 });
  }

  async expectLoginError(message: string) {
    await expect(this.errorAlert).toContainText(message, { timeout: 10000 });
  }

  async expectProductsVisible() {
    await expect(this.productCards.first()).toBeVisible({ timeout: 10000 });
  }
}