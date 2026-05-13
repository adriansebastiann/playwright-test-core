export interface TestConfig {
  baseURL: string;
  apiBaseURL?: string;
  timeout?: number;
  retries?: number;
  [key: string]: any;
}