import {test, expect, selectors} from '@playwright/test';

test('new tab', async({page,context})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByTestId('browser-random-doc-btn').click()
    ])

    await newPage.waitForLoadState();
    console.log(await newPage.title());

})

test('new window', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const [newWindow] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByTestId('browser-random-window-btn').click()
    ])

    await newWindow.waitForLoadState();
    console.log(await newWindow.title());


})