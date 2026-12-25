import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const CHAMBERI = '/cerrajero-urgente-24h/chamberi';

test.describe('Chamberí premium smoke', () => {
  test('H1, hero flush sticky, form oculto, indexable', async ({ page }) => {
    await page.goto(CHAMBERI);
    await page.evaluate(() => {
      try {
        localStorage.setItem('cookie-consent', 'accepted');
      } catch {
        /* ignore */
      }
    });
    await page.reload();

    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

    const h1 = page.locator('.barrio-premium-hero-copy h1');
    await expect(h1).toHaveText('Cerrajero urgente en Chamberí, 24 horas');

    const form = page.locator('.barrio-premium-hero-form');
    await expect(form).toBeHidden();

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

    await expect(page.getByRole('link', { name: /Leer el caso en el blog/i })).toBeVisible();
    await expect(page.getByText(/14 a 24 minutos/i).first()).toBeVisible();
    await expect(page.getByText(/10 a 20 minutos/i)).toHaveCount(0);
  });

  test('axe sin violaciones críticas en Chamberí', async ({ page }) => {
    await page.goto(CHAMBERI);
    await page.evaluate(() => {
      try {
        localStorage.setItem('cookie-consent', 'accepted');
      } catch {
        /* ignore */
      }
    });
    await page.reload();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const serious = results.violations.filter((v) =>
      ['critical', 'serious'].includes(v.impact ?? '')
    );
    expect(
      serious,
      serious.map((v) => `${v.id}: ${v.help}`).join('\n')
    ).toEqual([]);
  });
});
