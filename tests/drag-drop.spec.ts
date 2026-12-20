
import { test, expect } from '@playwright/test';

test('Verify drag and drop functionality', async ({ page }) => {

  // Open Droppable page
  await page.goto('/droppable');

  // Locate source element
  const source = page.locator('#draggable');

  // Locate destination element
  const target = page
    .getByRole('tabpanel', { name: 'Simple' })
    .locator('div#droppable');

  // Perform drag and drop
  await source.dragTo(target);

  // Verify successful drop
  await expect(target).toContainText('Drop Here');

});
