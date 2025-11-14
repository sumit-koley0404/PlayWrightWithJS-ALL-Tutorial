const{test,expect}=require("@playwright/test");

test("Handle Frames - Frame Object",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    const allFrames = page.frames();
    console.log("Number of Frames:",allFrames.length);

    //Approach 1 : frame object : Using Name or Url 
    const frameUrl= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
    const frame1Txtbx = frameUrl.locator("//input[@name='mytext1']");
    await frame1Txtbx.fill("hello This is Sumit");
    await page.waitForTimeout(3000);


})
test("Handle Frame - Frame Locator",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    //Approach 2 : frame Locator
    const frame1 = page.frameLocator("//frame[@src='frame_1.html']");
    const frame1Txtbx = frame1.locator("//input[@name='mytext1']");
    await frame1Txtbx.fill("This is Sumit koley");
    await page.waitForTimeout(4000);  
})

test.only('Nested frame',async({page})=>{
    //Approach 3 : Nested frame
    //Goto URL
    await page.goto('https://ui.vision/demo/webtest/frames/');
    //switch to frame3 or parent frame
    const frame3 =  page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});
    const  frame3Txtbx= frame3.locator("//input[@name='mytext3']");
    await frame3Txtbx.fill("hello");
    //switch to child frame inside frame3
    //put all child frames in a variable
    const childFrame = frame3.childFrames();
    //iterate through each frame
    for(let frame of childFrame){
        //get url of each frame
        const childFrameUrl = frame.url();
        //check if it is the required frame with url
        if(childFrameUrl.includes('docs.google.com')){
            //perform operation on that frame's element
     await frame.locator("//div[@id='i6']//div[@class='AB7Lab Id5V1']").click();
      break;
        }
    }
    //await childFrame[0].locator("//div[@id='i6']//div[@class='AB7Lab Id5V1']").click();
    await page.waitForTimeout(4000);
    })