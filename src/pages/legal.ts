import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../styles/main.css';

import { ArrowLeft, Moon, ShieldCheck, Sun, createIcons } from 'lucide';
import { initThemeController } from '../utils/dom';

document.addEventListener('DOMContentLoaded', () => {
  initThemeController();
  createIcons({ icons: { ArrowLeft, Moon, ShieldCheck, Sun } });
});

