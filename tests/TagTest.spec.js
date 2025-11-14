const{test,expect,chromium}= require('@playwright/test');

test('test1@sanity',async({page})=>{
console.log("This is test 1");
})
test('test2@sanity',async({page})=>{
    console.log("This is test 2");
})
test('test3@sanity@reg',async({page})=>{
    console.log("This is test 3");
})
test('test4@reg',async({page})=>{
    console.log("This is test 4");
})
test('test5@reg',async({page})=>{
    console.log("This is test 5");
    //
let str ="1a2b3c";
let nStr="";
for(let i = 0;i<str.length;i=i+2)
{
    let char = str[i+1];
    let count = parseInt(str[i]);
    for(let j =0;j<count;j++)
    {
        nStr+=char;
    }
}
console.log(nStr);
})

