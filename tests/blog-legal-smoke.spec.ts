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

test.describe('Blog + legal smoke', () => {
  test('hub blog: H1, breadcrumb, form hero móvil/desktop y axe', async ({ page }) => {
    await page.goto('/blog');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Casos reales de cerrajería/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('link', { name: /cerrajero urgente en Getafe/i })).toBeVisible();

    const heroForm = page.locator('.barrio-premium-hero-form');
    await expect(heroForm).toBeAttached();
    await expect(heroForm).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(heroForm).toBeVisible();

    await expectNoSeriousAxe(page);
  });

  test('post Getafe: breadcrumb, CTA y axe', async ({ page }) => {
    await page.goto('/blog/caso-real-portal-juan-de-la-cierva-getafe');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Juan de la Cierva|Getafe/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('link', { name: /Volver al blog/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Cerrajero en Getafe 24h/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Llamar ahora/i }).first()).toBeVisible();

    await expectNoSeriousAxe(page);
  });

  test('contacto: breadcrumb, form hero móvil/desktop y axe', async ({ page }) => {
    await page.goto('/contacto');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Contacto/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.locator('#contacto-footer-mensaje')).toBeVisible();
    await expect(page.getByRole('link', { name: /privacidad/i }).first()).toBeVisible();

    const heroForm = page.locator('.barrio-premium-hero-form');
    await expect(heroForm).toBeAttached();
    await expect(heroForm).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(heroForm).toBeVisible();

    await expectNoSeriousAxe(page);
  });

  test('derechos: breadcrumb, form, privacidad y axe', async ({ page }) => {
    await page.goto('/derechos');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Acceso y supresión/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('link', { name: /política de privacidad/i }).first()).toBeVisible();
    await expect(page.getByRole('form').or(page.locator('form'))).toBeVisible();

    await expectNoSeriousAxe(page);
  });
});
