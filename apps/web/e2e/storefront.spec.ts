import { test, expect } from '@playwright/test';

test.describe('Storefront — CSS & Design System', () => {
    test('should load Tailwind CSS with design tokens applied', async ({ page }) => {
        await page.goto('/');

        // Verify body background uses our design token
        const body = page.locator('body');
        const bgColor = await body.evaluate(el => getComputedStyle(el).backgroundColor);
        // Should NOT be pure white (rgb(255,255,255)) — our surface-muted is a warm stone
        expect(bgColor).not.toBe('rgb(255, 255, 255)');

        // Verify font family includes Inter
        const fontFamily = await body.evaluate(el => getComputedStyle(el).fontFamily);
        expect(fontFamily.toLowerCase()).toContain('inter');
    });

    test('should render product cards with correct grid layout', async ({ page }) => {
        await page.goto('/');

        // Verify we have a 4-column grid on desktop
        const grid = page.locator('.grid');
        await expect(grid).toBeVisible();

        // Should have 8 placeholder cards
        const cards = grid.locator('> div');
        await expect(cards).toHaveCount(8);
    });
});

test.describe('Storefront — Navigation', () => {
    test('should respond with 200 on homepage', async ({ request }) => {
        const response = await request.get('/');
        expect(response.status()).toBe(200);
    });

    test('should return correct content-type headers', async ({ request }) => {
        const response = await request.get('/');
        const contentType = response.headers()['content-type'];
        expect(contentType).toContain('text/html');
    });
});

test.describe('Storefront — SEO Metadata', () => {
    test('should have correct meta tags', async ({ page }) => {
        await page.goto('/');

        // Title
        await expect(page).toHaveTitle(/Vitrio/);

        // Meta description
        const metaDescription = page.locator('meta[name="description"]');
        await expect(metaDescription).toHaveAttribute('content', /curadoria|marketplace|produtos/i);

        // Open Graph
        const ogType = page.locator('meta[property="og:type"]');
        await expect(ogType).toHaveAttribute('content', 'website');

        const ogLocale = page.locator('meta[property="og:locale"]');
        await expect(ogLocale).toHaveAttribute('content', 'pt_BR');
    });

    test('should have robots meta allowing indexing', async ({ page }) => {
        await page.goto('/');
        // Next.js 15 renders robots via meta tags
        const robots = page.locator('meta[name="robots"]');
        if (await robots.count() > 0) {
            const content = await robots.getAttribute('content');
            expect(content).toContain('index');
            expect(content).toContain('follow');
        }
    });
});
