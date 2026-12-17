import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  // 1. Generate 512x512 Square Brand Logo PNG (for Google Business Profile, WhatsApp Business, GitHub)
  const logoPage = await browser.newPage({ viewport: { width: 512, height: 512 } });
  await logoPage.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;width:512px;height:512px;background:#0F172A;display:flex;align-items:center;justify-content:center;">
        <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="g" x1="14" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#818CF8"/>
              <stop offset="55%" stop-color="#4F46E5"/>
              <stop offset="100%" stop-color="#10B981"/>
            </linearGradient>
          </defs>
          <rect width="64" height="64" fill="#0F172A"/>
          <path d="M15 17H24.2L32 35.5L39.8 17H49L35.4 48.5H28.6L15 17Z" fill="url(#g)"/>
          <circle cx="49" cy="45" r="5" fill="#10B981"/>
          <circle cx="49" cy="45" r="2.2" fill="#ECFDF5"/>
        </svg>
      </body>
    </html>
  `);
  fs.mkdirSync(path.resolve('public/assets'), { recursive: true });
  await logoPage.screenshot({ path: path.resolve('public/assets/logo-512.png'), type: 'png' });
  await logoPage.close();

  // 2. Generate 1200x630 White-Theme Open Graph Banner (for WhatsApp & LinkedIn link previews)
  const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await ogPage.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;background:#F8FAFC;color:#0F172A;font-family:system-ui,-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;width:1200px;height:630px;background-image:linear-gradient(to right, rgba(79,70,229,0.08) 1px, transparent 1px),linear-gradient(to bottom, rgba(79,70,229,0.08) 1px, transparent 1px);background-size:48px 48px;">
        <div style="width:1040px;padding:56px 64px;border-radius:28px;border:1px solid #E2E8F0;background:#FFFFFF;box-shadow:0 24px 60px rgba(15,23,42,0.08);">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;">
            <div style="display:flex;align-items:center;gap:16px;">
              <div style="width:60px;height:60px;border-radius:16px;background:#0F172A;display:flex;align-items:center;justify-content:center;">
                <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
                  <path d="M15 17H24.2L32 35.5L39.8 17H49L35.4 48.5H28.6L15 17Z" fill="#6366F1"/>
                  <circle cx="49" cy="45" r="5" fill="#10B981"/>
                </svg>
              </div>
              <div style="font-size:42px;font-weight:800;letter-spacing:-0.02em;color:#0F172A;">
                Vebzio<span style="color:#4F46E5;">Studio</span>
              </div>
            </div>
            <div style="display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;background:#ECFDF5;border:1px solid #A7F3D0;color:#047857;font-size:17px;font-weight:700;">
              ● Kolhapur • Pune • Mumbai
            </div>
          </div>
          <div style="font-size:44px;font-weight:800;line-height:1.18;color:#0F172A;margin-bottom:20px;">
            Smart Software, Web Apps &amp; Websites — Built to Scale.
          </div>
          <div style="font-size:24px;color:#475569;line-height:1.4;margin-bottom:34px;">
            Static Websites • Dynamic Websites • Web Applications • Custom Software &amp; IT Consulting
          </div>
          <div style="display:flex;gap:14px;font-family:monospace;font-size:17px;font-weight:700;">
            <span style="padding:10px 18px;border-radius:10px;background:#EEF2FF;color:#4338CA;">vebziostudio.me</span>
            <span style="padding:10px 18px;border-radius:10px;background:#ECFDF5;color:#047857;">From ₹7,999 INR</span>
            <span style="padding:10px 18px;border-radius:10px;background:#F1F5F9;color:#0F172A;">AI &amp; BI Dashboards</span>
          </div>
        </div>
      </body>
    </html>
  `);
  await ogPage.screenshot({ path: path.resolve('public/assets/og-cover.png'), type: 'png' });
  await ogPage.close();

  await browser.close();
  console.log('Generated public/assets/logo-512.png and public/assets/og-cover.png');
}

void main();
