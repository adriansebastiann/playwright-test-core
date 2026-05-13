import { test as base, expect as baseExpect, TestInfo, Page, Response } from '@playwright/test';
import { Logger } from '../utils/logger';
import { TestConfig } from '../config/test-config';
import { loadConfig } from '../config/config-loader';
import { registerCustomMatchers } from '../utils/matchers';

registerCustomMatchers();

export type CoreFixtures = {
  logger: Logger;
  config: TestConfig;
};

export const test = base.extend<CoreFixtures>({
  logger: async ({}, use: (r: Logger) => Promise<void>) => {
    const logger = new Logger('automation');
    await use(logger);
  },

  config: async ({}, use: (r: TestConfig) => Promise<void>) => {
    const config = loadConfig();
    await use(config);
  },

  page: async (
    { page, config }: { page: Page; config: TestConfig },
    use: (r: Page) => Promise<void>,
    testInfo: TestInfo
  ) => {
    page.on('response', (response: Response) => {
      if (!response.ok()) {
        console.warn(`[RESPONSE] ${response.status()} ${response.url()}`);
      }
    });
    await use(page);
  }
});

export const expect = baseExpect;