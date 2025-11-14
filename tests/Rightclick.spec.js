const {test,expect}=require("@playwright/test");

test("Right Click",async({page})=>{
    await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html");
    const button = page.locator("//span[text()='right click me']");
    await button.click({'button':"right"});
    await page.waitForTimeout(4000);
})