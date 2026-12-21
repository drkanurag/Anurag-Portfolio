import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('homepage renders and passes serious/critical axe checks in dark and light themes', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('h1')).toBeVisible();

  const darkResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const darkSevere = darkResults.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious'
  );
  expect(darkSevere).toEqual([]);

  // Switch system -> light via theme button
  await page.getByRole('button', { name: /theme:/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  const lightResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const lightSevere = lightResults.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious'
  );
  expect(lightSevere).toEqual([]);
});

test('restores filters from a shared catalogue URL and persists across reload', async ({
  page,
}) => {
  await page.goto('./#catalogue?domain=Android+%26+Desktop&q=Speedometer&sort=recent');

  const search = page.getByRole('searchbox', { name: /search projects/i });
  await expect(search).toHaveValue('Speedometer');
  await expect(page.getByRole('combobox', { name: /sort projects/i })).toHaveValue('recent');

  await page.reload();
  await expect(search).toHaveValue('Speedometer');
  await expect(page.getByRole('combobox', { name: /sort projects/i })).toHaveValue('recent');
});

test('skip link preserves case-study route and moves focus to main content', async ({ page }) => {
  await page.goto('./#/projects/roadvision-ai');
  await expect(page.locator('h1')).toContainText('RoadVision AI');

  await page.getByRole('link', { name: 'Skip to main content' }).focus();
  await page.keyboard.press('Enter');

  await expect(page).toHaveURL(/.*#\/projects\/roadvision-ai$/);
  await expect(page.locator('#main-content')).toBeFocused();
});

test('command palette closes on single Escape even with zero search results', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /search portfolio/i }).click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await page
    .getByRole('combobox', { name: /search projects, technologies, research, and sections/i })
    .fill('nonexistent-xyz-999');
  await expect(page.getByText('No matching results')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

test('catalogue handles zero results and clears all filters atomically', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('searchbox', { name: /search projects/i }).fill('nonexistent-project-xyz');
  await expect(page.getByText('No matching projects')).toBeVisible();
  await page.getByRole('button', { name: /clear all filters/i }).first().click();
  await expect(page.getByText('No matching projects')).not.toBeVisible();
});

for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
  test(`no horizontal overflow or clipped header controls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('./');
    const metrics = await page.evaluate(() => {
      const header = document.querySelector('header');
      const headerRect = header ? header.getBoundingClientRect() : null;
      const clipped = [];
      if (header && headerRect) {
        const controls = header.querySelectorAll('a, button');
        for (const el of controls) {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.right > headerRect.right + 1 || rect.left < headerRect.left - 1) {
            clipped.push(el.textContent?.trim() || el.getAttribute('aria-label') || 'control');
          }
        }
      }
      return {
        scroll: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
        clipped,
      };
    });
    expect(metrics.scroll).toBeLessThanOrEqual(metrics.viewport);
    expect(metrics.clipped).toEqual([]);
  });
}

test('case study navigation, static entry page, mobile header, and 404 route', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./#/projects/roadvision-ai');
  await expect(page.locator('h1')).toContainText('RoadVision AI');

  // Verify static prerendered entry page also loads cleanly
  await page.goto('./projects/drishya-ai-labs/');
  await expect(page.locator('h1')).toContainText('Drishya Plant Intelligence');

  await page.goto('./#/projects/does-not-exist');
  await expect(page.getByText('Project page not found')).toBeVisible();
});

test('contact form rejects malformed email without calling endpoint', async ({ page }) => {
  let called = false;
  await page.route('https://formspree.io/**', async (route) => {
    called = true;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });

  await page.goto('./');
  await page.fill('#contact_name', 'Recruiter Test');
  await page.fill('#contact_email', 'not-an-email');
  await page.fill('#contact_message', 'Testing malformed email handling.');
  await page.getByRole('button', { name: /send message/i }).click();

  expect(called).toBe(false);
  const isInvalid = await page.locator('#contact_email').evaluate((el) => !(el as HTMLInputElement).validity.valid);
  expect(isInvalid).toBe(true);
});

test('contact form submits cleanly with mocked network response', async ({ page }) => {
  await page.route('https://formspree.io/**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });

  await page.goto('./');
  await page.fill('#contact_name', 'Recruiter Test');
  await page.fill('#contact_email', 'recruiter@example.com');
  await page.fill('#contact_message', 'Hello Anurag, testing the contact flow.');
  await page.getByRole('button', { name: /send message/i }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Thank you' })).toBeVisible();
});

test('interactive LRU cache lab tracks real hits and misses', async ({ page }) => {
  await page.goto('./#/projects/aether-weather');
  await expect(page.locator('h1')).toContainText('AETHER');
  await page.getByRole('button', { name: 'Manipal, IN' }).click();
  await expect(page.getByText(/CACHE MISS/i)).toBeVisible();
  await page.getByRole('button', { name: 'Manipal, IN' }).click();
  await expect(page.getByText(/CACHE HIT/i)).toBeVisible();
});
