import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../styles/main.css';

import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Layers,
  Lock,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
  createIcons
} from 'lucide';

import { initPackageEnquiryModal } from '../components/packageEnquiryModal';
import { renderPricingExperience } from '../components/pricingSection';
import { bindSharedSiteShell } from '../components/siteShell';

const PRICING_ICONS = {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Layers,
  Lock,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  X
};

function refreshIcons(): void {
  createIcons({ icons: PRICING_ICONS });
}

document.addEventListener('DOMContentLoaded', () => {
  bindSharedSiteShell();

  const openPackageModal = initPackageEnquiryModal({ refreshIcons });
  const pricingMount = document.getElementById('pricingSectionMount');
  if (pricingMount) {
    renderPricingExperience(pricingMount, {
      headingLevel: 'h1',
      onSelectPackage: openPackageModal,
      refreshIcons
    });
  }

  refreshIcons();
});
