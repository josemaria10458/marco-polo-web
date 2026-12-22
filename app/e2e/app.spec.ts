import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

const ROUTES: [string, string, RegExp][] = [
  ['/', 'Inicio', /Marco Polo/],
  ['/quienes-somos', 'Quiénes somos', /Quiénes somos/],
  ['/carta', 'Carta', /Carta/],
  ['/reservas', 'Reservas', /Reservas/],
  ['/contacto', 'Contacto', /Contacto/],
];

const noHScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test.describe('Navegación SPA y footer', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('todas las secciones se abren desde el menú sin recarga completa y con footer común', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => ((window as any).__marker = 'same-document'));
    const nav = page.getByRole('navigation', { name: 'Navegación principal' });

    for (const [path, label, h1] of ROUTES) {
      await nav.getByRole('link', { name: label, exact: true }).click();
      await expect(page).toHaveURL(path === '/' ? /\/$/ : new RegExp(path + '$'));
      await expect(page.getByRole('heading', { level: 1 })).toContainText(h1);
      await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('contentinfo')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toContainText(/© \d{4}/);
    }
    expect(await page.evaluate(() => (window as any).__marker)).toBe('same-document');
  });

  test('el año del copyright es dinámico', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('contentinfo')).toContainText(String(new Date().getFullYear()));
  });

  test('la ruta 404 tiene vista propia, menú y el mismo footer', async ({ page }) => {
    await page.goto('/no-existe');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página no encontrada');
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
  });

  test('escritorio: sidebar persistente que no tapa el contenido y sin botón de menú', async ({ page }) => {
    await page.goto('/');
    const sidebar = page.getByRole('navigation', { name: 'Navegación principal' });
    await expect(sidebar).toBeVisible();
    await expect(page.getByRole('button', { name: /menú/i })).toBeHidden();
    const sb = (await page.locator('#menu-lateral').boundingBox())!;
    const main = (await page.locator('main').boundingBox())!;
    expect(main.x).toBeGreaterThanOrEqual(sb.x + sb.width - 1);
  });
});

test.describe('Menú responsive (drawer)', () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test('abre, bloquea scroll, gestiona foco, cierra con Escape y devuelve el foco', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Abrir menú' });
    await expect(page.getByRole('link', { name: 'Carta', exact: true })).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    const dialog = page.getByRole('dialog', { name: 'Menú principal' });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cerrar menú' }).first()).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');

    // El foco queda atrapado dentro del panel.
    for (let i = 0; i < 8; i++) await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('#menu-lateral'))).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Abrir menú' })).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  });

  test('cierra con el fondo oscuro y al navegar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.mouse.click(380, 400); // fondo oscuro (fuera del panel de 280px)
    await expect(page.getByRole('dialog')).toBeHidden();

    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.getByRole('link', { name: 'Carta', exact: true }).click();
    await expect(page).toHaveURL(/\/carta$/);
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('no hay desbordamiento horizontal en ninguna vista', async ({ page }) => {
    for (const [path] of ROUTES) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      expect(await noHScroll(page), path).toBe(true);
    }
  });
});

