import {test,expect,Page, chromium, Browser} from '@playwright/test';
import {LoginPage} from './LoginPage';
import {LogoutPage} from './LogoutPage';

test('POM test', async({page})=>{

    const loginPage = new LoginPage(page);
    const logoutPage = new LogoutPage(page);

    await loginPage.goto();
    await loginPage.login("Admin","admin123");
    await logoutPage.logout();
    await page.waitForTimeout(5000);

})