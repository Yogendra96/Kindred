import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { name: 'small-mobile', width: 375, height: 812 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 900 },
];

const ROUTES = ['/', '/jobs', '/veggregator', '/rescues', '/twin', '/launchpad', '/auth'];

for (const vp of VIEWPORTS) {
  test.describe(`Responsive layout @ ${vp.name} (${vp.width}x${vp.height})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const route of ROUTES) {
      test(`${route} loads with zero horizontal overflow`, async ({ page }) => {
        const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
        expect(res?.status()).toBe(200);
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth;
        });
        expect(overflow).toBe(false);
      });
    }
  });
}

test('URL-synced search filters work on /jobs', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/jobs');
  const search = page.getByLabel('Search cruelty-free jobs');
  await search.fill('Sanctuary');
  await expect(page).toHaveURL(/q=Sanctuary/);
  await expect(page.getByText('Catskill Animal Sanctuary')).toBeVisible();
});
