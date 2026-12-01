const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.route('https://commons.edutictac.es/**', route => route.abort());
});

test('portada i Link enllacen a la guia de paquets', async ({ page }) => {
  await page.goto('/index.html?lang=es');
  await page.locator('[data-lang="es"]').click();
  const card = page.locator('a[href="repositoris.html"]');
  await expect(card).toContainText('Repositorio de paquetes');
  await card.click();
  await expect(page.locator('h1')).toHaveText('Repositorio de paquetes EduTicTac');
  await page.goto('/edutictac-link.html');
  await expect(page.locator('a[href="repositoris.html"]')).toBeVisible();
  await page.goto('/instala-commons.html');
  await expect(page.locator('a[href="repositoris.html"]')).toBeVisible();
});

test('idiomes, còpia i instruccions de sistemes', async ({ page }) => {
  await page.goto('/repositoris.html?lang=va');
  await expect(page.locator('h1')).toHaveText('Repositori de paquets EduTicTac');
  await expect(page.locator('[data-r="nobleText"]')).toContainText('No l’actives en LliureX 23');
  await page.locator('[data-lang="es"]').click();
  await expect(page.locator('h1')).toHaveText('Repositorio de paquetes EduTicTac');
  await expect(page.locator('[data-r="educast"]')).toContainText('redes de confianza');
  await expect(page.locator('#install-educast')).toHaveText('sudo apt install educast');
  await expect(page.locator('a[href="https://git.edutictac.es/Edutictac/EduCast"]')).toBeVisible();
  await expect(page.locator('#setup-command')).toContainText('stable main');
  await expect(page.locator('#noble-command')).toContainText('zowi-noble main');
  await expect(page.locator('#install-zowi')).toHaveText('sudo apt install zowi-desktop');
  await page.locator('[data-lang="ca"]').click();
  await expect(page.locator('[data-r="updates"]')).toHaveText('Actualitzacions i versions preliminars');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.locator('[data-copy="install-zowi"]').click();
  await expect(page.locator('[data-copy="install-zowi"]')).toHaveText('Copiat');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('sudo apt install zowi-desktop');
});
