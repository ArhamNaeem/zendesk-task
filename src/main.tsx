import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Error handling for the root component
// const handleError = (error: Error, errorInfo: any) => {
//   console.error('Application error:', error, errorInfo);
// };

// Get the root element
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found. Make sure you have a div with id="root" in your HTML.');
}

// Create the React root and render the app
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
  event.preventDefault();
});

// Handle global errors
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

// Development helpers
if (import.meta.env.DEV) {
  console.log('🚀 ZenYC Assistant loaded in development mode');
  console.log('📋 Available test emails:', [
    'Sincere@april.biz',
    'Shanna@melissa.tv', 
    'Nathan@yesenia.net',
    'Julianne.OConner@kory.org',
    'Lucio_Hettinger@annie.ca',
    'Karley_Dach@jasper.info',
    'Telly.Hoeger@billy.biz',
    'Sherwood@rosamond.me',
    'Chaim_McDermott@dana.io',
    'Rey.Padberg@karina.biz'
  ]);
}
