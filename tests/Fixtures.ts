import {test as base} from '@playwright/test';
import { LoginPage } from './LoginPage';
import { LogoutPage } from './LogoutPage';

type loginLogoutFixtures = {
    login:LoginPage
    logout:LogoutPage
}

export const test = base.extend<loginLogoutFixtures>({
    login: async({page},use)=>{
        const loginPage = new LoginPage(page);
        await use(loginPage);
        
    },

    logout: async({page},use)=>{
        const logoutPage = new LogoutPage(page);
        await use(logoutPage);

    }
})