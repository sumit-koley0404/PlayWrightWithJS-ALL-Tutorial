const{test,expect}=require('@playwright/test');

test("Drag and Drop Approch -1",async({page})=>{

    await page.goto("http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html");
    const rome = page.locator("//div[@id='box6']");
    const italy = page.locator("//div[@id='box106']");

    await rome.hover();
    await page.mouse.down();

    await italy.hover();
    await page.mouse.up();

    await page.waitForTimeout(4000);


})

test("Drag and Drop Approch - 2",async({page})=>{
    await page.goto("http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html");
    const rome = page.locator("//div[@id='box6']");
    const italy = page.locator("//div[@id='box106']");
    await rome.dragTo(italy);
    await page.waitForTimeout(4000);
})   