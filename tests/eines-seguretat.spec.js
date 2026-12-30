// Seguretat i privacitat de les eines que tracten llistats d'alumnat:
//   - cap dada del fitxer ix del navegador (PDF a llista d'alumnat i QR Local),
//   - un PDF preparat no executa JavaScript (CVE-2024-4367),
//   - el CSV generat per QR Local no permet injecció de fórmules,
//   - la Content-Security-Policy no es vulnera amb l'ús normal.
// Dades fictícies: cap llistat real. Commons es simula caigut (route abort) perquè
// les eines no depenen de cap servidor per a funcionar.
const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const FIX = path.join(__dirname, 'fixtures');
const COMMONS = 'commons.edutictac.es';
// Testimonis únics presents dins de cada fitxer: si apareixen en una petició, és
// que l'eina ha enviat contingut del fitxer fora del navegador.
const PDF_TOKEN = 'Anna Garcia Lopez';
const CSV_TOKEN = 'Segon QR';
const XLSX_TOKEN = 'Tercer QR';

// Registra totes les peticions (host i cos) i avorta Commons per a provar les eines soles.
async function instrument(page) {
  const log = [];
  page.on('request', (r) => log.push({ url: r.url(), host: new URL(r.url()).hostname, method: r.method(), post: r.postData() || '' }));
  await page.route(`https://${COMMONS}/**`, (route) => route.abort());
  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(`${e.violatedDirective} ${e.blockedURI}`));
  });
  return log;
}

// Cap petició a un host extern (fora del portal i de Commons) ni cap que porte el
// testimoni del fitxer. Commons (xip de compte) es permet perquè mai rep dades del fitxer.
function assertNoDataLeaves(log, token) {
  const allowed = (h) => h === '127.0.0.1' || h === 'localhost' || h === COMMONS;
  const external = log.filter((r) => !allowed(r.host));
  expect(external, `peticions a hosts externs: ${JSON.stringify(external)}`).toEqual([]);
  const leaked = log.filter((r) => r.url.includes(encodeURIComponent(token)) || r.url.includes(token) || r.post.includes(token));
  expect(leaked, `peticions amb dades del fitxer: ${JSON.stringify(leaked)}`).toEqual([]);
}

test.describe('PDF a llista d\'alumnat', () => {
  test('extrau els noms localment, sense cap petició externa amb dades del fitxer', async ({ page }) => {
    const log = await instrument(page);
    await page.goto('/eines/pdf-a-llista-alumnat/index.html');
    await page.setInputFiles('#pdfFile', path.join(FIX, 'roster.pdf'));
    await page.waitForFunction(() => document.querySelector('#names').value.includes('Garcia'));
    const names = await page.locator('#names').inputValue();
    expect(names).toContain('Anna Garcia Lopez');
    expect(names).toContain('Pau Martinez Ruiz');
    expect(names).toContain('Laia Soler Vidal');
    assertNoDataLeaves(log, PDF_TOKEN);
    expect(await page.evaluate(() => window.__csp)).toEqual([]);
  });

  test('un PDF preparat (CVE-2024-4367) no executa JavaScript amb l\'eina', async ({ page }) => {
    await instrument(page);
    await page.goto('/eines/pdf-a-llista-alumnat/index.html');
    await page.setInputFiles('#pdfFile', path.join(FIX, 'cve-2024-4367.pdf'));
    await page.waitForFunction(() => document.querySelector('#status').textContent.trim().length > 0);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => window.__cvePdfExecuted)).toBeUndefined();
  });

  test('isEvalSupported:false evita l\'execució fins i tot si es dibuixa la pàgina', async ({ page }) => {
    await instrument(page);
    // Pàgina sense CSP (la portada) per a aïllar l'efecte de la bandera de pdf.js:
    // en la pàgina de l'eina, la CSP ja bloqueja eval i amagaria si la bandera funciona.
    await page.goto('/index.html');
    await page.addScriptTag({ url: '/eines/pdf-a-llista-alumnat/vendor/pdf.min.js' });
    const data = [...fs.readFileSync(path.join(FIX, 'cve-2024-4367.pdf'))];
    const render = async (opts) => page.evaluate(async ({ data, opts }) => {
      delete window.__cvePdfExecuted;
      pdfjsLib.GlobalWorkerOptions.workerSrc = '/eines/pdf-a-llista-alumnat/vendor/pdf.worker.min.js';
      const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(data), ...opts }).promise;
      const pageOne = await pdf.getPage(1);
      const canvas = document.createElement('canvas');
      canvas.width = 300; canvas.height = 200;
      await pageOne.render({ canvasContext: canvas.getContext('2d'), viewport: pageOne.getViewport({ scale: 1 }) }).promise;
      return window.__cvePdfExecuted === 1;
    }, { data, opts });
    // Amb la mitigació de l'eina: no s'executa.
    expect(await render({ isEvalSupported: false })).toBe(false);
    // Sense la mitigació el PDF sí que executaria: confirma que el fitxer segueix sent una prova vàlida.
    expect(await render({})).toBe(true);
  });
});

