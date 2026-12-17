import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../styles/main.css';

import { ArrowLeft, Moon, ShieldCheck, Sun, createIcons } from 'lucide';
import { initThemeController } from '../utils/dom';
import { initGtm } from '../utils/gtm';

document.addEventListener('DOMContentLoaded', () => {
  initGtm();
  initThemeController();
  createIcons({ icons: { ArrowLeft, Moon, ShieldCheck, Sun } });
});

