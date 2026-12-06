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
const site = getSite(config.domain);

async function checkPage(page: import('@playwright/test').Page, path: string) {
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    site.url + path,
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
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
}

test('the reader can move from systemic thinking through guidance to a working tool', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Building effective engineering organisations.',
  );
  await expect(page.locator('a[href="https://stevegoode.ai/"]')).toBeVisible();
  await checkPage(page, '/');
  await page
    .getByRole('link', {
      name: 'Engineering velocity is not engineering effectiveness',
      exact: true,
    })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Engineering velocity is not engineering effectiveness',
  );
  await checkPage(page, '/thinking/velocity-is-not-effectiveness/');
  await page.getByRole('link', { name: 'Apply this thinking' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Improving engineering delivery as a system',
  );
  await checkPage(page, '/guidance/improving-delivery/');
  await page.getByRole('link', { name: 'Explore your own evidence' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Delivery flow explorer',
  );
  await checkPage(page, '/tools/delivery-flow/');
  await page.locator('#active-work').fill('40');
  await page.locator('#active-review').fill('20');
  await page.locator('#wait-review').fill('30');
  await page.locator('#wait-other').fill('20');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.getByRole('status')).toHaveText(
    'Total: 110 min. Active: 60 min. Waiting: 50 min (45.45%).',
  );
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(page.getByRole('status')).toContainText(
    'Enter your observations',
  );
  await page.getByRole('link', { name: 'Return to the guidance' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Improving engineering delivery as a system',
  );
});

test('supporting resource remains accessible without leading the homepage', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .getByRole('link', {
      name: 'Engineering project health checklist',
      exact: true,
    })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Engineering project health checklist',
  );
  await checkPage(page, '/resources/project-health/');
  await page.getByRole('link', { name: 'Return to the guidance' }).click();
  await expect(page).toHaveURL(/\/guidance\/improving-delivery\/$/);
});

test('topic navigation presents only existing reading destinations', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page
      .locator('#start-here')
      .getByRole('link', { name: 'Read the perspective' }),
  ).toHaveAttribute('href', '/thinking/velocity-is-not-effectiveness/');
  await page.getByRole('link', { name: 'Topics', exact: true }).click();
  await expect(page).toHaveURL(/\/#topics$/);
  const topics = page.locator('#topics');
  await expect(topics.getByRole('link')).toHaveCount(2);
  await expect(
    topics.getByRole('link', { name: 'Delivery effectiveness' }),
  ).toHaveAttribute('href', '/guidance/improving-delivery/');
  await expect(
    topics.getByRole('link', { name: 'Engineering practices' }),
  ).toHaveAttribute('href', '/resources/project-health/');
  await expect(topics.getByText('Planned', { exact: true })).toHaveCount(2);
  await page.getByRole('link', { name: 'Contributions', exact: true }).click();
  await expect(page).toHaveURL(/\/#contributions$/);
});

test('appearance can be changed and persists across navigation', async ({
  page,
}) => {
  await page.goto('/');
  const appearance = page.getByLabel('Appearance');
  await appearance.selectOption('dark');
  await expect(page.locator('.sg-theme')).toHaveAttribute(
    'data-appearance',
    'dark',
  );
  await page.getByRole('link', { name: 'Read the perspective' }).click();
  await expect(page.locator('.sg-theme')).toHaveAttribute(
    'data-appearance',
    'dark',
  );
  await expect(page.getByLabel('Appearance')).toHaveValue('dark');
  await page.getByLabel('Appearance').selectOption('light');
  await expect(page.locator('.sg-theme')).toHaveAttribute(
    'data-appearance',
    'light',
  );
  await page.getByLabel('Appearance').selectOption('system');
  await expect(page.locator('.sg-theme')).toHaveAttribute(
    'data-appearance',
    'system',
  );
});
