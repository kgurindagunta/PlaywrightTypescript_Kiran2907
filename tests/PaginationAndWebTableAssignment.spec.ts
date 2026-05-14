import { test, expect, Locator } from "@playwright/test";

test("pagination", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(5000);
    const pagination = await page.locator("#productTable tbody tr");
    //#productTable tbody tr:nth-child(1) td
    await page.locator("#pagination li").first().waitFor({ state: "visible", timeout: 6000 });
    const paginationPages = await page.locator("#pagination li");

    for (let i = 0; i < (await paginationPages.count()); i++) {
        paginationPages.nth(i).click();

        for (let k = 0; k < (await pagination.count()); k++) {
            const rowValues = await pagination.nth(k).locator("td");
            const td = await rowValues.count();
            for (let j = 0; j < td; j++) {
                if (j === td - 1) {
                    await rowValues.nth(j).locator("input").click();
                }
                else{
                const value = await rowValues.nth(j).innerText();
                console.log("value:", value.trim());
                }
            }
        }
        //await page.waitForTimeout(5000);
        //const rowValues = pagination.nth(i).locator("td")

        // await pagination.nth(i).locator("td").nth(i).innerText()
    }

    await page.waitForTimeout(5000);

});

test.only('WebTable Ticket booking', async({page})=>{

    await page.goto('https://blazedemo.com/');
    const departure = await page.locator("[name='fromPort'] ")
    const destination = await page.locator("[name='toPort']")
    await departure.selectOption("Boston");
    await destination.selectOption("Berlin");
    await page.locator("input[value='Find Flights']").click();
    await page.waitForTimeout(5000);
    //tbody tr td:nth-child(7)
    const rows = await page.locator("table tbody tr");

    const pricesText = await rows.locator("td", {hasText:'$'}).allInnerTexts();

    const prices = pricesText.map(price => Number(price.trim().replace('$', '')));

    const lowestPrice = prices.sort()[0];

    console.log("prices:", prices);
    console.log("Lowest Price:", lowestPrice);

   // let lowPrice = Number.MAX_VALUE;

    for(let i=0; i< await rows.count(); i++){
        const price = (await rows.nth(i).locator("td").nth(5).innerText()).trim();
        if(price.includes(lowestPrice.toString())){
            await rows.nth(i).locator("td").nth(0).locator("input").click();
            break;
        }
    }
   // console.log("Lowest Price:", lowPrice);


})
