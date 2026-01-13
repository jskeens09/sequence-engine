import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log('🚀 Sequence Engine Starting...');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

console.log('✅ Sequence Engine Loaded!');
