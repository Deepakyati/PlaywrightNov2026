import {test, expect} from '@playwright/test';

test('Mouse Action', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    await page.getByTestId('btn-hover').hover();

    await expect(page.getByTestId('hover-item-mobiles')).toBeVisible();
    await expect(page.getByTestId('hover-item-laptops')).toBeVisible();
    await expect(page.getByTestId('hover-item-tablets')).toBeVisible();


    await page.getByRole('button',{name:'Right Click Me'}).click({button: 'right'});
    //await page.getByRole('menuitem', { name: 'Copy' }).click();

// Option B: If it's a plain text item in the popup
    await page.getByText('Copy', { exact: true }).click();

    await expect(page.getByTestId('context-menu-result')).toHaveText('Copy');



    await page.waitForTimeout(5000);
})