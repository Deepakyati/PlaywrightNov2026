import {test, expect} from '@playwright/test';
import logindata from '../testdata/logindata.json'


test('Json Data', async({page})=>{

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    //login steps
    await page.getByLabel('username').fill(logindata.Username);
    await page.getByLabel('password').fill(logindata.Password);
    await page.getByRole('button',{name: 'Submit'}).click();

    await expect(page.getByText('Logged In Successfully')).toBeVisible();

    await page.context().storageState({
        path: 'playwright/.auth/admin.json'
    });

    await page.waitForTimeout(5000);




})