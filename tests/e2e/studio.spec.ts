import { expect, test } from '@playwright/test';

test.describe('Vebzio Studio End-to-End Journeys', () => {
  test('Public site renders key capabilities, interactive architecture card, case study modal, FAQ & legal pages cleanly', async ({
    page
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.goto('/');

    // Authority Hero & Explicit Offerings (Static, Dynamic, Web Apps, Custom Software)
    await expect(page.locator('h1')).toContainText('Web Apps & Websites');
    const heroText = await page.locator('#top').innerText();
    expect(heroText).toContain('Static Websites');
    expect(heroText).toContain('Dynamic Websites');
    expect(heroText).toContain('Web Applications');
    expect(heroText).toContain('Custom Software');
    expect(heroText).toContain('Kolhapur, Pune & Mumbai');

    // Interactive Studio Architecture Card tabs & regional switcher
    await page.getByRole('tab', { name: 'Router.ts' }).click();
    await expect(page.locator('#archFilename')).toHaveText('solutionRouter.ts');
    await expect(page.locator('#archCodeDisplay')).toContainText('CUSTOM_SOFTWARE');

    await page.getByRole('button', { name: 'Pune', exact: true }).click();
    await expect(page.locator('#archCityNote')).toContainText('Pune:');

    // Filterable Case Studies + Empty State + Reset + Modal Focus Trap & Escape
    await page.getByRole('button', { name: 'E-Commerce', exact: true }).click();
    await expect(page.locator('#caseStudyCount')).toContainText('Showing 1 of 6');

    await page.getByLabel('Search case studies').fill('NonExistentTermXYZ');
    await expect(page.locator('#caseStudiesEmpty')).toBeVisible();
    await page.getByRole('button', { name: 'Reset Filters' }).click();
    await expect(page.locator('#caseStudyCount')).toContainText('Showing 6 of 6');

    await page.locator('[data-open-case="cs-foundry-erp"]').click();
    await expect(page.locator('#caseStudyModal')).toBeVisible();
    await expect(page.locator('#modalCaseTitle')).toContainText('Foundry Production');
    await page.keyboard.press('Escape');
    await expect(page.locator('#caseStudyModal')).toBeHidden();

    // FAQ Accordion toggle
    const secondFaqBtn = page.locator('#faq-btn-faq-remote-mh');
    await secondFaqBtn.click();
    await expect(secondFaqBtn).toHaveAttribute('aria-expanded', 'true');

    // White (light) default theme + Dark toggle
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    const themeBtn = page.locator('[data-theme-toggle]').first();
    await themeBtn.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await themeBtn.click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    // Verify Indian Rupee (₹) ranges visible and old zero-hosting FAQ removed
    await expect(page.locator('#capabilities')).toContainText('₹7,999 – ₹24,999');
    await expect(page.locator('#faq')).not.toContainText('₹0 hosting cost');

    // Legal pages reachable without broken stub toasts
    await page.goto('/privacy.html');
    await expect(page.locator('h1')).toHaveText('Privacy Policy');
    await page.goto('/terms.html');
    await expect(page.locator('h1')).toHaveText('Terms of Service');

    // SEO assets & Open Graph image verify 200 OK
    for (const assetPath of ['/robots.txt', '/sitemap.xml', '/CNAME', '/assets/favicon.svg', '/assets/og-cover.png']) {
      const resp = await page.request.get(assetPath);
      expect(resp.status()).toBe(200);
    }

    // Core Web Vitals & Accessibility structural checks on /
    await page.goto('/');
    const perfAndA11y = await page.evaluate(() => {
      const h1Count = document.querySelectorAll('h1').length;
      const mainCount = document.querySelectorAll('main').length;
      const hasSkipLink = Boolean(document.querySelector('a[href="#main-content"]'));
      const inputsWithoutLabel = Array.from(document.querySelectorAll('input, select, textarea')).filter((el) => {
        if (el.closest('.hidden') || el.getAttribute('aria-hidden') === 'true') return false;
        const id = el.getAttribute('id');
        const hasLabel = id ? Boolean(document.querySelector(`label[for="${id}"]`)) : false;
        return !hasLabel && !el.getAttribute('aria-label');
      }).length;
      const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      return {
        h1Count,
        mainCount,
        hasSkipLink,
        inputsWithoutLabel,
        domInteractiveMs: navEntry ? Math.round(navEntry.domInteractive) : 0
      };
    });

    expect(perfAndA11y.h1Count).toBe(1);
    expect(perfAndA11y.mainCount).toBe(1);
    expect(perfAndA11y.hasSkipLink).toBe(true);
    expect(perfAndA11y.inputsWithoutLabel).toBe(0);
    expect(perfAndA11y.domInteractiveMs).toBeLessThan(3000);

    expect(consoleErrors).toEqual([]);
  });

  test('Enquiry form validates client-side, submits to live API, and is visible in Admin Portal', async ({
    page
  }) => {
    await page.goto('/');

    // Empty submission triggers validation errors
    await page.locator('#enquirySubmitBtn').click();
    await expect(page.locator('[data-field-error="fullName"]')).toBeVisible();

    // Valid enquiry submission hits /api/v1/enquiries via Vite preview / or API
    // Note: Vite preview doesn't proxy /api unless configured; route /api/v1/* to local E2E API cleanly
    await page.route('**/api/v1/**', async (route) => {
      const req = route.request();
      const targetUrl = req.url().replace('http://127.0.0.1:4173', 'http://127.0.0.1:3001');
      const response = await page.request.fetch(targetUrl, {
        method: req.method(),
        headers: req.headers(),
        data: req.postDataBuffer() ?? undefined
      });
      await route.fulfill({ response });
    });

    await page.locator('#enquiryName').fill('Vikram Patwardhan');
    await page.locator('#enquiryEmail').fill('vikram@kolhapurmachines.in');
    await page.locator('#enquiryPhone').fill('+91 98220 77889');
    await page.locator('#enquiryCompany').fill('Patwardhan CNC Works');
    await page.locator('#enquiryCity').selectOption('Kolhapur');
    await page.locator('#enquirySolution').selectOption('Custom Software');
    await page.locator('#enquiryBudget').selectOption('₹2,00,000 – ₹5,00,000');
    await page
      .locator('#enquiryBrief')
      .fill('Need custom CNC job-work scheduling and GST billing software across two plants.');
    await page.locator('#enquiryConsent').check();

    await page.locator('#enquirySubmitBtn').click();
    await expect(page.locator('#enquiryStatusBanner')).toContainText('Reference ID:');

    // Admin Portal login + view enquiry + register & delete test account
    await page.goto('/admin.html');
    await page.locator('#loginEmail').fill('e2e-admin@vebziostudio.me');
    await page.locator('#loginPassword').fill('E2EAdmin#2026');
    await page.locator('#loginForm button[type="submit"]').click();

    await expect(page.locator('#portalDashboardSection')).toBeVisible();
    await expect(page.locator('#enquiriesTableBody')).toContainText('Vikram Patwardhan');
    await expect(page.locator('#enquiriesTableBody')).toContainText('Custom Software');

    await page.locator('#logoutBtn').click();
    await expect(page.locator('#portalAuthSection')).toBeVisible();

    // Client registration + login + account deletion journey in browser
    const clientEmail = `client-e2e-${Date.now()}@pune.in`;
    await page.locator('#regName').fill('E2E Pune Client');
    await page.locator('#regEmail').fill(clientEmail);
    await page.locator('#regPassword').fill('ClientE2E#2026');
    await page.locator('#registerForm button[type="submit"]').click();
    await expect(page.locator('#portalAuthMessage')).toContainText('Account created');

    await page.locator('#loginEmail').fill(clientEmail);
    await page.locator('#loginPassword').fill('ClientE2E#2026');
    await page.locator('#loginForm button[type="submit"]').click();
    await expect(page.locator('#portalUserName')).toHaveText('E2E Pune Client');

    await page.locator('#deleteConfirmPassword').fill('ClientE2E#2026');
    await page.locator('#deleteAccountForm button[type="submit"]').click();
    await expect(page.locator('#portalAuthSection')).toBeVisible();
  });

  test('Mobile responsiveness (375x812) has zero horizontal overflow and usable mobile drawer', async ({
    page
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    await page.locator('#mobileMenuBtn').click();
    await expect(page.locator('#mobileMenuBtn')).toHaveAttribute('aria-expanded', 'true');
    await page.locator('#drawerCloseBtn').click();
    await expect(page.locator('#mobileMenuBtn')).toHaveAttribute('aria-expanded', 'false');
  });
});

