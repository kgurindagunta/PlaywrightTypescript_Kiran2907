import {test, expect} from '@playwright/test';

test('Browser user state test', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

})