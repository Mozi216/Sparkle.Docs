import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles.css';
import { HomePage } from './pages/HomePage';
import { Live2DDocsPage } from './pages/Live2DDocsPage';

const page = location.pathname.includes('/docs/live2dview')
  ? <Live2DDocsPage />
  : <HomePage />;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>{page}</React.StrictMode>,
);
