import { test, expect } from '@playwright/test';

test.describe('Admin Dashboard', () => {
    test('should render Dashboard with sidebar navigation', async ({ page }) => {
        await page.goto('/');

        // Should have title
        await expect(page).toHaveTitle(/Vitrio Admin/);

        // Sidebar should be visible on desktop
        const sidebar = page.locator('aside');
        await expect(sidebar).toBeVisible();

        // Should render brand name
        const brandName = sidebar.getByText('Vitrio');
        await expect(brandName).toBeVisible();

        // Should have navigation links
        const navLinks = [
            'Dashboard',
            'Produtos',
            'Coleções',
            'Categorias',
            'Sincronização',
        ];
        for (const label of navLinks) {
            await expect(sidebar.getByText(label)).toBeVisible();
        }
    });

    test('should render KPI cards on dashboard', async ({ page }) => {
        await page.goto('/');

        // Check that the dashboard heading exists
        const heading = page.getByRole('heading', { name: 'Dashboard' });
        await expect(heading).toBeVisible();

        // Check KPI labels exist (using first() to avoid strict mode for repeated text)
        await expect(page.getByText('Produtos Ativos').first()).toBeVisible();
        await expect(page.getByText('Cliques (7d)').first()).toBeVisible();
        await expect(page.getByText('Sync Jobs').first()).toBeVisible();
    });
});

test.describe('Admin — Products Page', () => {
    test('should navigate to products page', async ({ page }) => {
        await page.goto('/');
        await page.click('a[href="/produtos"]');
        await page.waitForURL('/produtos');

        const heading = page.getByRole('heading', { name: /Produtos/i });
        await expect(heading).toBeVisible();
    });

    test('should render products table', async ({ page }) => {
        await page.goto('/produtos');

        // Should have a table
        const table = page.locator('table');
        await expect(table).toBeVisible();

        // Should have column headers (using th elements to avoid ambiguity)
        const headers = table.locator('thead th');
        await expect(headers.first()).toBeVisible();
    });
});

test.describe('Admin — Collections Page', () => {
    test('should navigate to collections page', async ({ page }) => {
        await page.goto('/');
        await page.click('a[href="/colecoes"]');
        await page.waitForURL('/colecoes');

        const heading = page.getByRole('heading', { name: /Coleções/i });
        await expect(heading).toBeVisible();
    });
});

test.describe('Admin — Categories Page', () => {
    test('should navigate to categories page', async ({ page }) => {
        await page.goto('/');
        await page.click('a[href="/categorias"]');
        await page.waitForURL('/categorias');

        const heading = page.getByRole('heading', { name: /Categorias/i });
        await expect(heading).toBeVisible();
    });
});

test.describe('Admin — Sync Jobs Page', () => {
    test('should navigate to sync page', async ({ page }) => {
        await page.goto('/');
        await page.click('a[href="/sync"]');
        await page.waitForURL('/sync');

        const heading = page.getByRole('heading', { name: /Sincronização/i });
        await expect(heading).toBeVisible();

        // Should have sync jobs table
        const table = page.locator('table');
        await expect(table).toBeVisible();
    });
});
