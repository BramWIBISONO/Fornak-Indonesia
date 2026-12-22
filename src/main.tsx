import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { restoreLocale } from './features/language';

// Urutan CSS penting (yang belakangan menimpa yang awal).
import './premium.css';
import './features/experience/red-edition.css';
import './features/chatbot/assistant.css';
import './features/journal/journal.css';
import './features/experience/folio.css';
import './features/experience/reading-room.css';
import './features/experience/reader-controls.css';
import './design.css'; // harus terakhir: sistem desain v5 (menimpa token & gaya lama)
import './merah-putih.css'; // arah visual
import './beranda.css'; // skala layar lebar dan susunan beranda, dimuat paling akhir

void restoreLocale().then(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
));
