import {test, expect } from '@playwright/test'

test('Check console', async ({ page }) => {
    page.goto('/')

    page.on('console', msg => {
        console.log(msg.text());
        expect.soft(msg.type()).not.toEqual('error')
    });

    page.on('pageerror', error => {
        console.log(`Error: ${error.message}`);
        expect.soft(error.name).not.toEqual('Error')
    });

    await page.getByRole('button', { name: 'Register' }).click();

    page.on('console', msg => {
        console.log(msg.text());
    });

});