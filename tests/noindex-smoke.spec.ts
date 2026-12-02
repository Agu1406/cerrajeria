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

async function expectNoSeriousAxe(page: import('@playwright/test').Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const serious = results.violations.filter((v) =>
    ['critical', 'serious'].includes(v.impact ?? '')
  );
  expect(serious, serious.map((v) => `${v.id}: ${v.help}`).join('\n')).toEqual([]);
}

async function expectNoFaqPageSchema(page: import('@playwright/test').Page) {
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  const hasFaq = scripts.some((raw) => {
    try {
      const data = JSON.parse(raw) as { '@type'?: string };
      return data['@type'] === 'FAQPage';
    } catch {
      return /"@type"\s*:\s*"FAQPage"/.test(raw);
    }
  });
  expect(hasFaq, 'FAQPage schema must stay off on noindex barrios').toBe(false);
}

test.describe('Noindex barrios smoke', () => {
  test('urgente noindex: robots, H1, sin FAQ schema, axe', async ({ page }) => {
    await page.goto('/cerrajero-urgente-24h/alcorcon');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    await expect(page.locator('h1')).toContainText(/Alcorcón/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expectNoFaqPageSchema(page);
    await expectNoSeriousAxe(page);
  });

  test('duplicado noindex: robots, H1, sin FAQ schema, axe', async ({ page }) => {
    await page.goto('/duplicado-llaves-coche/usera');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    await expect(page.locator('h1')).toContainText(/Usera/i);
    await expectNoFaqPageSchema(page);
    await expectNoSeriousAxe(page);
  });

  test('antiokupas noindex: robots, H1, sin FAQ schema, axe', async ({ page }) => {
    await page.goto('/puertas-antiokupas/retiro');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    await expect(page.locator('h1')).toContainText(/Retiro/i);
    await expectNoFaqPageSchema(page);
    await expectNoSeriousAxe(page);
  });

  test('control Getafe urgente: sin noindex', async ({ page }) => {
    await page.goto('/cerrajero-urgente-24h/getafe');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('h1')).toContainText(/Getafe/i);
  });

  test('sitemap: prioritario sí, noindex no', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.ok()).toBeTruthy();
    const xml = await res.text();
    expect(xml).toContain('/cerrajero-urgente-24h/getafe');
    expect(xml).not.toContain('/cerrajero-urgente-24h/alcorcon');
    expect(xml).not.toContain('/duplicado-llaves-coche/usera');
    expect(xml).not.toContain('/puertas-antiokupas/retiro');
  });
});
