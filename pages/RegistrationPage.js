// pages/RegistrationPage.js
import { expect } from '@playwright/test';

import { HomePage } from './HomePage.js';

export class RegistrationPage extends HomePage {
    constructor(page) {
        super(page);
        this.ga4Frame = page.frameLocator('iframe[title="Modal Message"]');
        this.geoIpBtn = page.locator('.js-geo-ip-btn').first();
        this.cookieCloseBtn = page.locator('.affirm.btn.btn-primary.closePopup');
        this.emailInput = page.locator('#registration-form-email');
        this.passwordInput = page.locator('#registration-form-password');
        this.yearDropdown = page.locator('select[name*="year"], select:has-text("YYYY")');
        this.monthDropdown = page.locator('select[name*="month"], select:has-text("MM")');
        this.dayDropdown = page.locator('select[name*="day"], select:has-text("DD")');
        this.contactNumberInput = page.locator('input[placeholder*="Contact Number"], input[name*="phone"]');
        this.termsCheckbox = page.locator('.content_asset-agree_with_terms');
        this.createAccountBtn = page.getByRole('button', { name: /Create an Account/i });
        this.accountIcon = page.locator('a.js-header-login-link-logged-in');
        this.accountMenuCloseBtn = page.locator('button.js-account-menu-modal-close');
    }

    async navigate(url) {
        await this.page.goto(url);
        await this.page.waitForLoadState('load');
    }

    

    async fillRegistrationForm() {
        const randomEmail = `user_${Date.now()}@gmail.com`;
        //const randomEmail = `user5ty3@gmail.com`;
        await this.emailInput.waitFor();
        await this.emailInput.fill(randomEmail);
        console.log(`✅ Email address entered: ${randomEmail}`);

        await this.passwordInput.fill('Test@123');
        console.log('✅ Password entered');

        try { await this.yearDropdown.selectOption('1990'); } catch {}
        try { await this.monthDropdown.selectOption('01'); } catch {}
        try { await this.dayDropdown.selectOption('15'); } catch {}
        
        await this.contactNumberInput.fill('91234567');
        console.log('✅ Contact number entered');

        await this.termsCheckbox.click();
        console.log('✅ Terms accepted');
    }

    async submitForm() {
        await this.page.screenshot({ path: 'registration-form-filled.png' });
        await this.createAccountBtn.click();
        console.log('✅ Registration submitted');
    }

    async verifyAccountMenu() {
        await this.accountIcon.click();
        await expect(this.accountMenuCloseBtn).toBeVisible();
        await this.accountMenuCloseBtn.click();
        console.log('✅ Account menu verified and closed');
    }
}
