import {test,expect, chromium,Browser} from '@playwright/test';

test('New Pages and Tabs', async()=>{

    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);

     const[childpage] =await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button',{name:'New Tab'}).click()
    ]);

    await childpage.waitForLoadState();
    console.log(context.pages().forEach(p=>console.log(p.url())));
    //page.getByText('kiran', hasText:'kiran')
    await childpage.getByText('Advanced Java').waitFor({state:'visible',timeout:6000});

    await childpage.getByText('Advanced Java').click()
   
   // await page.getByRole('button',{name'New Tab'}).click();



})