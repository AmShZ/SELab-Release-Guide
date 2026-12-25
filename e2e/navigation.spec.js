import {test,expect} from '@playwright/test';
test('navigate all three chapters',async({page})=>{
  await page.goto('http://localhost:4173/SELab-Release-Guide/');
  for(const [name,heading] of [['Verify','Catch a change'],['Publish','Build once'],['Recover','Verify the data']]){
    await page.getByRole('link',{name,exact:true}).click();
    await expect(page.locator('h1')).toContainText(heading);
    await expect(page.locator('article')).toHaveCount(2);
  }
});
