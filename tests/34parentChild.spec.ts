import {test, expect, selectors} from '@playwright/test';

test('Open Login Window', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const [newWindow] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByTestId('btn-open-login-window').click()
    ])

    await newWindow.waitForLoadState();

    await newWindow.locator('#email').fill('demo.user@example.com');
    await newWindow.locator('#password').fill('Playwright@123');
    await newWindow.locator('#login-btn').click();


   // await newWindow.waitForEvent('close');
    await page.bringToFront();

    await expect(page.getByText('Status: Logged In')).toBeVisible();
    await expect(page.getByText('User: demo.user@example.com')).toBeVisible();




})