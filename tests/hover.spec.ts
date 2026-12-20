
import { test, expect } from '@playwright/test';

test('Verify menu using mouse hover', async ({ page }) => {

  // Open menu page
  await page.goto('/menu');

  // Locate Main Item 2
  const mainMenu = page.getByText('Main Item 2', {
    exact: true
  });

  // Perform hover
  await mainMenu.hover();

  // Verify submenu is visible
  await expect(
    page.getByText('SUB SUB LIST »')
  ).toBeVisible();

});
