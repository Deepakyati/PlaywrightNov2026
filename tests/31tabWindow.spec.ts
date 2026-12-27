import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page, context})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByTestId('btn-open-pw-tab').click()
    ])

    await newpage.waitForLoadState();

    console.log(await newpage.title());

})