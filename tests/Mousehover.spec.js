const{test,expect} = require("@playwright/test");
test("Mouse Hover Action",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(6000);
    const signIn = page.locator("//span[text()='Hello, sign in']");
    await signIn.hover();
    await page.waitForTimeout(3000);
})