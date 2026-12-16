import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

  await page.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;background:#090D16;color:#F8FAFC;font-family:system-ui,-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;width:1200px;height:630px;background-image:linear-gradient(to right, rgba(99,102,241,0.12) 1px, transparent 1px),linear-gradient(to bottom, rgba(99,102,241,0.12) 1px, transparent 1px);background-size:48px 48px;">
        <div style="width:1040px;padding:64px;border-radius:28px;border:1px solid rgba(99,102,241,0.35);background:rgba(15,23,42,0.92);box-shadow:0 30px 80px rgba(0,0,0,0.6);">
          <div style="display:inline-flex;align-items:center;gap:10px;padding:8px 18px;border-radius:999px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);color:#34D399;font-size:18px;font-weight:700;margin-bottom:28px;">
            Remote-First Studio • Kolhapur, Pune &amp; Mumbai
          </div>
          <div style="font-size:58px;font-weight:800;line-height:1.1;letter-spacing:-0.02em;margin-bottom:24px;">
            Vebzio <span style="color:#818CF8;">Studio</span>
          </div>
          <div style="font-size:30px;color:#CBD5E1;line-height:1.35;margin-bottom:36px;">
            Static Websites • Dynamic Websites • Web Apps • Custom Software &amp; IT Consulting
          </div>
          <div style="display:flex;gap:16px;font-family:monospace;font-size:18px;color:#94A3B8;">
            <span style="padding:8px 16px;border-radius:10px;background:#1E293B;color:#E2E8F0;">vebziostudio.me</span>
            <span style="padding:8px 16px;border-radius:10px;background:#1E293B;color:#34D399;">Core Web Vitals 99+</span>
            <span style="padding:8px 16px;border-radius:10px;background:#1E293B;color:#818CF8;">AI &amp; BI Systems</span>
          </div>
        </div>
      </body>
    </html>
  `);

  fs.mkdirSync(path.resolve('public/assets'), { recursive: true });
  await page.screenshot({ path: path.resolve('public/assets/og-cover.png'), type: 'png' });
  await browser.close();
  console.log('Generated public/assets/og-cover.png');
}

void main();

