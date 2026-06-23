import { test, expect } from '@playwright/test';

test('Google title verification', async ({ page }) => {

    await page.goto('https://www.google.com');

    await expect(page).toHaveTitle(/Google/);

});