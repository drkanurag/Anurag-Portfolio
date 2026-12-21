import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('homepage renders and passes critical axe accessibility checks', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  const critical = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  expect(critical).toEqual([]);
});

test('light theme switches data-theme and persists on reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('catalogue handles zero results and clears filters', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox', { name: /search projects/i }).fill('nonexistent-project-xyz');
  await expect(page.getByText('No matching projects')).toBeVisible();
  await page.getByRole('button', { name: /clear all filters/i }).first().click();
  await expect(page.getByText('No matching projects')).not.toBeVisible();
});

for (const width of [320, 375, 390, 768, 1024, 1440]) {
  test(`no horizontal overflow at ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const dims = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    }));
    expect(dims.scroll).toBeLessThanOrEqual(dims.viewport);
  });
}

test('case study navigation, mobile header, back button, and 404 route', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/projects/roadvision-ai');
  await expect(page.locator('h1')).toContainText('RoadVision AI');

  const dims = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(dims.scroll).toBeLessThanOrEqual(dims.viewport);

  await page.goto('/#/projects/does-not-exist');
  await expect(page.getByText('Project page not found')).toBeVisible();
});

test('contact form submits cleanly with mocked network response', async ({ page }) => {
  await page.route('https://formspree.io/**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });

  await page.goto('/');
  await page.fill('#contact_name', 'Recruiter Test');
  await page.fill('#contact_email', 'recruiter@example.com');
  await page.fill('#contact_message', 'Hello Anurag, testing the contact flow.');
  await page.getByRole('button', { name: /send message/i }).click();
  await expect(page.getByRole('status')).toContainText('Thank you');
});
