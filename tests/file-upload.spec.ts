
import { test, expect } from '@playwright/test';
import path from 'path';

test('Verify file upload functionality', async ({ page }) => {

  // Open upload page
  await page.goto('/upload-download');

  // Get file path
  const filePath = path.resolve(
    process.cwd(),
    'test-data',
    'sample-upload.txt'
  );

  // Locate file upload element
  const uploadInput = page.locator('#uploadFile');

  // Upload file
  await uploadInput.setInputFiles(filePath);

  // Verify uploaded file name
  await expect(
    page.locator('#uploadedFilePath')
  ).toContainText('sample-upload.txt');

});
