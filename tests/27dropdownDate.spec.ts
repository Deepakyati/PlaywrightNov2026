import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    await page.getByTestId('dp-dd-month').selectOption('March');
    await page.getByTestId('dp-dd-year').selectOption('2011');
    await page.getByTestId('dp-dd-cal-body').getByText('18', { exact: true }).click();


    await expect(page.getByTestId('dp-dd-display')).toHaveText('18 Mar 2011');


    await page.waitForTimeout(5000);



})