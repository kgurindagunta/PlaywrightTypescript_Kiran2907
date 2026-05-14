import {test,expect,Locator} from "@playwright/test";

test('first base test @smoke', async({ page })=>{

    await page.goto('https://www.flipkart.com/');
    
    await page.waitForTimeout(3000);
    await page.locator(".b3wTlE").click();
    await page.reload();
    await page.waitForTimeout(5000);
    const search = page.locator("//form//input[@name='q']")
    await search.click();
    await search.fill("samsung S26")
  //  await page.waitForTimeout(2000);


    const autoSuggestions = await page.locator("ul[class='af02b8'] li")
    console.log("auto suggestions count:", await autoSuggestions.count());

    for(let i=0;i< await autoSuggestions.count(); i++){
        const autoSuggestion = autoSuggestions.nth(i);
        console.log("auto suggestion:", (await autoSuggestion.innerText()).trim());
    }

   // console.log(autoSuggestions);
})


test('auto suggest google dropdown @smoke', async({ page })=>{

    await page.goto('https://www.google.com/');
   // await expect(page.locator('#main-layout')).toBeVisible({ timeout: 60000 });
    await page.locator("[name='q']").waitFor({state: 'visible',timeout: 6000});
    //await expect(page.locator("input[name='q']")).toBeEnabled({ timeout: 60000 });
    await page.locator("[name='q']").fill("playwright");
    //await page.waitForTimeout(2000);
    await page.locator("ul[class='G43f7e'] li").first().waitFor({state: 'visible',timeout: 6000});
    //await expect(page.locator("ul[class='G43f7e'] li")).toBeVisible({ timeout: 6000 });
    const autosuggestions = await page.locator("ul[class='G43f7e'] li")
    //await page.waitForTimeout
    console.log("auto suggestions count:", await autosuggestions.count());
    
    for(let i=0;i< await autosuggestions.count(); i++){
        const autosuggestion = autosuggestions.nth(i);
        console.log("auto suggestion:", (await autosuggestion.innerText()).trim());
    }
})

test.only('drpdown orangehrm', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator("input[name='username']").fill("Admin");
    await page.locator("input[name='password']").fill("admin123");
    await page.locator("button[type='submit']").click();
    await page.waitForTimeout(5000);
    await page.locator("//span[text()='PIM']").click();
    await page.waitForTimeout(3000);


    await page.locator("//label[text()='Job Title']//parent::div//following-sibling::div//*[text()='-- Select --']").click();

    const drpdownvalues = await page.locator("[role='option']").allInnerTexts();
    const dropdown = await page.locator("[role='option']").all();
    console.log("dropdown values count:", drpdownvalues.length);
    
    for(let value of drpdownvalues){
        console.log("dropdown value:", value.trim());
    }

    for(let drpdown of dropdown){
        if((await drpdown.innerText()).trim() === "QA Lead"){
            await drpdown.click();
            break;
        }   
    } 

    await page.waitForTimeout(3000);

})