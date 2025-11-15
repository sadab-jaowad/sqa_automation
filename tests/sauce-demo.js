const { chromium } = require('playwright');

(async() => {

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    const loginURL = "https://www.saucedemo.com/"
    const userName = "standard_user";
    const password = "secret_sauce";
    const loginButton = "#login-button";
    const userNameInput = "#user-name";
    const passwordInput = "#password";

    await page.goto(loginURL);
    await page.fill(userNameInput, userName);
    await page.fill(passwordInput, password);
    await page.click(loginButton);

    await page.click('.inventory_item:first-child button.btn_inventory');
    await page.click('.shopping_cart_link');
    const productName = await page.textContent('.cart_item .inventory_item_name');
    console.log('Product in cart: ', productName);

    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');

    await browser.close();



})();