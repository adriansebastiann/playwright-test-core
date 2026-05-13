import dotenv from 'dotenv';
import path from 'path';
import { TestConfig } from './test-config';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export function loadConfig(overrides?: Partial<TestConfig>): TestConfig {
  return {
    baseURL: process.env.BASE_URL || '',
    apiBaseURL: process.env.API_BASE_URL,
    timeout: Number(process.env.TIMEOUT) || 30000,
    retries: Number(process.env.RETRIES) || 0,
    ...overrides
  };
}