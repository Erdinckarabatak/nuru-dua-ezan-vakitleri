import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {PrayerMiniWidget} from './components/PrayerMiniWidget';
import './index.css';

createRoot(document.getElementById('root')!).render(new URLSearchParams(window.location.search).get("widget") === "1" ? <PrayerMiniWidget/> : <App />);
