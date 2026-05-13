import { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;
  private baseURL: string;

  constructor(page: Page, baseURL?: string) {
    this.page = page;
    this.baseURL = baseURL || process.env.BASE_URL || '';
  }

  async navigate(path: string = '/'): Promise<void> {
    const url = `${this.baseURL}${path}`;
    await this.page.goto(url);
    await this.waitForPageLoad();
  }

  getPage(): Page {
    return this.page;
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async isElementVisible(selector: string): Promise<boolean> {
    try {
      await this.page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async scrollToElement(selector: string): Promise<void> {
    const locator = this.page.locator(selector);
    await locator.scrollIntoViewIfNeeded();
  }

  async fillField(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  async click(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  async getText(selector: string): Promise<string> {
    return await this.page.locator(selector).innerText();
  }

  async selectOption(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).selectOption(value);
  }

  async takeScreenshotOnFailure(testInfo: any): Promise<void> {
    if (testInfo.status !== 'passed') {
      const screenshot = await this.page.screenshot();
      await testInfo.attach('screenshot', { body: screenshot, contentType: 'image/png' });
    }
  }
}