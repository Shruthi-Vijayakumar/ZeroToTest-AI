import { test, expect } from '@playwright/test';

test.skip('Verify CK title', async ({ page }) => {
  await page.goto('https://stag.charleskeith.com/sg');

  await page.waitForLoadState('load'); // Wait until page fully loads (DOM + resources)


   // Handling GA4 iframe 
  const frame = page.frameLocator('iframe[title="Modal Message"]');

  // Click the close button
  await frame.locator('button.bz-close-btn').click();

  await page.locator(".js-geo-ip-btn").nth(1).click()


  // To see actual title
  console.log(await page.title());


  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/CHARLES & KEITH Singapore - Shop the official site/);

  
});

test('Visual testing Create account Page ',async({page})=>{

  await page.goto("https://stag.charleskeith.com/sg/create-account")

  await page.waitForLoadState('load'); // Wait until page fully loads (DOM + resources)


   // Handling GA4 iframe 
  const frame = page.frameLocator('iframe[title="Modal Message"]');

  // Click the close button
  await frame.locator('button.bz-close-btn').click();

  await page.waitForTimeout(3000);

  await page.locator(".js-geo-ip-btn").nth(0).click()

  await page.waitForTimeout(3000);

  // Close cookie pop up

  await page.locator(".affirm.btn.btn-primary.closePopup").click()



  //expect(await page.screenshot()).toMatchSnapshot("CK_HomePage.png");

expect(
  await page.screenshot({
    fullPage: true,
    mask: [
      page.locator('.js-header-banner-carousel').first()
    ]
  })
).toMatchSnapshot('CK_Account_Creation_Page.png');

})



test.skip('Place order flow',async ({page})=>{



await page.goto('https://stag.charleskeith.com/sg/CK2-30781483_BLACK.html');

  // Wait for page to load completely
    await page.waitForLoadState('load');

    //pass nth(1) to select india site
 page.locator(".js-geo-ip-btn").nth(0).click()

 //  commented await page.waitForTimeout(4000);

 page.locator(".affirm.btn.btn-primary.closePopup").click()
    
        

await page.waitForSelector('.pdp-adding_to_cart_btn'); // Wait for element

await page.locator('.pdp-adding_to_cart_btn').click();


//go to cart page

await page.locator('.cart_confirmation_modal-btn').click()


//go to checkout

// commented await page.waitForTimeout(3000);

await page.getByText('Proceed to checkout').nth(1).click();



// commented await page.waitForTimeout(3000);

// click on checkout login link

await page.getByRole('link', { name: 'Sign in' }).click()


// commented await page.waitForTimeout(3000);

//await page.pause()

//await page.locator('.bz-modal').click()
//Enter login details in pop up

await page.locator('[name="loginEmail"]').nth(1).fill('navya.guntumadugu@valtech.com');
await page.locator('[name="loginPassword"]').nth(0).fill('Test@123');


await page.locator('.header_login-sign_in').click()


// commented  await page.waitForTimeout(8000);
 await page.getByRole('button', { name: 'Continue to payment' }).click();

 await page.locator('#creditCardsSecurityCode').fill("123")

// Click on I agree to CHARLES & KEITH’s Terms & Conditions and Privacy Policy.
 
await page.locator('.content_asset-agree_with_terms').first().click()
//content-asset content_asset-agree_with_terms
 // Click on Place Order Button
 await page.getByRole('button', { name: 'Place Order' }).click()

 //Verify thank you page

 const tqmsg = await page.locator('.main_title-title').innerText();
console.log('Text:', tqmsg);

 
// Assert it contains the expected text (case-sensitive)
expect(tqmsg).toContain('THANK YOU FOR YOUR ORDER!');

 //get order number
 

 const ordernumber = await page.locator('.font-weight-bold').first().innerText();
console.log('Text:', ordernumber);
 
 //await page.pause() 

})