import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const theme of ['dark', 'light'] as const) {
  test(`homepage passes accessibility checks in ${theme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto('./');

    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(page.locator('h1')).toBeVisible();

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const severe = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious'
    );
    expect(severe).toEqual([]);
  });
}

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

test('command palette closes on single Escape with zero results and restores focus', async ({
  page,
}) => {
  await page.goto('./');
  const trigger = page.getByRole('button', { name: /search portfolio/i });
  await trigger.click();

  const dialog = page.getByRole('dialog', { name: 'Search Portfolio' });
  await expect(dialog).toBeVisible();

  await dialog
    .getByRole('combobox', { name: /search projects, technologies, research, and sections/i })
    .fill('nonexistent-xyz-999');

  const results = dialog.getByRole('listbox', { name: 'Search results' });
  await expect(results.getByText('No matching results', { exact: true })).toBeVisible();
  await expect(dialog.getByRole('status')).toHaveText('No matching results');

  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('keyboard activation of search close button does not navigate', async ({ page }) => {
  await page.goto('./');
  const originalUrl = page.url();

  await page.getByRole('button', { name: /search portfolio/i }).click();
  const dialog = page.getByRole('dialog', { name: 'Search Portfolio' });

  await dialog.getByRole('button', { name: 'Close search dialog' }).focus();
  await page.keyboard.press('Enter');

  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(originalUrl);
});

test('command palette transfers focus cleanly to résumé modal', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /search portfolio/i }).click();

  const searchDialog = page.getByRole('dialog', { name: 'Search Portfolio' });
  await searchDialog
    .getByRole('combobox', { name: /search projects, technologies, research, and sections/i })
    .fill('resume');
  await searchDialog.getByRole('option', { name: /view résumé/i }).click();

  const resumeDialog = page.getByRole('dialog', { name: /anurag podder — résumé/i });
  await expect(searchDialog).not.toBeVisible();
  await expect(resumeDialog).toBeVisible();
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

test('case study TOC updates aria-current and persists section on reload', async ({ page }) => {
  await page.goto('./projects/roadvision-ai/');
  await expect(page.locator('h1')).toContainText('RoadVision AI');

  const toc = page.getByRole('navigation', { name: 'Case study contents' });
  const archLink = toc.getByRole('link', { name: 'Architecture' });
  await archLink.click();

  await expect(archLink).toHaveAttribute('aria-current', 'location');
  await expect(page).toHaveURL(/section=cs-architecture/);

  await page.reload();
  await expect(toc.getByRole('link', { name: 'Architecture' })).toHaveAttribute(
    'aria-current',
    'location'
  );
});

test('static project entry hydrates interactively and navigates cleanly across routes', async ({
  page,
}) => {
  // Static entry -> interactive theme control proves JS mounted (not just prerendered HTML)
  await page.goto('./projects/drishya-ai-labs/');
  await expect(page.locator('h1')).toContainText('Drishya Plant Intelligence');
  await page.getByRole('button', { name: /theme:/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  // Navigate to another project
  await page.getByRole('link', { name: /next:/i }).click();
  await expect(page.locator('h1')).toContainText('RoadVision AI');

  // Return to homepage catalogue
  await page.getByRole('button', { name: /all projects|projects/i }).first().click();
  await expect(page.locator('h1')).toContainText(/reliable AI systems/i);

  // Homepage -> Filtered catalogue -> Project -> Back restores filters, scroll, and focus
  await page.goto('./#catalogue?domain=Android+%26+Desktop&q=Speedometer');
  const search = page.getByRole('searchbox', { name: /search projects/i });
  await expect(search).toHaveValue('Speedometer');

  const speedometerLink = page
    .locator('#catalogue')
    .getByRole('link', { name: 'Speedometer', exact: true });
  await expect(speedometerLink).toBeVisible();
  await speedometerLink.focus();
  const scrollBefore = await page.evaluate(() => window.scrollY);
  await speedometerLink.click();

  await expect(page.locator('h1')).toContainText('Speedometer');
  await page.getByRole('button', { name: /all projects|back/i }).first().click();

  await expect(page.getByRole('searchbox', { name: /search projects/i })).toHaveValue(
    'Speedometer'
  );
  await expect(
    page.locator('#catalogue').getByRole('link', { name: 'Speedometer', exact: true })
  ).toBeFocused();
  const scrollAfter = await page.evaluate(() => window.scrollY);
  expect(Math.abs(scrollAfter - scrollBefore)).toBeLessThan(150);

  // 404 route check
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
  const isInvalid = await page
    .locator('#contact_email')
    .evaluate((el) => !(el as HTMLInputElement).validity.valid);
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

test('LRU cache correctly records hits, misses, eviction, MRU order, and reset', async ({
  page,
}) => {
  await page.goto('./#/projects/aether-weather');
  await expect(page.locator('h1')).toContainText('AETHER');

  const status = page.getByTestId('lru-operation-status');
  const hits = page.getByTestId('lru-cache-hits');
  const misses = page.getByTestId('lru-cache-misses');
  const order = page.getByTestId('lru-cache-order');

  const manipal = page.getByRole('button', { name: 'Manipal, IN', exact: true });
  const delhi = page.getByRole('button', { name: 'New Delhi, IN', exact: true });
  const bengaluru = page.getByRole('button', { name: 'Bengaluru, IN', exact: true });
  const reset = page.getByRole('button', { name: 'Reset Cache', exact: true });

  await manipal.click();
  await expect(status).toHaveText(/^CACHE MISS —/);
  await expect(misses).toHaveText('1');
  await expect(hits).toHaveText('0');
  await expect(order).toHaveText('Manipal, IN');

  await manipal.click();
  await expect(status).toHaveText(/^CACHE HIT —/);
  await expect(hits).toHaveText('1');

  await delhi.click();
  await expect(status).toHaveText(/^CACHE MISS —/);
  await expect(misses).toHaveText('2');
  await expect(order).toHaveText('New Delhi, IN → Manipal, IN');

  // Capacity is 2: inserting Bengaluru evicts LRU (Manipal)
  await bengaluru.click();
  await expect(status).toHaveText(/evicted "Manipal, IN"/);
  await expect(misses).toHaveText('3');
  await expect(order).toHaveText('Bengaluru, IN → New Delhi, IN');

  // Manipal is now a miss again
  await manipal.click();
  await expect(status).toHaveText(/evicted "New Delhi, IN"/);
  await expect(misses).toHaveText('4');

  // Reset clears stats and entries
  await reset.click();
  await expect(hits).toHaveText('0');
  await expect(misses).toHaveText('0');
  await expect(order).toHaveText('(empty)');
});
