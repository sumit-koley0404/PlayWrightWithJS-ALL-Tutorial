const{test,expect}=require('@playwright/test');
test("visual Testing",async({page})=>{

    await page.goto("https://www.programiz.com/javascript/online-compiler/");
    await page.waitForLoadState("networkidle")
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})