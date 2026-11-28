export class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  get firstName() { return this.page.getByTestId('firstName'); }
  get lastName() { return this.page.getByTestId('lastName'); }
  get postalCode() { return this.page.getByTestId('postalCode'); }
  get continue() { return this.page.getByRole('button', { name: 'Continue' }); }
  get error() { return this.page.getByTestId('error'); }
  get itemName() { return this.page.locator('xpath=//*[@data-test="inventory-item-name"]'); }
  get subtotal() { return this.page.getByTestId('subtotal-label'); }
  get finish() { return this.page.getByRole('button', { name: 'Finish' }); }
  get confirmation() {
    return this.page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  async enterShippingDetails() {
    await this.firstName.fill('Alex');
    await this.lastName.fill('Morgan');
    await this.postalCode.fill('34000');
    await this.continue.click();
  }
}
