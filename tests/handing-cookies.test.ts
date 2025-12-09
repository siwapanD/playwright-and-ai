import { test, expect } from '@playwright/test';


test('Cookie', async ({ page }) => {

    await page.goto('/')

    console.log(await page.context().cookies())

    await page.context().addCookies([{
        name: 'cookie1',
        value: 'best-website',
        url: 'https://bitheap.tech'
    }])

    console.log('after', await page.context().cookies())

    await page.context().clearCookies()

    console.log('after clear', await page.context().cookies())
})