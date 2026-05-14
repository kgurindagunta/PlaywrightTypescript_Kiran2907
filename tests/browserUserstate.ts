import {test, expect,Browser, chromium} from '@playwright/test';


async function loadLoginState() {

    const Browser = await chromium.launch();
    const context = await Browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator("[name='username']").waitFor({state:'visible',timeout:30000});
    await page.locator("[name='username']").fill('Admin');
    await page.locator("[name='password']").fill('admin123');
    await page.locator("[type='submit']").click();
    await context.storageState({path:'./playwright/.auth/user.json'});
    
}

export default loadLoginState;