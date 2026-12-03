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

test.describe('Servicios smoke', () => {
  test('hub: H1, breadcrumb, FAQ, form hero móvil/desktop y axe', async ({ page }) => {
    await page.goto('/servicios');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Servicios de cerrajería/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('link', { name: /apertura de puertas/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /cerrajero urgente 24h por barrios/i })).toBeVisible();

    const faqItems = page.locator('.faq-item summary');
    await expect(faqItems).toHaveCount(4);

    const heroForm = page.locator('.barrio-premium-hero-form');
    await expect(heroForm).toBeAttached();
    await expect(heroForm).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(heroForm).toBeVisible();

    await expectNoSeriousAxe(page);
  });

  test('ficha core apertura: breadcrumb, FAQ, enlaces y axe', async ({ page }) => {
    await page.goto('/servicios/apertura-puertas');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Apertura de puertas/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('link', { name: /cambio de cerradura/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Getafe/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Ver todos los servicios/i })).toBeVisible();

    const faqItems = page.locator('.faq-item summary');
    await expect(faqItems).toHaveCount(4);

    await expectNoSeriousAxe(page);
  });

  test('ficha promovida Ds apertura-vehiculos: FAQ, sin noindex, axe', async ({ page }) => {
    await page.goto('/servicios/apertura-vehiculos');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Apertura de vehículos/i);
    await expect(page.getByRole('heading', { name: 'Apertura de coches sin romper cristales' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('link', { name: /duplicado de llaves de coche/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Getafe/i }).first()).toBeVisible();

    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

    const faqItems = page.locator('.faq-item summary');
    await expect(faqItems).toHaveCount(4);

    const faqLd = page.locator('script[type="application/ld+json"]');
    const ldTexts = await faqLd.allTextContents();
    expect(ldTexts.some((t) => t.includes('FAQPage'))).toBeTruthy();

    await expectNoSeriousAxe(page);
  });
});
