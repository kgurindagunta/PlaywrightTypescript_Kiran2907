import {Page,Locator} from '@playwright/test';

export class LogoutPage{
    readonly page:Page;
    readonly userDropdown: Locator;
    readonly logoutButton: Locator;

    constructor(page:Page){
        this.page = page;
        this.userDropdown = page.locator(".oxd-userdropdown-img");
        this.logoutButton = page.getByText("Logout");
    }

    async logout(){
        await this.userDropdown.waitFor({state:'visible',timeout:30000});
        await this.userDropdown.click();
        await this.logoutButton.click();
    }
}