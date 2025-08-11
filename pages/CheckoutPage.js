// pages/CheckoutPage.js

import { expect } from '@playwright/test';
import { HomePage } from './HomePage.js';

export class CheckoutPage extends HomePage {
    constructor(page) {
        super(page);
        this.checkoutBtn = page.getByText('Proceed to checkout').nth(1);
        this.signInLink = page.getByRole('link', { name: 'Sign in' });
        this.emailInput = page.locator('[name="loginEmail"]').nth(1);
        this.passwordInput = page.locator('[name="loginPassword"]').nth(0);
        this.signInBtn = page.locator('.header_login-sign_in');
        this.continueToPaymentBtn = page.getByRole('button', { name: 'Continue to payment' });

      
        this.cvvInput = page.locator('#creditCardsSecurityCode');
        this.termsCheckbox = page.locator('.content_asset-agree_with_terms').first();
        this.placeOrderBtn = page.getByRole('button', { name: 'Place Order' });
        this.thankYouMsg = page.locator('.main_title-title');
        this.orderNumber = page.locator('.font-weight-bold').first();
    }

    async proceedToCheckout() {
        await this.checkoutBtn.click();
    }

    async login(email, password) {
        await this.signInLink.click();
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInBtn.click();
    }

    async completePayment(cvv) {
        //await this.continueToPaymentBtn.click();

        await expect(this.continueToPaymentBtn).toBeVisible({ timeout: 10000 });
await expect(this.continueToPaymentBtn).toBeEnabled();
await this.continueToPaymentBtn.click(); 

        console.log('✅ Proceeded to payment page');
        await this.cvvInput.fill(cvv);
        await this.termsCheckbox.click();
        await this.placeOrderBtn.click();
    }

    async verifyOrder() {
        const tqmsg = await this.thankYouMsg.innerText();
        expect(tqmsg).toContain('THANK YOU FOR YOUR ORDER!');
        const orderNumber = await this.orderNumber.innerText();
        console.log('Order Number:', orderNumber);
    }
}
