import { StrictMode, startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const rootEl = document.getElementById('root')!;

if (rootEl.hasChildNodes()) {
  startTransition(() => {
    hydrateRoot(
      rootEl,
      <StrictMode>
        <App />
      </StrictMode>
    );
  });
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
