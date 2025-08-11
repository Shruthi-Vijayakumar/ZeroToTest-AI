// pages/PDPPage.js
import { HomePage } from './HomePage.js';

export class PDPPage extends HomePage {
    constructor(page) {
        super(page);
        this.addToCartBtn = page.locator('.pdp-adding_to_cart_btn');
        this.cartModalBtn = page.locator('.cart_confirmation_modal-btn');
    }

    async addToCart() {
        await this.addToCartBtn.click();
    }

    async goToCart() {
        await this.cartModalBtn.click();
    }
}
