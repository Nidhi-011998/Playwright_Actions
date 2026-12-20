
import { test, expect } from '@playwright/test';

test('Student registration form - Fill, Check and Click', async ({ page }) => {

  // Open application
  await page.goto('/automation-practice-form');

  // FILL ACTION
  await page.locator('#firstName').fill('Nidhi');

  await page.locator('#lastName').fill('A');

  await page.locator('#userEmail').fill('nidhia.test@gmail.com');
  //await page.locator('#userNumber').fill('9845992611');
  await page.locator('#currentAddress').fill('Bangalore, Karnataka');

  // CHECK ACTION - Gender
  await page.locator('#gender-radio-1').check({ force: true });

  // CHECK ACTION - Hobbies
  await page.locator('#hobbies-checkbox-1').check({ force: true });

  // Verify selections
  await expect(page.locator('#gender-radio-1')).toBeChecked();

  await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();

  // CLICK ACTION - Submit
  await page.locator('#submit').click();

 // Verify successful submission
  await expect(
    page.getByText('Thanks for submitting the form')
  ).toBeVisible();

});
