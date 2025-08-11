import { expect } from '@playwright/test';
import { HomePage } from './HomePage';


export class GuestCheckoutPage extends HomePage {
  constructor(page) {
super(page)
    this.ga4Frame = page.frameLocator('iframe[title="Modal Message"]');
    this.geoIpPopup = page.locator('.js-geo-ip-btn').first();
    this.cookieConsentPopup = page.locator('.affirm.btn.btn-primary.closePopup');
    this.addToCartBtn = page.locator('.pdp-adding_to_cart_btn');
    this.cartModalBtn = page.locator('.cart_confirmation_modal-btn');

    this.proceedToCheckoutBtn = page.getByText('Proceed to checkout').nth(1);

    this.thankYouMsg = page.locator('.main_title-title');
    this.orderNumber = page.locator('.font-weight-bold').first();
  }

  async open(productUrl) {
    await this.page.goto(productUrl);
    await expect(this.page).toHaveURL(/CK2-30782357_PLUM/);
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(3000);
  }

  

  async addToCart() {
    await this.page.waitForSelector('.pdp-adding_to_cart_btn');
    await this.addToCartBtn.click();
    console.log('✅ Clicked Add to Cart button');
  }

  async goToCart() {
    await this.cartModalBtn.click();
    console.log('✅ Navigated to cart page');
    await this.page.waitForTimeout(3000);
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutBtn.click();
    console.log('✅ Clicked Proceed to checkout button');
  }

  async fillShippingDetails() {
    await this.page.click('label:has-text("Standard")');
    console.log('✅ Selected Standard delivery method');

    await this.page.fill('input[placeholder="First Name*"]', 'John');
    await this.page.fill('input[placeholder="Last Name*"]', 'Doe');
    await this.page.fill('input[placeholder="Search Postal Code"]', '408600');
    await this.page.click('button:has-text("SEARCH")');
    await this.page.waitForTimeout(2000);
    await this.page.fill('input[placeholder="Contact Number"]', '91234567');
    await this.page.fill('input[placeholder="Email Address*"]', 'navyatest@sg.com');
  }

  async continueToPayment() {
    await this.page.getByRole('button', { name: 'Continue to payment' }).click();
    console.log('✅ Proceeded to payment page');
  }

  async enterCardDetails() {
    await this.page.fill('input[placeholder="Card Number*"]', '4111111111111111');
    await this.page.fill('input[placeholder="Name on Card*"]', 'John Doe');
    await this.page.selectOption('#expirationMonth', { value: '12' });
    await this.page.selectOption('#expirationYear', { value: '2030' });
    await this.page.fill('input[placeholder="CVV*"]', '123');
    await this.page.check('text=I am 18+ years old, and agree to CHARLES & KEITH’s Terms & Conditions');
  }

  async placeOrder() {
    await this.page.click('button:has-text("PLACE ORDER")');
    console.log('✅ Clicked Place Order button');
  }

  async verifyOrder() {
    const tqmsg = await this.thankYouMsg.innerText();
    const ordernumber = await this.orderNumber.innerText();
    expect(tqmsg).toContain('THANK YOU FOR YOUR ORDER!');
    console.log(`✅ Order Confirmation: "${tqmsg}" | 🆔 Order Number: ${ordernumber}`);
  }
}


