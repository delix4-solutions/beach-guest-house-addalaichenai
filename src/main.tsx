import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

// Self-hosted fonts (only the unicode subsets actually used get downloaded).
import '@fontsource-variable/inter';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/noto-sans-tamil';

import './styles/globals.css';
import { App } from './App';
import { LanguageProvider, readStoredLanguage } from './components/LanguageProvider';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
);

// The production HTML is pre-rendered in English. English visitors hydrate it
// (instant first paint); returning Tamil visitors get a fresh client render –
// index.html keeps the English markup hidden for them until then.
if (container.hasAttribute('data-ssr') && readStoredLanguage() === 'en') {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
