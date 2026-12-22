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

    //ConfirmationAlert
    const ConfirmAlert = page.getByTestId('btn-confirm-alert');
    page.once('dialog', async(dialog)=>{
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe("Press a button!");
        await dialog.dismiss();
    })

    await ConfirmAlert.click();
    await expect(page.getByTestId('confirm-result')).toHaveText('You pressed Cancel!');


    //Prompt Alert
    const promptAlert = page.getByTestId('btn-prompt-alert');
    page.once('dialog', async(dialog) =>{

        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toBe('Please enter your name:');
        await dialog.accept('Deepak');
    })

    await promptAlert.click();
    await expect(page.getByTestId('prompt-result')).toHaveText('Hello Deepak! How are you today?');

    await page.waitForTimeout(5000);
})