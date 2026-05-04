import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

import { datadogRum } from '@datadog/browser-rum';

datadogRum.init({
    applicationId: 'd49a051d-9ed7-4014-9098-5767c0ae1aad',
    clientToken: 'pube948bc47d3b34f31b534a5ca3ed9ae29',
    site: 'datadoghq.com',
    service: '-mern-notes-frontend',
    env: 'Test',
    // Specify a version number to identify the deployed version of your application in Datadog
    // version: '1.0.0',
    sessionSampleRate: 100,
    sessionReplaySampleRate: 20,
    trackBfcacheViews: true,
    defaultPrivacyLevel: 'mask-user-input',
});
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
