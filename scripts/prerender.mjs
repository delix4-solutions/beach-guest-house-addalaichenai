/**
 * Injects the pre-rendered English page into dist/index.html.
 * Runs after `vite build` (client) and `vite build --ssr` (server entry).
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const htmlPath = resolve('dist/index.html');
const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const appHtml = render();
let html = await readFile(htmlPath, 'utf8');
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: #root placeholder not found');
html = html.replace('<div id="root"></div>', `<div id="root" data-ssr>${appHtml}</div>`);

// Inline the (single, ~12 KB gzipped) stylesheet: removes a render-blocking round trip
// on mobile networks and lets font downloads start as soon as the HTML is parsed.
const cssLink = html.match(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/);
if (cssLink) {
  const css = await readFile(resolve('dist' + cssLink[1]), 'utf8');
  html = html.replace(cssLink[0], () => `<style>${css}</style>`);
}

await writeFile(htmlPath, html);
await rm('dist-ssr', { recursive: true, force: true });
console.log(
  `prerender: injected ${(appHtml.length / 1024).toFixed(1)} KB of HTML` +
    (cssLink ? ` + inlined ${cssLink[1]}` : ' (no stylesheet link found to inline)'),
);
