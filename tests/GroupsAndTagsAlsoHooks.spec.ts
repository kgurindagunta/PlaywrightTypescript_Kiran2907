import {test, expect,Page, chromium, Browser} from '@playwright/test';
// test.describe('Groups',()=>{

//     test('Test 1 @sanity', async({page})=>{
//       console.log("Test 1");
//     })

//     test('Test 2 @regression', async({page})=>{
//         console.log("Test 2");
//     })

//     test('Test 3 @smoke', async({page})=>{
//         console.log("Test 3");
//     })
// })
let browser:Browser ;
let page:Page ; 

test.beforeAll('before all hook', async()=>{
    browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    page = await context.newPage();
    console.log("Before all hook");
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
})
test.beforeEach('before each hook', async()=>{
    console.log("Before each hook");
    await page.locator("[name='username']").waitFor({state:'visible',timeout:30000});
    await page.locator("[name='username']").fill("Admin");
    await page.locator("[name='password']").fill("admin123");
    await page.locator("[type='submit']").click();
})

test.afterEach('after each hook', async()=>{
    console.log("After each hook");
    await page.locator(".oxd-userdropdown-img").click();
    await page.getByText("Logout").click();
    //page.locator("//span[text()='Admin']//parent::a").click();
   // page.getByLabel("Username").fill("Kiran Gurindagunta");
})

test('Test 1 @sanity', async()=>{
  console.log("Test 1");
  await page.locator("//span[text()='Admin']//parent::a").waitFor({state:'visible',timeout:30000});
  await page.locator("//span[text()='Admin']//parent::a").click();
  await page.locator("//label[text()='Username']//parent::div//following-sibling::div/input").fill("Kiran Gurindagunta");
})

// test('Test 2 @regression', async({page})=>{
//     console.log("Test 2");
// })  