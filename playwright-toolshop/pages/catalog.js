import { expect } from '@playwright/test';
import { PRODUCT_NAME_TEST_ID } from './product.js';

const PRICE_ASCENDING = 'price,asc';

export class CatalogPage {
  constructor(page) {
    this.page = page;
  }

  get searchInput() { return this.page.getByTestId('search-query'); }
  get searchButton() { return this.page.getByTestId('search-submit'); }
  get searchTerm() { return this.page.getByTestId('search-term'); }
  get searchCompleted() { return this.page.getByTestId('search_completed'); }
  get sortSelect() { return this.page.getByTestId('sort'); }
  get sortingCompleted() { return this.page.getByTestId('sorting_completed'); }
  get prices() { return this.page.getByTestId('product-price'); }
  get productNames() { return this.page.getByTestId(PRODUCT_NAME_TEST_ID); }
  get links() { return this.page.getByRole('link'); }

  productLink(name) {
    const matchingName = this.productNames.and(this.page.getByText(name, { exact: true }));
    return this.links.filter({ has: matchingName });
  }

  async search(name) {
    await this.page.goto('/');
    await this.searchInput.fill(name);
    await this.searchButton.click();
    await expect(this.searchTerm).toHaveText(name);
    await expect(this.searchCompleted).toBeAttached();
  }

  async sortByAscendingPrice() {
    await this.page.goto('/');
    await expect(this.prices.first()).toBeVisible();
    await this.sortSelect.selectOption(PRICE_ASCENDING);
    await expect(this.sortingCompleted).toBeAttached();
  }

  async displayedPrices() {
    const prices = await this.prices.allTextContents();
    return prices.map(price => Number(price.replace(/[^\d.]/g, '')));
  }
}
