import { expect, test, type Page } from '@playwright/test';

const viewports = [
  { name: 'compact-zoom-equivalent', width: 320, height: 800 },
  { name: 'small-mobile', width: 360, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'landscape-tablet', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
] as const;

async function inspectOverflow(page: Page) {
  return page.evaluate(() => {
    const clientWidth = document.documentElement.clientWidth;
    const scrollWidth = document.documentElement.scrollWidth;
    const offenders = Array.from(document.querySelectorAll<HTMLElement>('body *'))
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          selector: `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${
            element.classList.length ? `.${Array.from(element.classList).join('.')}` : ''
          }`,
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
        };
      })
      .filter(({ left, right, width }) => left < -1 || right > clientWidth + 1 || width > clientWidth + 1)
      .slice(0, 16);

    return { clientWidth, scrollWidth, offenders };
  });
}

for (const viewport of viewports) {
  for (const colorScheme of ['dark', 'light'] as const) {
    test(`${viewport.name} ${colorScheme} has no horizontal overflow`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await page.addStyleTag({
        content: '*,*::before,*::after{animation:none!important;transition:none!important}',
      });

      const result = await inspectOverflow(page);

      await page.screenshot({
        path: testInfo.outputPath(`${viewport.name}-${colorScheme}.png`),
        fullPage: true,
        animations: 'disabled',
      });

      expect(
        result.scrollWidth,
        `Overflow elements:\n${JSON.stringify(result.offenders, null, 2)}`,
      ).toBeLessThanOrEqual(result.clientWidth);
    });
  }
}

test('skip link is the first keyboard target', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.locator('a[href="#main-content"]');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
});

for (const path of ['/work/prodseal', '/work/veriflow-mcp', '/work/purr-github']) {
  test(`${path} renders without horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();

    const result = await inspectOverflow(page);
    expect(
      result.scrollWidth,
      `Overflow elements:\n${JSON.stringify(result.offenders, null, 2)}`,
    ).toBeLessThanOrEqual(result.clientWidth);
  });
}
