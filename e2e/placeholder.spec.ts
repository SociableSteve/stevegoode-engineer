import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('coming soon page is accessible and draft routes are unavailable', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Coming soon.',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow',
  );
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  for (const path of [
    '/guidance/improving-delivery/',
    '/thinking/velocity-is-not-effectiveness/',
    '/resources/project-health/',
    '/tools/delivery-flow/',
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
  }
});
