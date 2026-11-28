export class InventoryPage {
  constructor(page) {
    this.page = page;
  }

  get title() { return this.page.getByText('Products', { exact: true }); }
  get cards() { return this.page.locator('.inventory_item'); }
  get cartLink() { return this.page.getByTestId('shopping-cart-link'); }
  get cartBadge() { return this.page.getByTestId('shopping-cart-badge'); }

  addToCartButton(name) {
    return this.cards.filter({ hasText: name }).getByRole('button', { name: 'Add to cart' });
  }

  async open() {
    await this.page.goto('/inventory.html');
  }

  async addProduct(name) {
    await this.addToCartButton(name).click();
  }

  async tapProductAndOpenCart(name) {
    await this.addToCartButton(name).tap();
    await this.cartLink.tap();
  }
}
