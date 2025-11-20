// tests/jsonplaceholder.spec.js
const { test, expect } = require('@playwright/test');

test('GET /posts/1 returns correct data', async ({ request }) => {
  const response = await request.get('/posts/1');

  // Requirement: HTTP 200
  await expect(response.status()).toBe(200);

  const data = await response.json();

  // Requirement: userId = 1
  await expect(data.userId).toBe(1);

  // Requirement: id = 1
  await expect(data.id).toBe(1);
});
