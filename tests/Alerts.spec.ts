import{test,expect}from'@playwright/test';



test('Alerts',async({page})=>{
    
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.waitForTimeout(5000);
    await page.click("//*[text()='Click for JS Alert']");
    await page.waitForTimeout(5000);
     await page.on('dialog',async dialog=>{
        expect(dialog.message()).toBe('I am a JS Alert');
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
    });

    await page.waitForTimeout(5000);
});


test('Dialog 2', async({page})=>{
     await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.waitForTimeout(5000);
    await page.on('dialog', dialog=>{
        expect(dialog.message()).toBe('I am a JS Confirm');
        expect(dialog.type()).toBe('confirm');
        //dialog.accept();
        dialog.dismiss();
    })
    //await page.waitForTimeout(5000);
     await page.click("//*[text()='Click for JS Confirm']");



})


test.only('Dialog 3', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.waitForTimeout(5000);
    await page.on('dialog', dialog=>{
        expect(dialog.message()).toBe('I am a JS prompt');
        expect(dialog.type()).toBe('prompt');
        dialog.accept("Kiran Gurindagunta");
        //dialog.dismiss();
    })
    //await page.waitForTimeout(5000);
    await page.click("//*[text()='Click for JS Prompt']");



})