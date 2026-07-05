import { test, expect } from '@playwright/test';

test("first one",async({page})=>{
  await page.goto("https://automationexercise.com/login")
  //await page.waitForTimeout(5000)
  await page.getByRole("textbox",{name:"Email address"}).first().fill("ragav@gmail.com")
//  await page.waitForTimeout(2000)
  await page.getByRole("textbox",{name:"password"}).fill("password")
  //await page.waitForTimeout(2000)
  await page.getByRole("button",{name:"login"}).click()
  const isvisbiled =  await page.getByText("Your email or password is incorrect!").isVisible()

  console.log(isvisbiled)
  await page.waitForTimeout(2000)
 expect(isvisbiled).toBeTruthy();
});

test("second one",async({page})=>{
  await page.goto("https://practicetestautomation.com/practice-test-login/")
  //await page.waitForTimeout(3000)
  await page.getByRole("textbox",{name:"username"}).fill("student")
  //await page.waitForTimeout(2000)
  await page.getByRole("textbox",{name:"password"}).fill("second")
  //await page.waitForTimeout(2000)
  await page.getByRole("button",{name:"submit"}).click()
  await page.waitForTimeout(5000)
})