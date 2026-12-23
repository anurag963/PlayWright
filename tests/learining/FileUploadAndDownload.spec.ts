import { test, expect, Locator } from '@playwright/test';
import path from 'path';
import * as fs from 'fs';


//const URL = 'https://the-internet.herokuapp.com/upload'; 
const URL = 'https://app.thetestingacademy.com/playwright/widgets/upload-download';

test.beforeEach(async ({ page }) => {
   await page.goto(URL, { waitUntil: 'domcontentloaded' });
   console.log('url loaded')
});

test("File Download", async ({ page }) => {
   const [staticDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('download-static').click()
   ]);

   await staticDownload.saveAs('./Download/' + staticDownload.suggestedFilename())
})


test.only("File Uplaod", async ({ page }) => {
   //await page.goto('https://app.thetestingacademy.com/playwright/widgets/upload-download');

   //const filePath = path.join(__dirname + '/testData/', 'testdata.txt');
   const filePath = path.join('./testData/', 'testdata.txt');
   console.log(filePath);

   await page.locator("#single-upload").setInputFiles(filePath);
   //await page.getByRole("button", { name: "Upload" }).click();
   await expect(page.locator('.preview-item')).toContainText('testdata.txt');

})

test.only("Multiple Files Uplaod", async ({ page }) => {
   //await page.goto('https://app.thetestingacademy.com/playwright/widgets/upload-download');
   //const filePath = path.join(__dirname + '/testData/', 'testdata.txt');
   const filePath1 = path.join('./testData/', 'testdata.txt');
   const filePath2 = path.join('./testData/', 'testdata2.txt');
   console.log(filePath1);

   await page.locator("#multi-upload").setInputFiles(
      [filePath1,
         filePath2]
   );
   //await page.getByRole("button", { name: "Upload" }).click();
   await expect(page.locator('.preview-item')).toHaveCount(2);

   const previews = page.locator('.preview-item');
   console.log(await previews.nth(0).innerText())

   await expect(previews.nth(0)).toContainText('testdata.txt');
   await expect(previews.nth(1)).toContainText('testdata2.txt');
})

test.only("All Files Uplaod", async ({ page }) => {
   //await page.goto('https://app.thetestingacademy.com/playwright/widgets/upload-download');
   //const filePath = path.join(__dirname + '/testData/', 'testdata.txt');


   const folderPath = path.resolve('testData/upload');

   const files = fs.readdirSync(folderPath)
      .map(file => path.join(folderPath, file))
      .filter(file => fs.statSync(file).isFile())


   await page.locator("#multi-upload").setInputFiles(files);
   //await page.getByRole("button", { name: "Upload" }).click();
   await expect(page.locator('.preview-item')).toHaveCount(2);

   const previews = page.locator('.preview-item');
   console.log(await previews.nth(0).innerText())

   await expect(previews.nth(0)).toContainText('testdata.txt');
   await expect(previews.nth(1)).toContainText('testdata2.txt');
})


