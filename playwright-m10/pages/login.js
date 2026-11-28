export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  get username() { return this.page.getByPlaceholder('Username'); }
  get password() { return this.page.getByPlaceholder('Password'); }
  get button() { return this.page.getByRole('button', { name: 'Login', exact: true }); }
  get error() { return this.page.getByTestId('error'); }

  async signIn(username, password, { typeUsername = false } = {}) {
    await this.page.goto('/');
    if (typeUsername) {
      await this.username.type(username);
    } else {
      await this.username.fill(username);
    }
    await this.password.fill(password);
    await this.button.click();
  }
}
