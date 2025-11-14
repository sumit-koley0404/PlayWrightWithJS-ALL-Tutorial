const {test,expect}=require('@playwright/test');
test("E2EAutomation",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client");
    const userName = page.locator("//div[@class='form-group']/child::input");
    const passWord = page.locator("//div[@class='form-group mb-4']/child::input");
    const logIn = page.locator("//input[@type='submit']");
    page.on('response',Response=>{
        console.log(Response.url(),Response.status());
    })
    page.on('request',Request=>{
        console.log(Request.url(),Request.headers(),Request.method());
    })
    await userName.fill("sumitkoley727@gmail.com");
    await passWord.fill("Sumit@123");
    await logIn.click();
    await page.waitForLoadState('networkidle');
    const titles = await page.locator("//div[@class='card-body']").allTextContents();
    console.log(titles);

})