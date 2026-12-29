import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

function collectHtmlInputs(): Record<string, string> {
  const inputs: Record<string, string> = {
    main: resolve(__dirname, 'index.html'),
    pricingLegacy: resolve(__dirname, 'pricing.html'),
    privacy: resolve(__dirname, 'privacy.html'),
    terms: resolve(__dirname, 'terms.html'),
    refund: resolve(__dirname, 'refund.html'),
    admin: resolve(__dirname, 'admin.html'),
    notFound: resolve(__dirname, '404.html')
  };

  const routeRoots = ['pricing', 'about', 'contact', 'services', 'solutions', 'projects', 'insights'];
  for (const root of routeRoots) {
    const absRoot = resolve(__dirname, root);
    if (!existsSync(absRoot)) continue;

    const rootIndex = join(absRoot, 'index.html');
    if (existsSync(rootIndex)) {
      inputs[root] = rootIndex;
    }

    for (const entry of readdirSync(absRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const nestedIndex = join(absRoot, entry.name, 'index.html');
      if (existsSync(nestedIndex)) {
        inputs[`${root}_${entry.name}`] = nestedIndex;
      }
    }
  }

  return inputs;
}

function preloadCriticalFontsPlugin(): Plugin {
  return {
    name: 'preload-critical-latin-fonts',
    generateBundle(_options, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type === 'asset' && asset.fileName.endsWith('.css') && typeof asset.source === 'string') {
          asset.source = asset.source.replace(/font-display:\s*swap/g, 'font-display:optional');
        }
      }
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const preloadTags = Object.keys(ctx.bundle)
          .filter(
            (file) =>
              file.endsWith('.woff2') &&
              (file.includes('plus-jakarta-sans-latin-wght') ||
                file.includes('inter-latin-wght') ||
                file.includes('inter-latin-ext-wght') ||
                file.includes('jetbrains-mono-latin-wght'))
          )
          .map(
            (file) =>
              `  <link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}" />`
          )
          .join('\n');
        return preloadTags ? html.replace('</head>', `${preloadTags}\n</head>`) : html;
      }
    }
  };
}

export default defineConfig({
  base: '/',
  publicDir: 'public',
  plugins: [preloadCriticalFontsPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2022',
    rollupOptions: {
      input: collectHtmlInputs()
    }
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
});

