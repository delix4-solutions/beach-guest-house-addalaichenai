/**
 * Build-time pre-rendering entry (see scripts/prerender.mjs).
 * Renders the default-language (English) page to static HTML so the first
 * paint – and search engines – don't have to wait for JavaScript.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { LanguageProvider } from './components/LanguageProvider';

export function render(): string {
  return renderToString(
    <StrictMode>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </StrictMode>,
  );
}
