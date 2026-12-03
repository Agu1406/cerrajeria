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

test.describe('Hubs smoke', () => {
  test('home: H1 premium, FAQ visible alineada y axe', async ({ page }) => {
    await page.goto('/');
    await acceptCookies(page);

    const h1 = page.locator('.barrio-premium-hero-copy h1');
    await expect(h1).toContainText(/Cerrajero urgente/i);
    await expect(page.locator('.barrio-premium-page')).toBeVisible();

    const faqSummary = page.locator('.faq-item summary');
    await expect(faqSummary).toHaveCount(5);
    await expect(faqSummary.nth(3)).toContainText(/bombín|cilindro/i);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter((v) =>
      ['critical', 'serious'].includes(v.impact ?? '')
    );
    expect(serious, serious.map((v) => `${v.id}: ${v.help}`).join('\n')).toEqual([]);
  });

  test('hub urgente: breadcrumb, FAQ, form hero móvil/desktop y axe', async ({ page }) => {
    await page.goto('/cerrajero-urgente-24h');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Cerrajero urgente 24h/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('link', { name: /servicios de cerrajería/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Getafe/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Zonas prioritarias del sur' })).toBeVisible();

    const heroForm = page.locator('.barrio-premium-hero-form');
    await expect(heroForm).toBeAttached();
    await expect(heroForm).toBeHidden();

    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(heroForm).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter((v) =>
      ['critical', 'serious'].includes(v.impact ?? '')
    );
    expect(serious, serious.map((v) => `${v.id}: ${v.help}`).join('\n')).toEqual([]);
  });
});
