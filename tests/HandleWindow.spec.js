const{expect,test,chromium}=require('@playwright/test');

test("Handle Windows / Pages",async()=>{

    //Browser -> Context -> Pages
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    const allPages = context.pages();
    console.log("all pages:",allPages.length);

    await page1.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page1).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    await page2.goto("https://rahulshettyacademy.com/documents-request");
    await expect(page2).toHaveTitle("RS Academy");
})

test("Handle Multiple Window/Pages",async()=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page1).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    
    const pagePromise = context.waitForEvent('page');
    await page1.locator("//a[@class='blinkingText']").click();      
    const newPage =await pagePromise; 
    await expect(newPage).toHaveTitle("RS Academy");

    await page1.waitForTimeout(3000);
    await newPage.waitForTimeout(3000);
    await browser.close();
})