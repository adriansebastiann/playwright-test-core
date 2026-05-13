import { Locator } from '@playwright/test';

export class BaseComponent {
  constructor(protected root: Locator) {}

  async isVisible(): Promise<boolean> {
    return await this.root.isVisible();
  }

  async click(): Promise<void> {
    await this.root.click();
  }

  async getText(): Promise<string> {
    return await this.root.innerText();
  }

  async getAttribute(name: string): Promise<string | null> {
    return await this.root.getAttribute(name);
  }
}