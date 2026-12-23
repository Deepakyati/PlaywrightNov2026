import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByTestId('btn-download-csv').click(),
    ]);
    





})