import { HomePage } from "./HomePage";

// pages/LoginPage.js
export class LoginPage extends HomePage{
    constructor(page) {
        super(page)
        this.geoIpBtnSG = page.getByRole('button', { name: 'SHOP Singapore SITE' });
        this.cookieCloseBtn = page.locator('button.affirm.btn.btn-primary.closePopup');
        this.emailInput = page.getByRole('textbox', { name: 'Email Address' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.signInBtn = page.getByRole('button', { name: 'Sign in' });
        this.wishlistLink = page.getByRole('link', { name: 'Wishlist', exact: true });
    }

    async navigate(url) {
        await this.page.goto(url);
    }


    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInBtn.click();
    }

    async goToWishlist() {
        await this.page.waitForTimeout(2000);
        await this.wishlistLink.click();
    }
}
