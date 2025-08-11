// pages/BasePage.js
import { test, expect } from "@playwright/test";

export class HomePage {
  constructor(page) {
    this.page = page;
    this.ga4Frame = page.frameLocator('iframe[title="Modal Message"]');
    this.geoIpButtons = page.locator(".js-geo-ip-btn");
    this.cookieCloseBtn = page.locator(".affirm.btn.btn-primary.closePopup");
  }

  async navigateTo(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState("load");
  }

  async closeGA4Popup() {
    await this.ga4Frame.locator("button.bz-close-btn").click();
  }

  async selectGeoIp(index) {
    await this.geoIpButtons.nth(index).click();
  }

  async closeCookiePopup() {
    await this.cookieCloseBtn.click();
  }

  async verifyTitle(expectedTitleRegex) {
    // To see actual title
    console.log(await this.page.title());
    await expect(this.page).toHaveTitle(expectedTitleRegex);
  }

  async takeCreateAccountpageScreenshot() {
    expect(
      await this.page.screenshot({
        fullPage: true,
        mask: [this.page.locator(".js-header-banner-carousel").first()],
      })
    ).toMatchSnapshot("CK_Account_Creation_Page.png");
  }
}
