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

test.describe('Index gate Fase D', () => {
  test('contacto: NAP con ficha Google Maps real', async ({ page }) => {
    await page.goto('/contacto');
    await acceptCookies(page);

    await expect(page.getByRole('heading', { name: /Dónde estamos/i })).toBeVisible();
    await expect(page.locator('main').getByText(/Calle Progreso/i)).toBeVisible();
    const main = page.locator('main');
    await expect(main.locator('a[href="https://g.page/r/CWnCj2IzvCdyEBM"]')).toBeVisible();
    await expect(main.locator('a[href="https://g.page/r/CWnCj2IzvCdyEBM/review"]')).toBeVisible();
    await expect(main.getByRole('link', { name: /Ver en Google Maps/i })).toBeVisible();
    await expect(main.getByRole('link', { name: /Deja tu reseña/i })).toBeVisible();
    await expect(page.locator('a[href*="maps/search"]')).toHaveCount(0);
    await expectNoSeriousAxe(page);
  });

  test('urgente indexable nuevo: Alcorcón sin noindex + FAQ schema', async ({ page }) => {
    await page.goto('/cerrajero-urgente-24h/alcorcon');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('h1')).toContainText(/Alcorcón/i);

    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    const hasFaq = scripts.some((raw) => {
      try {
        return (JSON.parse(raw) as { '@type'?: string })['@type'] === 'FAQPage';
      } catch {
        return /"@type"\s*:\s*"FAQPage"/.test(raw);
      }
    });
    expect(hasFaq).toBe(true);
    await expectNoSeriousAxe(page);
  });

  test('urgente noindex control: Retiro sigue noindex', async ({ page }) => {
    await page.goto('/cerrajero-urgente-24h/retiro');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    await expect(page.locator('h1')).toContainText(/Retiro/i);
  });

  test('vertical Dv1 indexable: antiokupas Alcorcón sin noindex + FAQ schema', async ({
    page,
  }) => {
    await page.goto('/puertas-antiokupas/alcorcon');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('h1')).toContainText(/Alcorcón/i);

    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    const hasFaq = scripts.some((raw) => {
      try {
        return (JSON.parse(raw) as { '@type'?: string })['@type'] === 'FAQPage';
      } catch {
        return /"@type"\s*:\s*"FAQPage"/.test(raw);
      }
    });
    expect(hasFaq).toBe(true);
    await expectNoSeriousAxe(page);
  });

  test('vertical noindex control: antiokupas Retiro sigue noindex', async ({ page }) => {
    await page.goto('/puertas-antiokupas/retiro');
    await acceptCookies(page);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    await expect(page.locator('h1')).toContainText(/Retiro/i);
  });

  test('sitemap: Alcorcón sí, Retiro no; verticales Dv1 sí', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.ok()).toBeTruthy();
    const xml = await res.text();
    expect(xml).toContain('/cerrajero-urgente-24h/alcorcon');
    expect(xml).toContain('/cerrajero-urgente-24h/getafe');
    expect(xml).not.toContain('/cerrajero-urgente-24h/retiro');
    expect(xml).toContain('/puertas-antiokupas/alcorcon');
    expect(xml).toContain('/duplicado-llaves-coche/torrejon-de-ardoz');
    expect(xml).not.toContain('/puertas-antiokupas/retiro');
  });
});
