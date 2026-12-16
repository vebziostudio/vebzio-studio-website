import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

async function waitForServer(url, timeoutMs = 10_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function main() {
  const preview = spawn(
    process.execPath,
    ['node_modules/vite/bin/vite.js', 'preview', '--port', '4174', '--host', '127.0.0.1', '--strictPort'],
    { stdio: 'ignore' }
  );

  try {
    const url = 'http://127.0.0.1:4174/';
    await waitForServer(url);

    const browser = await chromium.launch({
      ...(process.env.CI ? {} : { channel: 'chrome' }),
      headless: true
    });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    await page.addInitScript(() => {
      window.__perfData = { cls: 0, lcp: 0 };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            window.__perfData.cls += entry.value || 0;
          }
        }
      }).observe({ type: 'layout-shift', buffered: true });

      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          window.__perfData.lcp = last.startTime;
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    });

    // Warm up Chrome renderer once, then measure fresh navigation in a clean page
    await page.goto(url, { waitUntil: 'load' });
    const cleanPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    await cleanPage.addInitScript(() => {
      window.__perfData = { cls: 0, lcp: 0 };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            window.__perfData.cls += entry.value || 0;
          }
        }
      }).observe({ type: 'layout-shift', buffered: true });

      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          window.__perfData.lcp = last.startTime;
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    });

    await cleanPage.goto(url, { waitUntil: 'load' });
    await cleanPage.waitForTimeout(400);
    await cleanPage.mouse.click(10, 10);
    await cleanPage.waitForTimeout(150);

    const metrics = await cleanPage.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const paints = performance.getEntriesByType('paint');
      const fcp = paints.find((p) => p.name === 'first-contentful-paint')?.startTime ?? 0;
      const resources = performance.getEntriesByType('resource');
      const transferBytes = resources.reduce((acc, r) => acc + (r.transferSize || 0), 0);
      const perfData = window.__perfData || {};

      return {
        ttfbMs: nav ? Math.round(nav.responseStart - nav.requestStart) : 0,
        fcpMs: Math.round(fcp),
        lcpMs: Math.round(perfData.lcp || 0),
        cls: Number((perfData.cls || 0).toFixed(4)),
        domInteractiveMs: nav ? Math.round(nav.domInteractive) : 0,
        loadCompleteMs: nav ? Math.round(nav.loadEventEnd) : 0,
        resourceCount: resources.length,
        totalResourceTransferKB: Number((transferBytes / 1024).toFixed(2))
      };
    });

    await cleanPage.close();

    const distAssetsDir = path.resolve('dist/assets');
    const jsFiles = fs.existsSync(distAssetsDir)
      ? fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'))
      : [];
    const cssFiles = fs.existsSync(distAssetsDir)
      ? fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.css'))
      : [];

    console.log(
      JSON.stringify(
        {
          url,
          webVitals: metrics,
          distBundles: {
            jsChunks: jsFiles.length,
            cssBundles: cssFiles.length
          }
        },
        null,
        2
      )
    );

    await browser.close();
  } finally {
    preview.kill('SIGTERM');
  }
}

void main();
