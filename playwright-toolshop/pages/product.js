export const PRODUCT_NAME_TEST_ID = 'product-name';

export class ProductPage {
  constructor(page) {
    this.page = page;
  }

  get name() { return this.page.getByTestId(PRODUCT_NAME_TEST_ID); }
  get cartQuantity() { return this.page.getByTestId('cart-quantity'); }
  get quantity() { return this.page.getByTestId('quantity'); }
  get addToCartButton() { return this.page.getByTestId('add-to-cart'); }
  get successToast() { return this.page.locator('.toast-success'); }

  async addToCart(quantity) {
    await this.quantity.fill(String(quantity));
    await this.addToCartButton.click();
  }
}
