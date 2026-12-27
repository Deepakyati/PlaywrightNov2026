import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const [newWindow] = await Promise.all([
        page.waitForEvent('popup'),
        await page.getByTestId('btn-open-mw-window').click()
    ])

    await newWindow.waitForLoadState();

    console.log(await newWindow.title());

})