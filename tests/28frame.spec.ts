import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    //frame1
    const frameFlight = page.frameLocator('#frame-flight-status');
    const row1 = frameFlight.locator('p',{hasText:'PW101'});
    expect(row1).toContainText('On Time');


    //frame2
    const frameHotel = page.frameLocator('#frame-hotel-avail');
    const GrandPlaza = frameHotel.locator('p',{hasText:'Grand Plaza'})
    expect(GrandPlaza).toContainText('3 Rooms');


    await page.waitForTimeout(5000);


})