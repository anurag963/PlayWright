import { test, expect, Locator } from '@playwright/test';


test("Keyboard actions 1", async ({ page }) => {
/*      await page.goto("https://keycode.info");

   await page.keyboard.press('A');

    const a:string= await page.getByTestId('top-area-key-code').innerText();

    expect(a).toEqual('65') */



    
    await page.keyboard.press('Ctrl+A');
   await page.screenshot({ path: 'O.png' });


})
