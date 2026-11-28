export const TEST_TIMEOUT_MS = 60_000;
export const ASSERTION_TIMEOUT_MS = 10_000;

export const customer = {
  email: process.env.CUSTOMER_EMAIL || 'customer@practicesoftwaretesting.com',
  password: process.env.CUSTOMER_PASSWORD || 'welcome01',
  name: process.env.CUSTOMER_NAME || 'Jane Doe',
};
