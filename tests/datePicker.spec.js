const{test,expect} = require('@playwright/test');

test('Date Picker Test Hard coded',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.fill("//input[@id='datepicker']", "12/25/2023");
    await page.waitForTimeout(4000);
})

test('Date Picker Test Dynamic',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    //initialize month, year, date
    const month = "December";
    const year = "2025";
    const date = "28";

    //click on date picker input box
    await page.click("//input[@id='datepicker']");

    //loop until we get the correct month and year
    while(true){
        const currentMonth = await page.locator(".ui-datepicker-month").textContent();
        const currentYear = await page.locator(".ui-datepicker-year").textContent();

        if(currentMonth === month && currentYear === year){
            break;
        }
        else{
            await page.click(".ui-datepicker-next");
    }
//click on the date dynamically using textContent
    const dates = await page.$$(".ui-state-default");
    for(let dt of dates){
        if(await dt.textContent()===date){
            await dt.click();
            break;
        }
    }

    await page.waitForTimeout(4000);
}})

test.only('Date Picker Test Dynamic - Simplified',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.route("**/*.{png,jpg,jpeg}",route=>route.abort());
    page.route("**/*.css",route=>route.abort());
    //initialize month, year, date
    const month = "December";
    const year = "2025";
    const date = "28";

    //click on date picker input box
    await page.click("//input[@id='datepicker']");

    //loop until we get the correct month and year
    while(true){
        const currentMonth = await page.locator(".ui-datepicker-month").textContent();
        const currentYear = await page.locator(".ui-datepicker-year").textContent();
        if(currentMonth === month && currentYear === year){
            break;
        }
        await page.click(".ui-datepicker-next");
    }
    //click on the date
    //a[@class='ui-state-default'][text()='25']
    await page.click(`//a[@class='ui-state-default'][text()=${date}]`);
    await page.waitForTimeout(4000);
});