test.describe('QR Local', () => {
  test('genera un lot des de CSV sense cap petició externa amb dades del fitxer', async ({ page }) => {
    const log = await instrument(page);
    await page.goto('/eines/qr-local/index.html');
    await page.click('.tab[data-tab="batch"]');
    await page.setInputFiles('#batchFile', path.join(FIX, 'qr-batch.csv'));
    await expect(page.locator('#batchInfo')).toContainText('2 filas');
    await expect(page.locator('#contentCol option')).toHaveText(['url', 'nombre']);
    await page.selectOption('#contentCol', 'url');
    const download = page.waitForEvent('download');
    await page.click('#generateBatch');
    await (await download).cancel?.();
    await expect(page.locator('#batchStatus')).toContainText('Lote terminado');
    assertNoDataLeaves(log, CSV_TOKEN);
    expect(await page.evaluate(() => window.__csp)).toEqual([]);
  });

  test('llig un XLSX i mostra les columnes', async ({ page }) => {
    const log = await instrument(page);
    await page.goto('/eines/qr-local/index.html');
    await page.setInputFiles('#batchFile', path.join(FIX, 'qr-batch.xlsx'));
    await expect(page.locator('#batchInfo')).toContainText('2 filas');
    await expect(page.locator('#contentCol option')).toHaveText(['url', 'nombre']);
    assertNoDataLeaves(log, XLSX_TOKEN);
  });

  test('el CSV generat neutralitza la injecció de fórmules', async ({ page }) => {
    await page.goto('/eines/qr-local/index.html');
    const out = await page.evaluate(() => [
      csvEscape('=1+1'),
      csvEscape('+1+1'),
      csvEscape('-2+3'),
      csvEscape('@SUM(A1)'),
      csvEscape('https://exemple.cat'),
      // Amb cometa i coma: s'ha d'anteposar l'apòstrof dins de l'embolcall CSV.
      csvEscape('=HYPERLINK("http://mal",1)'),
    ]);
    expect(out[0]).toBe("'=1+1");
    expect(out[1]).toBe("'+1+1");
    expect(out[2]).toBe("'-2+3");
    expect(out[3]).toBe("'@SUM(A1)");
    expect(out[4]).toBe('https://exemple.cat');
    expect(out[5]).toBe('"\'=HYPERLINK(""http://mal"",1)"');
  });

  test('la pàgina no fa cap petició de xarxa en carregar', async ({ page }) => {
    const log = await instrument(page);
    await page.goto('/eines/qr-local/index.html');
    await page.waitForLoadState('networkidle');
    const external = log.filter((r) => r.host !== '127.0.0.1' && r.host !== 'localhost');
    expect(external).toEqual([]);
    expect(await page.evaluate(() => window.__csp)).toEqual([]);
  });
});

test('la pàgina amb noms d\'alumnat no carrega codi de fora i manté idioma i tema', async ({ page }) => {
  const outside = [];
  page.on('request', (request) => {
    if (/^https?:/.test(request.url()) && !request.url().startsWith('http://127.0.0.1:')) outside.push(request.url());
  });
  await page.goto('/eines/pdf-a-llista-alumnat/index.html?lang=ca');
  await page.locator('[data-lang="es"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-lang-code', 'es');
  await expect(page.locator('[data-theme-cycle]')).toBeVisible();
  await expect(page.locator('.fallback-home')).toBeVisible();
  expect(outside).toEqual([]);
});
