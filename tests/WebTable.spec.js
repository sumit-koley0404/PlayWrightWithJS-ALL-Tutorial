const{test,expect}=require('@playwright/test');

test('Dynamic Web Table',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const table = page.locator("//table[@id='productTable']");
    const columns = table.locator("thead tr th");
    const rows = table.locator("tbody tr");
    console.log("columns count:"+await columns.count());
    expect(await columns.count()).toBe(4);
    console.log("rows count:"+await rows.count());
    expect(await rows.count()).toBe(5);
})

/*test.only('Static Web Table',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
   // const table = page.locator("//table[@id='productTable']");
    const columns = page.locator("//table[@id='productTable']//thead/tr/th");
    const rows = page.locator("//table[@id='productTable']//tbody/tr");
    const columnsCount =await columns.count();
    const rowsCount = await rows.count();
 const value = page.locator("//table[@name='BookTable']//tr[5]//td[1]");
    console.log("value of 5th row and 1st column is:"+await value.innerText());
    expect(await value.innerText()).toBe("Master In Selenium");

})*/
 