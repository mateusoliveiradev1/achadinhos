import { test, expect } from '@playwright/test';

test.describe('Storefront Critical Paths', () => {
    test('should render the homepage with featured products grid', async ({ page }) => {
        // Navigate to local dev server
        await page.goto('/');

        // Check title rendering correctly
        await expect(page).toHaveTitle(/Vitrio/);

        // Check header
        const mainHeading = page.getByRole('heading', { name: 'Vitrio' });
        await expect(mainHeading).toBeVisible();

        // Check that Destaques section exists
        const destaquesHeading = page.getByRole('heading', { name: 'Destaques' });
        await expect(destaquesHeading).toBeVisible();

        // Check main layout rendering
        const mainSection = page.locator('main');
        await expect(mainSection).toBeVisible();
    });
});
