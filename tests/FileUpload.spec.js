const{test,expect}=require('@playwright/test');

test("File Upload",async({page})=>{

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    const fileUpload = page.locator("//input[@id='filesToUpload']")
    await fileUpload.setInputFiles(["C://Users//Sumit//Downloads//Entrepreneurship.pdf","tests\\Files\\Rpt_Viewer.pdf"]);
    await page.waitForTimeout(4000);
})