import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const DatePicker = page.getByTestId('dp-arrow-input');
    const selectDate = page.getByTestId('dp-arrow-date-2026-12-22');

    await DatePicker.click();
    await selectDate.click();




    await page.waitForTimeout(5000);

})