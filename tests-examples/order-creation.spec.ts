import { test, expect } from '@playwright/test';
//needed to open a page locally
test.beforeEach(async ({ page }) => {
    const path = require('path');
    const filePath = `file://${path.resolve('html/dummy-order.html')}`;
    await page.goto(filePath);
})
//we pass 'page' which is already preapered -local html opened
test('button disabled initially', async ({ page }) => {
    //no action required
    //just verify element
    await expect(page.getByTestId('submit-order')).toBeDisabled()
});

test.only('button disabled initially', async ({ page }) => {
    //action required
    //ыеуз 1: fill username
    //data-testid > username
    await page.getByTestId('username').fill('random-name')
    //step2: fille email
    //data-testid > email
    await page.getByTestId('email').fill('hello@example.com')
    //assert step: check button is enabled
    await expect(page.getByTestId('submit-order')).toBeDisabled()
});
