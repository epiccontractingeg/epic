import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionGlobalConfig } from 'framer-motion';
import App from './App';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root') as HTMLElement;

// A prerendered page is already readable when the app starts. Skip the entrance
// animations of that first render, or the text disappears and fades in again.
if (container.hasChildNodes()) {
  MotionGlobalConfig.skipAnimations = true;
  setTimeout(() => {
    MotionGlobalConfig.skipAnimations = false;
  }, 1000);
}

const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
