import {test,expect} from '@playwright/test';

test('table validation', async({page})=>{

    await page.goto('https://www.testmuai.com/selenium-playground/table-sort-search-demo/');

    await page.waitForTimeout(5000);

    const allColumns = await page.locator('thead tr th');
    const coloumncount = await allColumns.count();

    console.log("Total coloumns = "+ coloumncount);
    expect(coloumncount).toBe(4);

    const rows = await page.locator('tbody tr');
    const allrows = await rows.count();

    console.log("Total rows = " + allrows);
    expect(allrows).toBe(10);


})