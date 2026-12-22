import {test, expect} from '@playwright/test';

test('dialog alerts', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?');

    const sampleAlert = page.getByTestId('btn-simple-alert');

    page.once('dialog', async(dialog)=>{
        expect(dialog.type()).toBe('alert');

        expect(dialog.message()).toBe("I am an alert box!");

        await dialog.accept();
    })

    await sampleAlert.click();

    await expect(page.getByTestId('alert-result')).toHaveText('Alert accepted.');

    await page.waitForTimeout(5000);
})