test.describe('Tablet y resoluciones habituales', () => {
  for (const w of [320, 768, 1023, 1024, 1440]) {
    test(`sin scroll horizontal a ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      for (const [path] of ROUTES) {
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        expect(await noHScroll(page), `${path} @${w}`).toBe(true);
      }
    });
  }

  test('a 1023px el menú es drawer y a 1024px es persistente', async ({ page }) => {
    await page.setViewportSize({ width: 1023, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Abrir menú' })).toBeVisible();
    await page.setViewportSize({ width: 1024, height: 800 });
    await expect(page.getByRole('button', { name: /menú/i })).toBeHidden();
    await expect(page.getByRole('link', { name: 'Carta', exact: true })).toBeVisible();
  });
});

test.describe('Carta', () => {
  test('muestra la carta real con precios en pesos chilenos y filtra por tipo y categoría', async ({ page }) => {
    await page.goto('/carta');
    await expect(page.getByRole('heading', { level: 2, name: 'Platos fríos' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Carpaccio salmón' })).toBeVisible();
    await expect(page.locator('.dish__price').first()).toContainText(/^\$\d{1,3}(\.\d{3})*$/);
    await expect(page.getByText('€')).toHaveCount(0);
    await expect(page.getByText('$11.500').first()).toBeVisible();

    await page.getByRole('button', { name: 'Barra', exact: true }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'Platos fríos' })).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 2, name: 'Cocktails de autor' })).toBeVisible();

    const dest = page.getByRole('button', { name: 'Destilados' });
    await dest.click();
    await expect(dest).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('heading', { level: 2, name: 'Cocktails de autor' })).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 3, name: 'Pisco', exact: true })).toBeVisible();
  });
});

test.describe('Selector de idioma', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('por defecto español de Chile; cambia a portugués e inglés y lo recuerda', async ({ page }) => {
    await page.goto('/carta');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-CL');
    const group = page.getByRole('group', { name: 'Seleccionar idioma' });
    await expect(group.getByRole('button', { name: 'Español (Chile)' })).toHaveAttribute('aria-pressed', 'true');

    await group.getByRole('button', { name: 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Menu');
    await expect(page.getByRole('heading', { level: 2, name: 'Cold dishes' })).toBeVisible();
    await expect(page).toHaveTitle(/Menu · Marco Polo/);
    await expect(page.getByText('Smoked salmon, capers, parmesan.')).toBeVisible();
    await expect(page.getByText('$11.500').first()).toBeVisible(); // los precios siguen en CLP

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('group', { name: 'Select language' }).getByRole('button', { name: 'Português' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cardápio');
    await expect(page.getByRole('heading', { level: 2, name: 'Pratos frios' })).toBeVisible();
  });

  test('en móvil el selector está dentro del menú', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.getByRole('button', { name: 'Português' }).click();
    await expect(page.getByRole('button', { name: 'Fechar menu' }).first()).toBeVisible();
  });
});

test.describe('Formulario de reservas', () => {
  const futureOpenDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    while (d.getDay() === 1) d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  };

  test('valida obligatorios y anuncia errores', async ({ page }) => {
    await page.goto('/reservas');
    await page.getByRole('button', { name: 'Solicitar mesa' }).click();
    const alert = page.getByRole('alert').filter({ hasText: 'Revisa el formulario' });
    await expect(alert).toBeVisible();
    await expect(alert).toBeFocused();
    await expect(page.locator('#r-name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText('Nombre: este campo es obligatorio.').first()).toBeVisible();
    await expect(page.getByText('Consentimiento: debes aceptar').first()).toBeVisible();
  });

  test('valida correo, fecha pasada, lunes cerrado y límite de comensales', async ({ page }) => {
    await page.goto('/reservas');
    await page.getByLabel(/Correo electrónico/).fill('no-es-correo');
    await page.getByLabel(/Comensales/).fill('99');
    await page.getByLabel(/Fecha/).fill('2020-01-01');
    await page.getByRole('button', { name: 'Solicitar mesa' }).click();
    await expect(page.getByText(/introduce un correo válido/).first()).toBeVisible();
    await expect(page.getByText(/el máximo es 12/).first()).toBeVisible();
    await expect(page.getByText(/fecha pasada/).first()).toBeVisible();

    const d = new Date();
    d.setDate(d.getDate() + 1);
    while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
    await page.getByLabel(/Fecha/).fill(d.toISOString().slice(0, 10));
    await expect(page.getByText(/el restaurante está cerrado/).first()).toBeVisible();
  });

  test('sin servidor: muestra "solicitud pendiente" y NUNCA "reserva confirmada"', async ({ page }) => {
    await page.goto('/reservas');
    await page.getByLabel(/Nombre/).fill('Ana López');
    await page.getByLabel(/Correo electrónico/).fill('ana@example.com');
    await page.getByLabel(/Teléfono/).fill('+34 600 000 000');
    await page.getByLabel(/Fecha/).fill(futureOpenDate());
    await page.locator('#r-time').selectOption('21:00');
    await page.getByLabel(/Comensales/).fill('4');
    await page.getByLabel(/He leído y acepto/).check();
    await page.getByRole('button', { name: 'Solicitar mesa' }).click();

    const result = page.getByRole('status').filter({ hasText: 'Solicitud pendiente de confirmación' });
    await expect(result).toBeVisible();
    await expect(result).toContainText('todavía no es una reserva confirmada');
    await expect(page.getByRole('heading', { name: 'Reserva confirmada' })).toHaveCount(0);
  });
});

test.describe('Formulario de contacto', () => {
  test('valida y confirma el envío', async ({ page }) => {
    await page.goto('/contacto');
    await expect(page.getByText('Plaza de Armas').first()).toBeVisible();
    await page.getByRole('button', { name: 'Enviar mensaje' }).click();
    await expect(page.getByRole('alert').filter({ hasText: 'Revisa el formulario' })).toBeVisible();

    await page.getByLabel(/Nombre/).fill('Luis');
    await page.getByLabel(/Correo electrónico/).fill('luis@example.com');
    await page.getByLabel(/Asunto/).fill('Consulta');
    await page.getByLabel(/Mensaje/).fill('Quisiera información sobre menús de grupo.');
    await page.getByLabel(/He leído y acepto/).check();
    await page.getByRole('button', { name: 'Enviar mensaje' }).click();
    await expect(page.getByText('Mensaje enviado')).toBeVisible();
  });
});

test.describe('Accesibilidad (axe, WCAG 2.2 AA)', () => {
  for (const [path] of ROUTES) {
    for (const width of [390, 1280]) {
      test(`${path} @${width}px sin violaciones`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
      });
    }
  }
});

test('el navegador no registra datos personales en consola', async ({ page }) => {
  const logs: string[] = [];
  page.on('console', (m) => logs.push(m.text()));
  await page.goto('/reservas');
  await page.getByLabel(/Nombre/).fill('Persona Privada');
  await page.getByLabel(/Correo electrónico/).fill('privado@example.com');
  await page.getByRole('button', { name: 'Solicitar mesa' }).click();
  expect(logs.join('\n')).not.toMatch(/Persona Privada|privado@example\.com/);
});
