import { readFile, writeFile } from 'node:fs/promises';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node scripts/inject-switcher.mjs <index.html>');
  process.exit(1);
}

const reactHref = '/macweb.dev/react/';
const svelteHref = '/macweb.dev/svelte/';

const style = `
<style data-version-switcher="style">
  .mw-version-switcher{position:fixed;top:36px;right:12px;z-index:2147483000;display:flex;align-items:center;gap:2px;padding:3px;border:0.5px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(28,28,30,.62);backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);box-shadow:0 4px 16px rgba(0,0,0,.25);font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text',sans-serif;user-select:none}
  .mw-version-switcher a{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;color:rgba(255,255,255,.78);font-size:11px;font-weight:500;text-decoration:none;line-height:1}
  .mw-version-switcher a:hover{background:rgba(255,255,255,.1);color:#fff}
  .mw-version-switcher a[aria-current="page"]{background:rgba(255,255,255,.14);color:#fff}
  .mw-version-switcher i{width:7px;height:7px;border-radius:50%;display:inline-block}
  .mw-version-switcher .react{background:#61dafb}
  .mw-version-switcher .svelte{background:#ff3e00}
</style>`;

const widget = `
<div class="mw-version-switcher" data-version-switcher="widget" role="group" aria-label="Site version">
  <a href="${reactHref}" aria-current="page"><i class="react"></i>React</a>
  <a href="${svelteHref}"><i class="svelte"></i>Svelte</a>
</div>`;

let html = await readFile(target, 'utf8');
if (html.includes('data-version-switcher="widget"')) {
  console.log(`${target}: switcher already present`);
  process.exit(0);
}
html = html.replace('</head>', `${style}\n</head>`).replace('</body>', `${widget}\n</body>`);
await writeFile(target, html, 'utf8');
console.log(`${target}: switcher injected`);
