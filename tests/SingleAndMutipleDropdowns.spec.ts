import { test, expect, Locator } from "@playwright/test";

test("dropdowns Single @smoke", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const singleDropdown = await page.locator("#country");

  // await singleDropdown.selectOption("Australia");
  //await singleDropdown.selectOption({ value: "france" });
   //await singleDropdown.selectOption({label:"India"})
   await singleDropdown.selectOption({index:5})

   const drpdownvalueLocators: Locator[] = await singleDropdown.locator("option").all();



console.log(drpdownvalueLocators.length);
console.log("dropdwonvalues:",drpdownvalueLocators)

let dropdownvalues:string[] = [];

// for(let i=0; i< drpdownvalueLocators.length; i++){
//     const dropdownvalue = await drpdownvalueLocators[i].innerText;
//     dropdownvalues.push(dropdownvalue);
// }

for(let dropdownvalue of drpdownvalueLocators){
    const option = await dropdownvalue.getAttribute("value");
    console.log("optionvalue:", option);
    dropdownvalues.push((await dropdownvalue.innerText()).trim());
}
    console.log("dropdownvalues:", dropdownvalues);
   
        

  await page.waitForTimeout(2000);
});


test.only("dropdowns Multiple @smoke", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/"); 
  
  const colors = await page.locator("#colors")
    //await colors.selectOption(["Red", "Blue", "Green"]);
    await colors.selectOption([{label:"Yellow"},{label:"Red"},{index:6}])
    await page.waitForTimeout(2000);

    const allColors = await colors.locator("option").all()

    console.log("all colors:", allColors);

    const Colors:string[] = [];
    
    for(let color of allColors){
        const colorName = await color.innerText();
        Colors.push(colorName);
    }

    expect(Colors).toContain("Yellow");
    expect(Colors).toContain("Red");
    expect(Colors).toContain("Green");

    const originalColors = [...Colors];
    const sortedColors = [...originalColors].sort();
    
    console.log("sorted colors:", sortedColors);

    console.log("colors:", originalColors);




})