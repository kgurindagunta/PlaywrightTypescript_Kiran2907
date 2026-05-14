import { test, expect, Locator } from '@playwright/test';


test('first base test @smoke', async({ page })=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //await page.getByRole('link', { name: 'Get started' }).click();

    const paginationPages = await page.locator("//*[@id='pagination']/li")
    const pagerows = await paginationPages.count(); 
    const rows = await page.locator("//table[@id='productTable']/tbody/tr");


    for(let i=0;i< pagerows; i++){
        const pages = paginationPages.nth(i);
        await pages.click();
        await page.waitForTimeout(2000);

        for(let i=0; i< await rows.count(); i++){
        const row = rows.nth(i);
        await row.locator("//td/input").click();
    }

    }

    

})

test.only('checkboxes complex @smoke', async({ page })=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const labelCheckbox:string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const checkboxlocators:Locator[] =
    labelCheckbox.map(label=>{
        return page.getByLabel(label);
    })

    console.log(checkboxlocators.length);

    // for(let i=0; i< checkboxlocators.length; i++){

    //     if(!await checkboxlocators[i].isChecked()){
    //        await checkboxlocators[i].click();
    //        await expect(checkboxlocators[i]).toBeChecked();
    //     }
        
    // }

    for(let checkbox of checkboxlocators){

        if(!await checkbox.isChecked()){  
             await checkbox.click();
           await expect(checkbox).toBeChecked();  

        }
    }

    await page.waitForTimeout(2000);

})