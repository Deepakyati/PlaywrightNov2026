import {test, expect} from '@playwright/test';

test ('Multiple tab', async({page, context})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const PagePromise = context.waitForEvent('page'); //expecting new tab

    await page.getByRole('link', {name: 'OrangeHRM, Inc'}).click();

    const newPage = await PagePromise;

    console.log(await newPage.title());

    await page.bringToFront();

    console.log(await page.title());




    await page.waitForTimeout(5000);
})