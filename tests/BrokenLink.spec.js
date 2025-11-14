const{test,expect,request} = require('@playwright/test');

test('Broken link Test',async({page})=>{

//go to website
await page.goto("https://testautomationpractice.blogspot.com/");

//store all links in a variable
const links = await page.locator('a').all();
//decleare one blank array for storing broken Link
const brokenLinks = [];

for(let link of links){
//store only hrefs 
const href = link.getAttribute('href');
if(!href) continue;

//create urls from href
const url = new URL(href,page.url()).toString();
const status = (await request.getAttribute()).status();
console.log(`Links${url}->${status}`);
if(status>=400)
{
brokenLinks.push(url);
}
}
console.log(brokenLinks);
expect(brokenLinks).tohaveLength(8);

})