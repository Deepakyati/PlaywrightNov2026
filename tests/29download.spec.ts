import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');


    const downloadpromise = page.waitForEvent('download');

    const downloadButton = page.getByTestId("btn-download-svg");
    await downloadButton.click();

    const download = await downloadpromise;

    await page.waitForTimeout(4000);




})