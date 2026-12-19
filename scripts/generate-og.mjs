import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

async function main() {
  const sourcePath = path.resolve('src/assets/vebzio-logo-source.jpg');
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Missing source logo at ${sourcePath}`);
  }
  const sourceDataUrl = `data:image/jpeg;base64,${fs.readFileSync(sourcePath).toString('base64')}`;
  fs.mkdirSync(path.resolve('public/assets'), { recursive: true });

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();

  // Extract clean transparent PNGs from source logo artwork via HTML Canvas:
  // 1) public/assets/vs-mark.png (256x256 circular VS emblem)
  // 2) public/assets/logo-full.png (trimmed full lockup: VS + VEBZIO STUDIO + tagline)
  const generatedAssets = await page.evaluate(async (dataUrl) => {
    const img = new Image();
    img.src = dataUrl;
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
    });

    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = img.width;
    srcCanvas.height = img.height;
    const sctx = srcCanvas.getContext('2d');
    sctx.drawImage(img, 0, 0);

    const applyAlphaKey = (ctx, w, h) => {
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        const sat = maxC - minC;
        if (sat <= 18 && minC >= 242) {
          d[i + 3] = 0;
        } else if (sat <= 18 && minC > 214) {
          const t = (242 - minC) / 28;
          d[i + 3] = Math.max(0, Math.min(255, Math.round(t * 255)));
        }
      }
      ctx.putImageData(imgData, 0, 0);
    };

    // Apply alpha keying across entire image first
    applyAlphaKey(sctx, srcCanvas.width, srcCanvas.height);

    // 1. Tight crop circular VS emblem -> 256x256 transparent PNG
    // Source emblem bounds measured at x:203..736, y:38..575 -> square box center ~(469.5, 306.5), span 554
    const markCanvas = document.createElement('canvas');
    markCanvas.width = 256;
    markCanvas.height = 256;
    const mctx = markCanvas.getContext('2d');
    mctx.imageSmoothingEnabled = true;
    mctx.imageSmoothingQuality = 'high';
    mctx.drawImage(srcCanvas, 192, 29, 555, 555, 6, 6, 244, 244);

    // 2. Full transparent lockup -> trimmed 900x860 PNG
    const fullCanvas = document.createElement('canvas');
    fullCanvas.width = 900;
    fullCanvas.height = 860;
    const fctx = fullCanvas.getContext('2d');
    fctx.imageSmoothingEnabled = true;
    fctx.imageSmoothingQuality = 'high';
    fctx.drawImage(srcCanvas, 18, 22, 900, 860, 0, 0, 900, 860);

    return {
      vsMarkDataUrl: markCanvas.toDataURL('image/png'),
      fullLogoDataUrl: fullCanvas.toDataURL('image/png')
    };
  }, sourceDataUrl);

  const savePngDataUrl = (dataUrl, outPath) => {
    const base64 = dataUrl.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.resolve(outPath), Buffer.from(base64, 'base64'));
  };

  savePngDataUrl(generatedAssets.vsMarkDataUrl, 'public/assets/vs-mark.png');
  savePngDataUrl(generatedAssets.fullLogoDataUrl, 'public/assets/logo-full.png');
  await page.close();

  // 3. Generate 512x512 Square Brand Logo PNG (clean white canvas + crisp VS circular emblem for Schema/PWA/Business Profile)
  const logoPage = await browser.newPage({ viewport: { width: 512, height: 512 } });
  await logoPage.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;width:512px;height:512px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;">
        <img src="${generatedAssets.vsMarkDataUrl}" width="420" height="420" style="display:block;object-fit:contain;" />
      </body>
    </html>
  `);
  await logoPage.screenshot({ path: path.resolve('public/assets/logo-512.png'), type: 'png' });
  await logoPage.close();

  // 4. Generate 1200x630 White-Theme Open Graph Banner with new VS emblem & updated INR pricing
  const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await ogPage.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;background:#F8FAFC;color:#0F172A;font-family:system-ui,-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;width:1200px;height:630px;background-image:linear-gradient(to right, rgba(79,70,229,0.08) 1px, transparent 1px),linear-gradient(to bottom, rgba(79,70,229,0.08) 1px, transparent 1px);background-size:48px 48px;">
        <div style="width:1040px;padding:52px 60px;border-radius:28px;border:1px solid #E2E8F0;background:#FFFFFF;box-shadow:0 24px 60px rgba(15,23,42,0.08);">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;">
            <div style="display:flex;align-items:center;gap:16px;">
              <img src="${generatedAssets.vsMarkDataUrl}" width="64" height="64" style="display:block;object-fit:contain;" />
              <div>
                <div style="font-size:40px;font-weight:800;letter-spacing:-0.02em;color:#0F172A;line-height:1;">
                  Vebzio<span style="color:#4F46E5;">Studio</span>
                </div>
                <div style="font-size:13px;font-weight:600;letter-spacing:0.18em;color:#64748B;margin-top:6px;">
                  BUILDING YOUR ONLINE PRESENCE
                </div>
              </div>
            </div>
            <div style="display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;background:#ECFDF5;border:1px solid #A7F3D0;color:#047857;font-size:17px;font-weight:700;">
              ● PAN India • Digital Agency
            </div>
          </div>
          <div style="font-size:42px;font-weight:800;line-height:1.18;color:#0F172A;margin-bottom:20px;">
            Smart Websites, Web Apps &amp; Custom Software Built to Scale.
          </div>
          <div style="font-size:23px;color:#475569;line-height:1.4;margin-bottom:34px;">
            Websites • Web Applications • Custom ERP / CRM • AI &amp; Business Automation
          </div>
          <div style="display:flex;gap:14px;font-family:monospace;font-size:17px;font-weight:700;">
            <span style="padding:10px 18px;border-radius:10px;background:#EEF2FF;color:#4338CA;">vebziostudio.me</span>
            <span style="padding:10px 18px;border-radius:10px;background:#ECFDF5;color:#047857;">From ₹4,999 INR</span>
            <span style="padding:10px 18px;border-radius:10px;background:#F1F5F9;color:#0F172A;">Source-Code Handover</span>
          </div>
        </div>
      </body>
    </html>
  `);
  await ogPage.screenshot({ path: path.resolve('public/assets/og-cover.png'), type: 'png' });
  await ogPage.close();

  await browser.close();
  console.log('Generated public/assets/vs-mark.png, logo-full.png, logo-512.png, and og-cover.png');
}

void main();
