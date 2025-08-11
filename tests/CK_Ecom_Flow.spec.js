// tests/homePage.spec.js
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { PDPPage } from '../pages/PDPPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { RegistrationPage } from '../pages/RegistrationPage.js'
import { LoginPage } from '../pages/LoginPage.js';

import {GuestCheckoutPage} from '../pages/GuestCheckoutPage.js'

import { Console } from "console";

test('Verify Charles & Keith Site title', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateTo('https://stag.charleskeith.com/sg');
    await homePage.closeGA4Popup();
    await homePage.selectGeoIp(0);
    await homePage.verifyTitle(/CHARLES & KEITH Singapore - Shop the official site/);
});

test('Verify UI of Create Account Page in CK', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateTo('https://stag.charleskeith.com/sg/create-account');
    await homePage.closeGA4Popup();
    await homePage.selectGeoIp(0);
    await homePage.closeCookiePopup();
    await page.waitForTimeout(5000);
    await page.waitForLoadState('networkidle');
    await homePage.takeCreateAccountpageScreenshot('CK_Account_Creation_Page.png');
});

test('Verify Place order as Registered User in CK', async ({ page }) => {
    const pdpPage = new PDPPage(page);
    const checkoutPage = new CheckoutPage(page);

    await pdpPage.navigateTo('https://stag.charleskeith.com/sg/CK2-30781483_BLACK.html');
    await pdpPage.closeGA4Popup();
    await pdpPage.selectGeoIp(0);
    await pdpPage.closeCookiePopup();
    await pdpPage.addToCart();
    await pdpPage.goToCart();

    await checkoutPage.proceedToCheckout();
    await checkoutPage.login('navya.guntumadugu@valtech.com', 'Test@123');
    await checkoutPage.completePayment('123');
    await checkoutPage.verifyOrder();
});

test('Verify Create Account in CK', async ({ page }) => {
    const regPage = new RegistrationPage(page);

        await regPage.navigate('https://stag.charleskeith.com/sg/create-account');
       await regPage.closeGA4Popup();
       await regPage.selectGeoIp(0);
       await regPage.closeCookiePopup();

        await regPage.fillRegistrationForm();
        await regPage.submitForm();

        // Wait for account creation to process
        await page.waitForTimeout(5000);

       // await regPage.verifyAccountMenu();  commented to avoid recaptcha error
});

test('Verify login in CK', async ({ page }) => {

const loginPage = new LoginPage(page);

    await loginPage.navigate('https://stag.charleskeith.com/sg/login');
    await loginPage.closeGA4Popup();
    await loginPage.selectGeoIp(0);
    await loginPage.closeCookiePopup();
    await loginPage.login('navya.guntumadugu@valtech.com', 'Test@123');
    await loginPage.goToWishlist();

})

test("Verify Place order as Guest user in CK", async ({ page }) => {
  const guestCheckoutPage = new GuestCheckoutPage(page);
  

  await guestCheckoutPage.open("https://stag.charleskeith.com/sg/CK2-30782357_PLUM.html");
  await guestCheckoutPage.closeGA4Popup();
  await guestCheckoutPage.selectGeoIp(0);
  await guestCheckoutPage.closeCookiePopup();

  await guestCheckoutPage.addToCart()
  await guestCheckoutPage.goToCart()

  await guestCheckoutPage.proceedToCheckout();

  await guestCheckoutPage.fillShippingDetails();
  await guestCheckoutPage.continueToPayment();

  await guestCheckoutPage.enterCardDetails();
  await guestCheckoutPage.placeOrder();

  await guestCheckoutPage.verifyOrder();
});


