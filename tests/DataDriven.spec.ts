import {test,expect,Page, chromium, Browser} from '@playwright/test';

const credsUtils:{testName:string,username:string,password:string}[] = require('../testData/creds.json');


const creds = [
    {
        "testName":"Valid login",
        "username":"Admin",
        "password":"admin123"
    },
    {
        "testName":"Invalid login",
        "username":"Admin",
        "password":"admin1234"
    }

]

// creds.forEach(cred=>{
// test('Datadriven  '+cred.testName, async({page})=>{

//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     await page.locator("[name='username']").waitFor({state:'visible',timeout:30000});
//     await page.locator("[name='username']").fill(cred.username);
//     await page.locator("[name='password']").fill(cred.password);
//     await page.locator("[type='submit']").click();
//     await page.locator(".oxd-userdropdown-img").click();
//     await page.getByText("Logout").click();
//     await page.waitForTimeout(5000);
// })
// })


credsUtils.forEach(cred=>{
test('Datadriven  '+cred.testName, async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator("[name='username']").waitFor({state:'visible',timeout:30000});
    await page.locator("[name='username']").fill(cred.username);
    await page.locator("[name='password']").fill(cred.password);
    await page.locator("[type='submit']").click();
    await page.locator(".oxd-userdropdown-img").click();
    await page.getByText("Logout").click();
    await page.waitForTimeout(5000);
})
})

