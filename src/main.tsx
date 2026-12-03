/* eslint-disable simple-import-sort/imports -- App.tsx読み込み時のエラーをSentryに送れるようにする */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import * as Sentry from '@sentry/react';

import './lib/instrument.ts';

import App from './App.tsx';
import { ErrorPage } from './components/ErrorPage.tsx';

import './index.css';

const root = createRoot(document.getElementById('root')!, {
  onUncaughtError: (error, errorInfo) =>
    Sentry.reactErrorHandler()(error, {
      componentStack: errorInfo.componentStack ?? null,
    }),
  onRecoverableError: Sentry.reactErrorHandler(),
});

root.render(
  <StrictMode>
    <Sentry.ErrorBoundary fallback={<ErrorPage />}>
      <App />
    </Sentry.ErrorBoundary>
  </StrictMode>,
);
