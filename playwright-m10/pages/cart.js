export class CartPage {
  constructor(page) {
    this.page = page;
  }

  get items() { return this.page.getByTestId('inventory-item'); }
  get checkout() { return this.page.getByRole('button', { name: 'Checkout', exact: true }); }

  item(name) {
    return this.items.filter({ hasText: name });
  }

  removeButton(name) {
    return this.item(name).getByRole('button', { name: 'Remove' });
  }

  async removeProduct(name) {
    await this.removeButton(name).click();
  }
}
