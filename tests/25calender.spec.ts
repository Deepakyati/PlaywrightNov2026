import {test, expect, selectors} from '@playwright/test';

test('calender date picker', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    //Date of Birth
    const DOB = page.getByTestId('dp-native-dob');
    const selcted = page.getByTestId('dp-native-dob-error');

    await DOB.fill('2026-12-22');
    await expect(selcted).toHaveText('You must be at least 18 years old.');

    //Passport Issued Date
    const PID = page.getByTestId('dp-native-issued');
    const selectedDate = page.getByTestId('dp-native-issued-display');

    await PID.fill('2024-06-18');
    await expect(selectedDate).toHaveText('2024-06-18')

    //Passport Expiry Date
    const PED = page.getByTestId('dp-native-passport');
    await PED.fill('2027-06-18');



    await page.waitForTimeout(5000);
})