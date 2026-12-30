import {test, expect} from '@playwright/test';

test('Keyboard Action', async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html?#');

    const departmentSelector = page.getByTestId('keyboard-department-selector');
    await departmentSelector.click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('keyboard-selected-department')).toHaveText('DevOps');

    await page.getByTestId('keyboard-secret-input').pressSequentially('PLAYWRIGHT');

    const sourceText = page.getByTestId('keyboard-copy-source');
    await sourceText.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');

    const destination = page.getByTestId('keyboard-copy-destination');
    await destination.click();
    await page.keyboard.press('Control+V');

    await page.getByTestId('keyboard-summary-button').click();

    await expect(page.locator('#keyboard-summary-department')).toHaveText('DevOps');
    await expect(page.locator('#keyboard-summary-secret')).toHaveText('PLAYWRIGHT');
    await expect(page.locator('#keyboard-summary-copy')).toHaveText('Success');


    await page.waitForTimeout(10000);



})