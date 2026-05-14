import {test, expect,Locator} from '@playwright/test';

test('static web tables', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    const rows = await page.locator("table[name='BookTable'] tbody");
    console.log("row count:", await rows.count());

    const headers = await rows.locator("tr:nth-child(1) th").allInnerTexts();

    //print headers
    for(let header of headers){
        console.log("header:", header.trim());
    }

    const authors = await rows.locator("tr td:nth-child(2)").allInnerTexts();

    //authors
    for(let author of authors){
        console.log("author:", author.trim());
    }

    //priceAccumulator

    const prices = await rows.locator("tr td:nth-child(4)").allInnerTexts();

    const totalPrice = prices.reduce((acc,price)=>{
        return acc + Number(price.trim());
    }, 0);

    console.log("total price:", totalPrice);


})

test('dynamic web tables', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator("#taskTable tbody tr td:nth-child(1)").first().waitFor({state: 'visible', timeout: 6000});

    let CPU = "";
    let Names = await page.locator("#taskTable tbody tr td:nth-child(1)").allInnerTexts();

    let index =0;
    for(let i=0; i<Names.length; i++){
        const name = Names[i].trim();
        if(name === "Chrome"){
            index = i;
            break;
    }}

    console.log("index of Chrome:", index);

    let cpu = await page.locator("#taskTable tbody tr:nth-child("+(index +1)+") td", {hasText:"%"}).innerText();
    console.log("CPU value for Chrome:", cpu.trim()); 

    await page.waitForTimeout(5000);   
})

test.only("Dynamic table approach 2", async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    const rows = await page.locator("#taskTable tbody tr").all()

    let CPU = "";
    for(let row of rows){

        const selectedrow = await row.locator(":nth-child(1)");

        const name  = await selectedrow.innerText();
       
        //const rowrequired = await row.locator("#taskTable tbody tr");

        console.log("name:", name.trim());

        if(await name.trim() === "Chrome"){
            
            CPU = await row.locator("td",{hasText:"%"}).innerText();
            console.log("CPU value for Chrome:", CPU.trim());
            break;
        }

    }

    await page.waitForTimeout(5000);

    console.log("CPU value for Chrome:", CPU.trim());
})