import {test, expect} from '@playwright/test';

test('mouse slider', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?#');

    const slider = page.getByTestId('slider-price');
    await slider.fill('780');


    const minslider=page.getByTestId('slider-price-min');
    await minslider.fill('100');

    const maxslider = page.getByTestId('slider-price-max');
    await maxslider.fill('990');

    await page.waitForTimeout(5000);
})