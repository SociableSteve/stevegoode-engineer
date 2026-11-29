import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { getSite } from '../src/site';

const config: { domain: string } = JSON.parse(
  readFileSync(new URL('../site.json', import.meta.url), 'utf8').replace(
    /^\uFEFF/,
    '',
  ),
);

test('placeholder is accessible, responsive and not indexed before launch', async ({
  page,
}) => {
  const site = getSite(config.domain);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Coming soon.',
  );
  await expect(page.getByRole('main')).toContainText(site.description);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${site.url}/`,
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow',
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
