const{test,expect}=require('@playwright/test');

test("keyBoard Actions",async({page})=>{
    await page.goto("https://gotranscript.com/text-compare");
    await page.waitForLoadState('networkidle');
    const txt1 = page.locator("//textarea[@name='text1']");
   // await page.locator(txt1).waitFor({state:'visible',timeout:10000});
    const text2 = page.locator("//textarea[@name='text2']");
    //write on the txt1 
    await txt1.fill("This is Automation testing");
    //Press Control + A to select all the text from txt1 field
    await page.keyboard.press("Control+A");
    //Press Control + C to copy the Alltext
    await page.keyboard.press("Control+C");
    //Press TAB key to switch to the txt2 from txt1
    await page.keyboard.down("Tab");
    //Paste all selected text to txt2 
    await page.keyboard.press("Control+V");
    await page.waitForTimeout(4000); 
}) 