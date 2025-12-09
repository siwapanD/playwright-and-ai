import { test, expect } from '@playwright/test';

const name = 'John'

test('Storage - test from the ui perspective', async ({ page }) => {
    await page.goto('/')

    const input = page.getByLabel('First name')
    await input.fill(name)

    await page.reload();
    await expect(input).toHaveValue('')

    await input.fill(name)
    await page.getByRole('button', { name: 'Save input' }).click()
    await page.reload()
    await expect(input).toHaveValue(name)

})


test('Session (or Local) storage', async ({ page }) => {
    await page.goto('/')

    const input = page.getByLabel('First name')
    input.fill(name);
    await page.getByRole('button', { name: 'Save input' }).click()
    
    const storage = await page.evaluate(() => window.sessionStorage);
    console.log(storage)

    //clear
    await page.evaluate(() => window.sessionStorage.clear());
    await page.reload()
    await expect(input).toHaveValue('')

    //set
    await page.evaluate(setLocalStorage);
    await page.reload()
    await expect(input).toHaveValue('Laren')
    const storageAfterSet = await page.evaluate(() => window.sessionStorage);
    console.log(storageAfterSet)
})

function setLocalStorage(){
    sessionStorage.setItem('firstName', 'Laren')
}