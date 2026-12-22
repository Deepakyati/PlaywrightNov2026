import {test, expect} from '@playwright/test';
import sdLogindata from '../testdata/sdLogindata.json';

test('Custom Fixture', async({page})=>{

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(sdLogindata.Username);
    await page.getByPlaceholder('Password').fill(sdLogindata.Password);

    await page.getByRole('button', {'name' :'Login'}).click();

    await page.waitForTimeout(5000);

    await page.context().storageState({path: 'playwright/.auth/sdlogin.json'});


    

    
})