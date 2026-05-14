import {test,expect} from '@playwright/test';

test('DatePicker', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator("[id='datepicker']").click();

    const datePicker = await page.locator(".ui-datepicker-calendar tbody  tr td a").all();

    const month = await page.locator(".ui-datepicker-month")
    const year = await page.locator(".ui-datepicker-year")

    const requiredMonnth = "July";
    const requiredYear = "2028";

    while(true){
        const monthText = await month.innerText();
        const yearText = await year.innerText();
        if(monthText === requiredMonnth && yearText === requiredYear){
            break;
        }
        else{
            await page.locator("a[data-handler='next']").click();
        }
    }

    await datePicker[28].click();

    await page.waitForTimeout(5000);
})