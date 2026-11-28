import { expect, test } from '@playwright/test';

test('Toolshop API returns a paginated list of products', async ({ request }) => {
  const response = await request.get('https://api.practicesoftwaretesting.com/products');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();
  expect(body.current_page).toBe(1);
  expect(body.data).toEqual(expect.any(Array));
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data[0]).toMatchObject({
    id: expect.any(String),
    name: expect.any(String),
    price: expect.any(Number),
  });
});