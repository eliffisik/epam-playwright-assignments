export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  get email() { return this.page.getByTestId('email'); }
  get password() { return this.page.getByTestId('password'); }
  get submit() { return this.page.getByTestId('login-submit'); }
  get accountTitle() { return this.page.getByTestId('page-title'); }
  get accountMenu() { return this.page.getByTestId('nav-menu'); }

  async signIn({ email, password }) {
    await this.page.goto('/auth/login');
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
