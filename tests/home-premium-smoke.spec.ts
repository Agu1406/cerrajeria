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

test.describe('Home premium hub smoke', () => {
  test('marca, hero flush sticky, form oculto, blog y Getafe', async ({ page }) => {
    await page.goto('/');
    await acceptCookies(page);

    await expect(page.locator('.barrio-premium-hero-copy .brand-lockup')).toContainText(
      /Los Cerrajeros Madrid/i
    );
    await expect(page.locator('.barrio-premium-hero-copy h1')).toContainText(/Cerrajero urgente/i);

    const form = page.locator('.barrio-premium-hero-form');
    await expect(form).toBeHidden();

    await expect(page.getByRole('link', { name: /Getafe/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /blog/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Ver todo el blog/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Ver todas en Google/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Deja tu reseña/i }).first()).toBeVisible();
    const ldAll = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ldAll.some((t) => t.includes('g.page/r/CWnCj2IzvCdyEBM'))).toBeTruthy();

    const faqSummary = page.locator('.faq-item summary');
    await expect(faqSummary).toHaveCount(5);

    const ldTexts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ldTexts.some((t) => t.includes('FAQPage'))).toBeTruthy();

    const metrics = await page.evaluate(() => {
      const media = document.querySelector('.barrio-premium-hero-media');
      const sticky = document.querySelector('.sticky-cta');
      if (!(media instanceof HTMLElement) || !(sticky instanceof HTMLElement)) {
        return null;
      }
      const mediaRect = media.getBoundingClientRect();
      const stickyRect = sticky.getBoundingClientRect();
      return {
        gap: Math.round(stickyRect.top - mediaRect.bottom),
        stickyHeight: Math.round(stickyRect.height),
        formDisplay: getComputedStyle(
          document.querySelector('.barrio-premium-hero-form') as HTMLElement
        ).display,
      };
    });

    expect(metrics).not.toBeNull();
    expect(metrics!.formDisplay).toBe('none');
    expect(Math.abs(metrics!.gap)).toBeLessThanOrEqual(2);
    expect(metrics!.stickyHeight).toBeGreaterThanOrEqual(96);
    expect(metrics!.stickyHeight).toBeLessThanOrEqual(120);
  });

  test('axe sin violaciones críticas en home', async ({ page }) => {
    await page.goto('/');
    await acceptCookies(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter((v) =>
      ['critical', 'serious'].includes(v.impact ?? '')
    );
    expect(serious, serious.map((v) => `${v.id}: ${v.help}`).join('\n')).toEqual([]);
  });
});
