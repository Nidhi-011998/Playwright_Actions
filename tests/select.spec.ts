
import { test, expect } from '@playwright/test';

test('Select an option from dropdown', async ({ page }) => {

  // Open Select Menu
  await page.goto('/select-menu');

   // Locate React Select dropdown
    const dropdown = page.locator('#react-select-2-input');

    // Click the dropdown
    await dropdown.click();

    // Select the required option
    await page.getByText('Group 1', { exact: true }).click();

    // Verify selected option
    await expect(page.getByText('Group 1', { exact: true }))
        .toBeVisible();

    console.log('Selected option: Group 1');

  // Locate dropdown based on label
  const colorDropdown = page.locator('#oldSelectMenu');

  // Select Purple
  await colorDropdown.selectOption({ label: 'Purple' });

  // Verify selected value
  //await expect(colorDropdown).toHaveValue('purple');
     await expect(colorDropdown.locator('option:checked'))
        .toHaveText('Purple');

  console.log('Selected colour: Purple');

});
