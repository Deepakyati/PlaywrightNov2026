import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page,context})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByTestId('browser-random-doc-btn').click()
    ])

    await newPage.waitForLoadState();

    console.log(await newPage.title());

})