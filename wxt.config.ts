import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'Gemini Chat UI Improvements',
    version: '3.1',
    description: 'Gemini Chat UI improvements with keyboard shortcuts',
    author: { email: 'toyama0919' },
    permissions: ['storage', 'clipboardRead'],
    host_permissions: [
      'https://gemini.google.com/*',
      'https://www.google.co.jp/*',
    ],
  },
  browser: 'chrome',
  outDir: 'dist',
  hooks: {
    'build:manifestGenerated': (wxt, manifest) => {
      // Chrome MV3 rejects http:// origins in extension_pages CSP, which may
      // prevent the extension from loading. Strip the dev server host WXT adds.
      const csp = manifest.content_security_policy as Record<string, string> | undefined;
      if (csp?.extension_pages) {
        csp.extension_pages = csp.extension_pages
          .replace(/\s*http:\/\/localhost:[0-9]+/g, '')
          .trim();
      }

      // Chrome 126+ does not start service workers for --load-extension extensions.
      // WXT dev mode relies on dynamic content script registration via SW, which
      // never happens. Add content_scripts to the manifest directly (like prod).
      if (wxt.config.command === 'serve' && !manifest.content_scripts?.length) {
        (manifest as Record<string, unknown>).content_scripts = [{
          matches: ['https://gemini.google.com/*'],
          run_at: 'document_end',
          js: ['content-scripts/content.js'],
        }];
      }
    },
  },
  webExt: {
    // web-ext adds --disable-sync / --use-mock-keychain which break Google login.
    // dev.sh dev launches Chrome directly to avoid these flags.
    disabled: true,
  },
});
