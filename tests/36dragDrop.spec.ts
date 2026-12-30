import {test, expect} from '@playwright/test';

test('Drag and Drop', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const source1 = page.getByTestId('drag-rome');
    const target1 = page.getByTestId('drop-italy');

    await source1.dragTo(target1);

    const source2 = page.getByTestId('drag-washington');
    const target2 = page.getByTestId('drop-usa');

    await source2.dragTo(target2);

    await page.waitForTimeout(5000);
})