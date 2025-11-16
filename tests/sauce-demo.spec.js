const { test, expect } = require('@playwright/test');

test('Bit Mascot SQA Automation Test: Sauce Demo', async({ page }) => {

    const loginURL = 'https://www.saucedemo.com/';
    const userName = "standard_user";
    const password = "secret_sauce";

    await page.goto(loginURL);
    await page.fill('#user-name', userName);
    await page.fill('#password', password);
    await page.click('#login-button');


    const productName = await page.textContent('.inventory_item_name');

    await page.click('.btn_inventory');
    await page.click('.shopping_cart_link');

    const cartProductName = await page.textContent('.inventory_item_name');
    expect(cartProductName).toBe(productName);

    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');
});