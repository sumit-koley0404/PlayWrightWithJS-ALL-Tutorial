const{test,expect}=require("@playwright/test");
test("Double Click",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForLoadState('networkidle');
    const btn = page.locator("//button[text()='Copy Text']");
    const txt2 = page.locator("//input[@id='field2']");
    await btn.dblclick();
    await expect(txt2).toHaveValue("Hello World!");
    await page.waitForTimeout(4000);

})