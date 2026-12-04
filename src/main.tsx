import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { NotFound } from './components/NotFound';

const rawPath = (() => {
  try {
    return decodeURIComponent(window.location.pathname);
  } catch {
    return window.location.pathname;
  }
})();
const path = (rawPath.replace(/\/+$/, '') || '/').toLowerCase();
const known = ['/', '/index.html', '/gallery', '/galerie', '/work', '/styles', '/services', '/studio', '/atelier', '/about', '/book', '/reserver', '/contact'].includes(path) || /^\/(gallery|galerie|work)\/./.test(path);

createRoot(document.getElementById('root')!).render(known ? <App /> : <NotFound name='Tattoos by Jenna' source='jenna.levelstudio.page' bg='#F4F1EA' fg='#0A0A0A' accent='#0A0A0A' accentText='#F4F1EA' />);
