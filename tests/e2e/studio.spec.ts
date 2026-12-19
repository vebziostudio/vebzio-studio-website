import { expect, test } from '@playwright/test';

async function attachApiProxy(page: import('@playwright/test').Page): Promise<void> {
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
}

async function auditPageStructure(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const h1Count = document.querySelectorAll('h1').length;
    const mainCount = document.querySelectorAll('main').length;
    const hasSkipLink = Boolean(document.querySelector('a[href="#main-content"]'));
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href || '';
    const jsonLdScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
    const validJsonLd =
      jsonLdScripts.length > 0 &&
      jsonLdScripts.every((el) => {
        try {
          JSON.parse(el.textContent || '');
          return true;
        } catch {
          return false;
        }
      });
    const unreplacedLucideIcons = document.querySelectorAll('i[data-lucide]').length;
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
      canonical,
      validJsonLd,
      unreplacedLucideIcons,
      inputsWithoutLabel,
      domInteractiveMs: navEntry ? Math.round(navEntry.domInteractive) : 0
    };
  });
}

test.describe('Vebzio Studio End-to-End Journeys', () => {
  test('Homepage 12 sections, interactive previews, case studies, tabbed pricing, FAQs & /pricing/ work with zero console errors', async ({
    page
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.goto('/');

    // 1. Hero & Interactive Solution Preview Tabs
    await expect(page.locator('h1')).toContainText('Smart Websites, Web Apps & Custom Software Built to Scale.');
    const heroPreview = page.locator('#heroPreviewMount');
    await expect(heroPreview).toContainText('https://yourbusiness.in');

    await page.locator('[data-hero-preview="webapp"]').click();
    await expect(page.locator('[data-hero-preview="webapp"]')).toHaveAttribute('aria-selected', 'true');
    await expect(heroPreview).toContainText('CRM & Operations Portal');

    await page.locator('[data-hero-preview="software"]').click();
    await expect(heroPreview).toContainText('Custom ERP & Inventory Suite');

    await page.locator('[data-hero-preview="ai"]').click();
    await expect(heroPreview).toContainText('AI & Business Automation Pipeline');

    // 2. Navigation Dropdown Accessibility & Escape Close
    const servicesDropdown = page.locator('[data-nav-dropdown]').first();
    const servicesBtn = servicesDropdown.locator('[data-nav-dropdown-btn]');
    await servicesBtn.click();
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');

    // 3. Core Sections (Credibility, 4 Services, 8 Industries, 7 Process, 8 Why Choose)
    await expect(page.locator('#credibility')).toBeVisible();
    await expect(page.locator('#coreServicesGrid article')).toHaveCount(4);
    await expect(page.locator('#industriesGrid > *')).toHaveCount(8);
    await expect(page.locator('#processGrid > *')).toHaveCount(7);
    await expect(page.locator('#whyChooseGrid > *')).toHaveCount(8);

    // 4. Filterable Case Studies + Search + Empty State + Reset + Modal
    await expect(page.locator('#caseStudyCount')).toContainText('Showing 6 of 6');
    await page.locator('[data-cs-filter="E-Commerce"]').click();
    await expect(page.locator('#caseStudyCount')).toContainText('Showing 1 of 6');

    await page.getByLabel('Search case studies').fill('NonExistentTermXYZ');
    await expect(page.locator('#caseStudiesEmpty')).toBeVisible();
    await page.locator('#resetCaseFiltersBtn').click();
    await expect(page.locator('#caseStudyCount')).toContainText('Showing 6 of 6');

    await page.locator('[data-open-case="cs-foundry-erp"]').click();
    await expect(page.locator('#caseStudyModal')).toBeVisible();
    await expect(page.locator('#modalCaseTitle')).toContainText('Foundry Production');
    await page.keyboard.press('Escape');
    await expect(page.locator('#caseStudyModal')).toBeHidden();

    // 5. Homepage Tabbed Official Pricing (10 packages across 3 tabs + Additional Services & Payment tab)
    const pricingSection = page.locator('#pricing');
    await expect(pricingSection).toContainText('Starter Website');
    await expect(pricingSection).toContainText('₹4,999');
    await expect(pricingSection).toContainText('Business Website');
    await expect(pricingSection).toContainText('₹9,999');
    await expect(pricingSection).toContainText('Premium Website');
    await expect(pricingSection).toContainText('₹14,999');
    await expect(pricingSection).toContainText('E-Commerce Website');
    await expect(pricingSection).toContainText('₹19,999');

    await pricingSection.locator('[data-home-pricing-tab="application-development"]').click();
    await expect(pricingSection).toContainText('Basic Application');
    await expect(pricingSection).toContainText('Professional Application');
    await expect(pricingSection).toContainText('₹29,999');
    await expect(pricingSection).toContainText('Advanced Application');
    await expect(pricingSection).toContainText('₹49,999');
    await expect(pricingSection).toContainText('Native Android/iOS apps may require separate pricing.');

    await pricingSection.locator('[data-home-pricing-tab="custom-software-development"]').click();
    await expect(pricingSection).toContainText('Business Software');
    await expect(pricingSection).toContainText('₹99,999');
    await expect(pricingSection).toContainText('Professional Enterprise Software');
    await expect(pricingSection).toContainText('₹1,49,999');
    await expect(pricingSection).toContainText('Enterprise Custom Software');
    await expect(pricingSection).toContainText('₹1,99,999');

    await pricingSection.locator('[data-home-pricing-tab="details-terms"]').click();
    await expect(pricingSection).toContainText('Additional Services');
    await expect(pricingSection).toContainText('Priority support');
    await expect(pricingSection).toContainText('₹2,999/month onwards');
    await expect(pricingSection).toContainText('Payment Milestones & Scope Terms');
    await expect(pricingSection).toContainText('50% / 30% / 20%');
    await expect(pricingSection).not.toContainText('Business Growth Potential');

    // Switch back to Website tab so CTA tests find cards cleanly
    await pricingSection.locator('[data-home-pricing-tab="website-development"]').click();

    // 6. FAQ Accordion (10 items visible + search + expand/collapse)
    await expect(page.locator('#faqList [data-faq-toggle]')).toHaveCount(10);
    const faqBtn = page.locator('#faq-btn-faq-web-apps');
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#faq-panel-faq-web-apps')).toBeVisible();

    // 7. Light default + Dark theme toggle
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    const themeBtn = page.locator('[data-theme-toggle]').first();
    await themeBtn.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await themeBtn.click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    // 8. Homepage structural SEO & Accessibility check
    const homeAudit = await auditPageStructure(page);
    expect(homeAudit.h1Count).toBe(1);
    expect(homeAudit.mainCount).toBe(1);
    expect(homeAudit.hasSkipLink).toBe(true);
    expect(homeAudit.canonical).toContain('https://vebziostudio.me/');
    expect(homeAudit.validJsonLd).toBe(true);
    expect(homeAudit.unreplacedLucideIcons).toBe(0);
    expect(homeAudit.inputsWithoutLabel).toBe(0);
    expect(homeAudit.domInteractiveMs).toBeLessThan(3000);

    // 9. Dedicated /pricing/ and /pricing.html render all 10 packages, standards & payment rules
    for (const pricingRoute of ['/pricing/', '/pricing.html']) {
      await page.goto(pricingRoute);
      await expect(page.locator('h1')).toContainText('Websites. Applications. Business Software.');
      await expect(page.locator('[data-package-card]')).toHaveCount(10);
      await expect(page.locator('main')).toContainText('Our Development & Delivery Standards');
      await expect(page.locator('main')).toContainText('Disaster recovery');
      await expect(page.locator('main')).toContainText('Transparent Payment Structure');
      await expect(page.locator('main')).not.toContainText('Business Growth Potential');
    }

    // 10. Legal & 404 pages + SEO infrastructure files
    await page.goto('/privacy.html');
    await expect(page.locator('h1')).toHaveText('Privacy Policy');
    await page.goto('/terms.html');
    await expect(page.locator('h1')).toHaveText('Terms of Service');
    await page.goto('/404.html');
    await expect(page.locator('h1')).toBeVisible();

    for (const assetPath of ['/robots.txt', '/sitemap.xml', '/CNAME', '/assets/favicon.svg', '/assets/og-cover.png']) {
      const resp = await page.request.get(assetPath);
      expect(resp.status()).toBe(200);
    }

    const sitemapText = await (await page.request.get('/sitemap.xml')).text();
    expect(sitemapText).toContain('https://vebziostudio.me/services/website-development/');
    expect(sitemapText).toContain('https://vebziostudio.me/solutions/real-estate/');
    expect(sitemapText).toContain('https://vebziostudio.me/insights/website-development-cost-india/');

    expect(consoleErrors).toEqual([]);
  });

  test('Dedicated Service, Industry, Project, Insight, About & Contact pages pass SEO, JSON-LD, icons & filter QA', async ({
    page
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    const routesToVerify = [
      '/services/website-development/',
      '/services/web-app-development/',
      '/services/custom-software/',
      '/services/ai-automation/',
      '/services/ecommerce/',
      '/solutions/real-estate/',
      '/solutions/healthcare/',
      '/solutions/restaurants/',
      '/solutions/manufacturing/',
      '/solutions/education/',
      '/solutions/fitness/',
      '/solutions/agencies/',
      '/projects/',
      '/projects/foundry-production-dispatch-erp/',
      '/insights/',
      '/insights/website-development-cost-india/',
      '/insights/website-vs-web-application/',
      '/about/',
      '/contact/'
    ];

    for (const route of routesToVerify) {
      const resp = await page.goto(route);
      expect(resp?.status()).toBe(200);

      const audit = await auditPageStructure(page);
      expect(audit.h1Count, `Expected single H1 on ${route}`).toBe(1);
      expect(audit.mainCount, `Expected single <main> on ${route}`).toBe(1);
      expect(audit.hasSkipLink, `Expected skip link on ${route}`).toBe(true);
      expect(audit.canonical, `Expected canonical on ${route}`).toContain('https://vebziostudio.me');
      expect(audit.validJsonLd, `Expected valid JSON-LD on ${route}`).toBe(true);
      expect(audit.unreplacedLucideIcons, `Unreplaced icons on ${route}`).toBe(0);
      expect(audit.inputsWithoutLabel, `Unlabelled inputs on ${route}`).toBe(0);
    }

    // Verify catalog search/filter on /projects/ & /insights/
    await page.goto('/projects/');
    const projectCards = page.locator('[data-catalog-card]');
    await expect(projectCards).toHaveCount(6);
    await page.locator('#catalogSearchInput').fill('XYZNonExistentQuery');
    await expect(page.locator('#catalogEmptyState')).toBeVisible();
    await page.locator('#catalogResetBtn').click();
    await expect(page.locator('#catalogEmptyState')).toBeHidden();

    // Verify static FAQ accordion works on service page (first FAQ starts expanded; second toggles false -> true)
    await page.goto('/services/website-development/');
    const firstSrvFaq = page.locator('[data-faq-toggle]').first();
    await expect(firstSrvFaq).toHaveAttribute('aria-expanded', 'true');
    const secondSrvFaq = page.locator('[data-faq-toggle]').nth(1);
    await expect(secondSrvFaq).toHaveAttribute('aria-expanded', 'false');
    await secondSrvFaq.click();
    await expect(secondSrvFaq).toHaveAttribute('aria-expanded', 'true');

    expect(consoleErrors).toEqual([]);
  });

  test('Streamlined enquiry form submits optional industry & timeline, updates CRM status in Admin Portal & supports client account deletion', async ({
    page
  }) => {
    await attachApiProxy(page);
    await page.goto('/');

    // Empty submission triggers client validation errors
    await page.locator('#enquirySubmitBtn').click();
    await expect(page.locator('[data-field-error="fullName"]')).toBeVisible();

    await page.locator('#enquiryName').fill('Vikram Patwardhan');
    await page.locator('#enquiryEmail').fill('vikram@kolhapurmachines.in');
    await page.locator('#enquiryPhone').fill('+91 98220 77889');
    await page.locator('#enquiryCompany').fill('Patwardhan CNC Works');
    await page.locator('#enquiryIndustry').selectOption('Manufacturing');
    await page.locator('#enquirySolution').selectOption('Custom Software');
    await page.locator('#enquiryTimeline').selectOption('1–2 months');
    await page
      .locator('#enquiryBrief')
      .fill('Need custom CNC job-work scheduling and GST dispatch software across two plants.');
    await page.locator('#enquiryConsent').check();

    await page.locator('#enquirySubmitBtn').click();
    await expect(page.locator('#enquiryStatusBanner')).toContainText('Reference ID:');

    // Admin Portal login + verify lead fields + transition CRM status to CONTACTED
    await page.goto('/admin.html');
    await page.locator('#loginEmail').fill('e2e-admin@vebziostudio.me');
    await page.locator('#loginPassword').fill('E2EAdmin#2026');
    await page.locator('#loginForm button[type="submit"]').click();

    await expect(page.locator('#portalDashboardSection')).toBeVisible();
    await expect(page.locator('#enquiriesTableBody')).toContainText('Vikram Patwardhan');
    await expect(page.locator('#enquiriesTableBody')).toContainText('Manufacturing • 1–2 months');

    const statusSelect = page.getByLabel('Status for Vikram Patwardhan');
    await statusSelect.selectOption('CONTACTED');
    await page.reload();
    await expect(page.getByLabel('Status for Vikram Patwardhan')).toHaveValue('CONTACTED');

    await page.locator('#logoutBtn').click();
    await expect(page.locator('#portalAuthSection')).toBeVisible();

    // Client registration + login + self-service account deletion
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

  test('Package CTA opens pre-populated modal, validates, submits to live API, and appears in Admin Portal', async ({
    page
  }) => {
    await attachApiProxy(page);
    await page.goto('/pricing/');

    const businessCardCta = page.locator('[data-package-card="business-website"] [data-package-cta="true"]');
    await businessCardCta.click();

    const modal = page.locator('#packageEnquiryModal');
    await expect(modal).toBeVisible();
    await expect(page.locator('#pkgSelectedCategory')).toHaveValue('Website Development');
    await expect(page.locator('#pkgSelectedName')).toHaveValue('Business Website');
    await expect(page.locator('#pkgSelectedPrice')).toHaveValue('₹9,999');

    await page.locator('#pkgEnquirySubmitBtn').click();
    await expect(page.locator('[data-pkg-field-error="fullName"]')).toBeVisible();

    await page.locator('#pkgEnquiryName').fill('Meera Deshpande');
    await page.locator('#pkgEnquiryEmail').fill('meera@kolhapurtextiles.in');
    await page.locator('#pkgEnquiryPhone').fill('+91 98220 99881');
    await page.locator('#pkgEnquiryCompany').fill('Deshpande Handlooms');
    await page.locator('#pkgEnquiryIndustry').selectOption('Retail & E-Commerce');
    await page.locator('#pkgEnquiryTimeline').selectOption('Immediate (< 2 weeks)');
    await page.locator('#pkgEnquiryCity').selectOption('Kolhapur');
    await page
      .locator('#pkgEnquiryBrief')
      .fill('Need a 6-page Business Website with WhatsApp enquiries and product gallery.');
    await page.locator('#pkgEnquiryConsent').check();

    await page.locator('#pkgEnquirySubmitBtn').click();
    await expect(page.locator('#pkgEnquiryStatusBanner')).toContainText('Reference ID:');
    await page.locator('#closePackageEnquiryModal').click();
    await expect(modal).toBeHidden();

    // Verify package enquiry is persisted and visible in Admin Portal
    await page.goto('/admin.html');
    await page.locator('#loginEmail').fill('e2e-admin@vebziostudio.me');
    await page.locator('#loginPassword').fill('E2EAdmin#2026');
    await page.locator('#loginForm button[type="submit"]').click();
    await expect(page.locator('#enquiriesTableBody')).toContainText('Meera Deshpande');
    await expect(page.locator('#enquiriesTableBody')).toContainText('Business Website • ₹9,999');
  });

  test('Desktop (1440x900), Tablet (768x1024) & Mobile (375x812) responsiveness have zero horizontal overflow across key routes', async ({
    page
  }) => {
    const viewports = [
      { width: 1440, height: 900 },
      { width: 768, height: 1024 },
      { width: 375, height: 812 }
    ];
    const routes = [
      '/',
      '/pricing/',
      '/services/website-development/',
      '/solutions/real-estate/',
      '/insights/website-development-cost-india/',
      '/contact/'
    ];

    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      for (const route of routes) {
        await page.goto(route);
        const hasHorizontalOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(hasHorizontalOverflow, `Overflow detected on ${route} at ${viewport.width}x${viewport.height}`).toBe(
          false
        );
      }
    }

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.locator('#mobileMenuBtn').click();
    await expect(page.locator('#mobileMenuBtn')).toHaveAttribute('aria-expanded', 'true');
    await page.locator('#drawerCloseBtn').click();
    await expect(page.locator('#mobileMenuBtn')).toHaveAttribute('aria-expanded', 'false');
  });
});
