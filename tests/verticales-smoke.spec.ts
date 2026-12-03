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

test.describe('Verticales smoke', () => {
  test('hub duplicado: H1, breadcrumb, FAQ, form hero móvil/desktop y axe', async ({ page }) => {
    await page.goto('/duplicado-llaves-coche');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Duplicado de llaves de coche/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Zonas prioritarias del sur' })).toBeVisible();
    await expect(page.getByRole('link', { name: /ficha de Getafe/i }).first()).toBeVisible();

    const faqItems = page.locator('.faq-item summary');
    await expect(faqItems).toHaveCount(4);

    const heroForm = page.locator('.barrio-premium-hero-form');
    await expect(heroForm).toBeAttached();
    await expect(heroForm).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(heroForm).toBeVisible();

    await expectNoSeriousAxe(page);
  });

  test('hub antiokupas: H1, breadcrumb, FAQ y axe', async ({ page }) => {
    await page.goto('/puertas-antiokupas');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Puertas antiokupas/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Zonas prioritarias del sur' })).toBeVisible();

    const faqItems = page.locator('.faq-item summary');
    await expect(faqItems).toHaveCount(4);

    await expectNoSeriousAxe(page);
  });

  test('Getafe duplicado: breadcrumb, FAQ y axe', async ({ page }) => {
    await page.goto('/duplicado-llaves-coche/getafe');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Getafe/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('link', { name: /cerrajero 24h en Getafe/i })).toBeVisible();

    const faqItemsDup = page.locator('.faq-item summary');
    await expect(faqItemsDup).toHaveCount(4);

    await expectNoSeriousAxe(page);
  });

  test('Getafe antiokupas: breadcrumb, FAQ y axe', async ({ page }) => {
    await page.goto('/puertas-antiokupas/getafe');
    await acceptCookies(page);

    await expect(page.locator('h1')).toContainText(/Getafe/i);
    await expect(page.getByLabel('Miga de pan')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();
    await expect(page.getByRole('link', { name: /cerrajero 24h en Getafe/i })).toBeVisible();

    const faqItemsAnti = page.locator('.faq-item summary');
    await expect(faqItemsAnti).toHaveCount(4);

    await expectNoSeriousAxe(page);
  });
});
