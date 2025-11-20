// playwright.config.js
// Run with: npx playwright test

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://jsonplaceholder.typicode.com',
  },
  reporter: [
    ['list'],              // console output
    ['allure-playwright']  // sends results to ./allure-results
  ],
});
