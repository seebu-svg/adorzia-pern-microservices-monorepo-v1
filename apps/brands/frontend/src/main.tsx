import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './app/App';
import { completeLoginCallback } from './services/auth';
import './styles/index.css';

async function bootstrap(): Promise<void> {
  const container = document.getElementById('root');
  if (!container)
    throw new Error('Root element #root was not found in index.html');

  try {
    await completeLoginCallback();
  } catch (error) {
    console.error('[auth] Failed to complete OIDC sign-in callback', error);
  }

  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void bootstrap();
