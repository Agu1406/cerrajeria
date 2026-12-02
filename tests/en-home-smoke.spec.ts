import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptCookies(page: import('@playwright/test').Page) {
  await page.evaluate(() => {
    try {
      localStorage.setItem('cookie-consent', 'accepted');
    } catch {
      /* ignore */
    }
  });
  await page.reload();
}

test.describe('EN home smoke', () => {
  test('/en: H1, FAQ, hreflang, sin noindex, axe', async ({ page }) => {
    await page.goto('/en');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Emergency locksmith|Locksmith/i);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

    const faqSummary = page.locator('.faq-item summary');
    await expect(faqSummary).toHaveCount(5);
    await expect(faqSummary.first()).toContainText(/arrive|How long/i);

    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      'href',
      /\/en\/?$/
    );
    await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute(
      'href',
      /\/$/
    );
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      'href',
      /\/$/
    );

    await expect(
      page.getByRole('link', { name: /^Getafe$/i }).or(page.locator('a[href="/cerrajero-urgente-24h/getafe"]')).first()
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter((v) =>
      ['critical', 'serious'].includes(v.impact ?? '')
    );
    expect(serious, serious.map((v) => `${v.id}: ${v.help}`).join('\n')).toEqual([]);
  });
});
