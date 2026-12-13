import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { useSeasonalTheme, SeasonalThemeState } from './christmasTheme';
import {
  SnowfallOverlay,
  NewYearSparklesOverlay,
  ChristmasLightsGarland,
  NewYearLightsGarland,
  ChristmasPineBadgeIcon,
  NewYearStarBadgeIcon,
  SantaHatAccent,
  NewYearHatAccent,
} from './ChristmasTheme';

import {
  MapPin,
  Tag,
  FolderTree,
  FileCode2,
  Share2,
  WifiOff,
  Cpu,
  Smartphone,
  Monitor,
  Folder,
  FileText,
  CheckCircle2,
  Layers,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Mail,
  Phone,
  Menu,
  X,
  FileArchive,
  Compass,
  Building2,
  TreePine,
  HardHat,
  Search,
  Check,
  Minus
} from 'lucide-react';

const ANDROID_PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.gmsflorestal.geotag';
const WINDOWS_STORE_URL = 'https://apps.microsoft.com/detail/9n6thg5kv9nd?hl=pt-BR&gl=BR';
const PRIVACY_URL = 'https://gmsflorestal.com/gms-geotag/privacidade';
const TERMS_URL = 'https://gmsflorestal.com/gms-geotag/termos-de-uso';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 }
};

export default function GmsGeoTag() {
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  useEffect(() => {
    const originalTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc ? metaDesc.getAttribute('content') : '';

    document.title = 'GMS Geo Tag | Fotos georreferenciadas, KML, KMZ e organização por tags';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Transforme fotos georreferenciadas em KML/KMZ e organize fotografias automaticamente por tags com o GMS Geo Tag para Android e Windows.'
      );
    }

    // Set or update OpenGraph meta tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'GMS Geo Tag');

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', 'Fotos georreferenciadas, mapas e organização inteligente.');

    // Ensure MS Store badge script is loaded
    if (!document.querySelector('script[src="https://get.microsoft.com/badge/ms-store-badge.bundled.js"]')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://get.microsoft.com/badge/ms-store-badge.bundled.js';
      document.head.appendChild(script);
    }

    window.scrollTo(0, 0);

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) {
        metaDesc.setAttribute('content', originalDesc);
      }
    };
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-cyan-200 selection:text-blue-950 bg-slate-900 text-slate-100 overflow-x-hidden">
      {isChristmas && <SnowfallOverlay variant="dark" />}
      {isNewYear && <NewYearSparklesOverlay variant="dark" />}
      <GeoTagNavbar seasonal={seasonal} />
      <GeoTagHero seasonal={seasonal} />
      <WhatIsSection />
      <MainTwoFunctionsSection />
      <HowItWorksSection />
      <VisualExamplesSection />
      <AndroidSection />
      <WindowsSection />
      <BenefitsSection />
      <TargetAudienceSection />
      <ComparisonSection />
      <SecuritySection />
      <FinalCtaSection seasonal={seasonal} />
      <GeoTagFooter seasonal={seasonal} />
    </div>
  );
}

// Navigation Bar
function GeoTagNavbar({ seasonal }: { seasonal: SeasonalThemeState }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md shadow-xl py-3 text-white transition-colors duration-300 ${
      isChristmas
        ? 'bg-[#071a14]/92 border-b border-amber-400/25'
        : isNewYear
          ? 'bg-[#070d1c]/92 border-b border-amber-400/35'
          : 'bg-[#0B192C]/90 border-b border-blue-900/40'
    }`}>
      {isChristmas && <ChristmasLightsGarland />}
      {isNewYear && <NewYearLightsGarland />}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo & Product Name */}
        <Link to="/" className="flex items-center gap-3 group relative">
          <div className="relative">
            {isChristmas && (
              <SantaHatAccent className="w-6 h-5 absolute -top-[9px] -right-[6px] rotate-[18deg] z-10 drop-shadow" />
            )}
            {isNewYear && (
              <NewYearHatAccent className="w-6 h-5 absolute -top-[10px] -right-[5px] rotate-[18deg] z-10 drop-shadow" />
            )}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0B192C] rounded-[10px] flex items-center justify-center">
                <MapPin className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-white">GMS</span>
              <span className="text-xl font-bold tracking-tight text-cyan-400">Geo Tag</span>
            </div>
            <span className="text-[10px] font-semibold text-slate-400 -mt-1 tracking-wider uppercase">Android &amp; Windows</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-semibold">
          <a href="#sobre" className="text-slate-300 hover:text-cyan-400 transition-colors">O que é</a>
          <a href="#como-funciona" className="text-slate-300 hover:text-cyan-400 transition-colors">Como Funciona</a>
          <a href="#android" className="text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-emerald-400" />
            Android
          </a>
          <a href="#windows" className="text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
            <Monitor className="w-4 h-4 text-cyan-400" />
            Windows
          </a>
          <a href="#comparativo" className="text-slate-300 hover:text-cyan-400 transition-colors">Comparativo</a>
          
          <div className="h-4 w-[1px] bg-slate-700 mx-1" />
          
          <Link to="/" className="text-xs font-bold text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60 hover:bg-slate-800 transition-all">
            GMS Inventário →
          </Link>
          
          <a
            href={ANDROID_PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-5 py-2 rounded-full font-bold shadow-lg transition-all text-xs tracking-wide uppercase ${
              isChristmas
                ? 'bg-gradient-to-r from-red-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 shadow-red-600/25 text-white'
                : isNewYear
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 shadow-amber-500/25 text-slate-950'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-cyan-500/25 text-white'
            }`}
          >
            Baixar Agora
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0B192C] border-b border-blue-900/50 px-6 py-6 space-y-4"
          >
            <div className="flex flex-col space-y-3 font-semibold text-sm">
              <a
                href="#sobre"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-200 hover:text-cyan-400 transition-colors"
              >
                O que é o GMS Geo Tag
              </a>
              <a
                href="#como-funciona"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-200 hover:text-cyan-400 transition-colors"
              >
                Como Funciona
              </a>
              <a
                href="#android"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-200 hover:text-cyan-400 flex items-center gap-2"
              >
                <Smartphone className="w-4 h-4 text-emerald-400" />
                Versão Android (Google Play)
              </a>
              <a
                href="#windows"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-200 hover:text-cyan-400 flex items-center gap-2"
              >
                <Monitor className="w-4 h-4 text-cyan-400" />
                Versão Windows (Microsoft Store)
              </a>
              <a
                href="#comparativo"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-200 hover:text-cyan-400 transition-colors"
              >
                Comparativo de Recursos
              </a>
              
              <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-xs font-bold text-slate-400 hover:text-white"
                >
                  Ir para GMS Inventário
                </Link>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={ANDROID_PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-md"
                  >
                    <Smartphone className="w-4 h-4" />
                    Android
                  </a>
                  <a
                    href={WINDOWS_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs shadow-md"
                  >
                    <Monitor className="w-4 h-4" />
                    Windows
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// Store Badge Components with 100% Symmetrical and Balanced Dimensions
function GooglePlayBadge({ className = '' }: { className?: string }) {
  return (
    <a
      href={ANDROID_PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3.5 px-4 py-2.5 h-[54px] w-full sm:w-[210px] rounded-xl bg-[#090D16] hover:bg-[#111827] border border-slate-700/90 hover:border-emerald-500/70 text-white shadow-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] select-none ${className}`}
      title="Disponível no Google Play"
    >
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24">
        <path d="M3.6 1.8c-.4.4-.6 1-.6 1.8v16.8c0 .8.2 1.4.6 1.8l.1.1 9.4-9.4v-.2L3.7 1.7l-.1.1z" fill="#00C3FF" />
        <path d="M16.3 15.1l-3.2-3.2v-.2l3.2-3.2.1.1 3.8 2.2c1.1.6 1.1 1.6 0 2.2l-3.8 2.2-.1.1z" fill="#FFC800" />
        <path d="M13.1 11.7L3.6 22.2c.4.4 1 .4 1.7 0l11.1-6.3-3.3-4.2z" fill="#FF3A44" />
        <path d="M13.1 11.9l3.3-4.2L5.3 1.4c-.7-.4-1.3-.4-1.7 0l9.5 10.5z" fill="#00E676" />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Disponível no</span>
        <span className="text-[15px] font-bold text-white tracking-tight">Google Play</span>
      </div>
    </a>
  );
}

function MicrosoftStoreBadge({ className = '' }: { className?: string }) {
  return (
    <a
      href={WINDOWS_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3.5 px-4 py-2.5 h-[54px] w-full sm:w-[210px] rounded-xl bg-[#090D16] hover:bg-[#111827] border border-slate-700/90 hover:border-cyan-500/70 text-white shadow-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] select-none ${className}`}
      title="Baixar na Microsoft Store"
    >
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <path d="M8 8V5.5a4 4 0 0 1 8 0V8" stroke="#00A4EF" strokeWidth="2" strokeLinecap="round" />
        <rect x="3" y="7.5" width="18" height="14" rx="2.5" fill="#00A4EF" />
        <rect x="6.5" y="10.5" width="4.5" height="4.5" fill="#F25022" />
        <rect x="13" y="10.5" width="4.5" height="4.5" fill="#7FBA00" />
        <rect x="6.5" y="16" width="4.5" height="4" fill="#00A4EF" />
        <rect x="13" y="16" width="4.5" height="4" fill="#FFB900" />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Baixe na</span>
        <span className="text-[15px] font-bold text-white tracking-tight">Microsoft Store</span>
      </div>
    </a>
  );
}

// Hero Section
function GeoTagHero({ seasonal }: { seasonal: SeasonalThemeState }) {
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  return (
    <section className={`relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b ${
      isChristmas
        ? 'from-[#061811] via-[#0b261c] to-slate-900'
        : isNewYear
          ? 'from-[#060b19] via-[#0c1630] to-slate-900'
          : 'from-[#07111f] via-[#0B192C] to-slate-900'
    }`}>
      {/* Background Decorative Glows */}
      {isChristmas ? (
        <>
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-red-600/20 via-amber-500/15 to-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:28px_28px] opacity-20 pointer-events-none" />
        </>
      ) : isNewYear ? (
        <>
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-amber-400/20 via-yellow-300/15 to-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:28px_28px] opacity-20 pointer-events-none" />
        </>
      ) : (
        <>
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#1e3a8a_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
        </>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {isChristmas && (
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300 mb-5">
              <ChristmasPineBadgeIcon className="w-5 h-5 shrink-0" />
              <span>Feliz Natal</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="text-amber-300">Boas Festas da GMS Florestal</span>
            </div>
          )}
          {isNewYear && (
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300 mb-5">
              <NewYearStarBadgeIcon className="w-5 h-5 shrink-0" />
              <span>Feliz Ano Novo {seasonal.celebrationYear}</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="text-yellow-100">Boas Festas da GMS Florestal</span>
            </div>
          )}
          
          {/* Availability Pills */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-950/80 border border-cyan-500/30 text-xs font-bold text-cyan-300 shadow-inner mb-8"
          >
            <span className="text-slate-400 uppercase tracking-widest text-[10px]">Disponível para</span>
            <span className="inline-flex items-center gap-1 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded-md font-bold text-[11px]">
              <Smartphone className="w-3 h-3" /> Android
            </span>
            <span className="inline-flex items-center gap-1 bg-blue-950/80 border border-blue-400/40 text-blue-300 px-2 py-0.5 rounded-md font-bold text-[11px]">
              <Monitor className="w-3 h-3" /> Windows
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-[1.08] tracking-tight mb-6"
          >
            GMS <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">Geo Tag</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-200 mb-6 tracking-tight max-w-3xl"
          >
            Fotos georreferenciadas, mapas e organização inteligente.
          </motion.p>

          {/* Body Text */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl mb-10"
          >
            Transforme suas fotos com GPS em arquivos <strong>KML</strong> ou <strong>KMZ</strong> e organize grandes conjuntos de imagens automaticamente usando as tags gravadas nos arquivos.
          </motion.p>

          {/* Dual CTAs with Symmetrical Official Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full max-w-xl mx-auto"
          >
            <GooglePlayBadge />
            <MicrosoftStoreBadge />
          </motion.div>

          {/* Quick Pillars pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl pt-8 border-t border-slate-800/80 text-xs font-semibold text-slate-400"
          >
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Fotos → KML / KMZ</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Tags → Pastas</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <span>Processamento Local</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>100% Offline</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Section "O que é o GMS Geo Tag?"
function WhatIsSection() {
  return (
    <section id="sobre" className="py-24 bg-slate-900 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div {...fadeIn}>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest px-3 py-1 bg-cyan-950/60 border border-cyan-500/30 rounded-full inline-block mb-4">
              Visão Geral
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
              Organize suas fotos e leve seus registros para o mapa
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed font-normal mb-6">
              O GMS Geo Tag foi desenvolvido para simplificar o trabalho com fotografias georreferenciadas. O aplicativo lê coordenadas GPS e tags armazenadas nas imagens, permite filtrar e organizar grandes conjuntos de fotos e gera arquivos KML ou KMZ para utilização em mapas e softwares compatíveis.
            </p>
            <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/70 text-slate-300 text-sm sm:text-base leading-relaxed">
              <strong className="text-cyan-300 font-semibold">Aplicação direta: </strong>
              Uma ferramenta útil para atividades de campo, inspeções, levantamentos, obras, inventários, meio ambiente, rodovias, geoprocessamento e documentação técnica.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Two Main Features Section
function MainTwoFunctionsSection() {
  return (
    <section className="py-20 bg-[#07111f] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest px-3 py-1 bg-emerald-950/60 border border-emerald-500/30 rounded-full inline-block mb-3">
            Recursos Principais
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Duas soluções essenciais em um único software
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1 */}
          <motion.div
            {...fadeIn}
            className="group relative bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-blue-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl hover:border-cyan-400/60 transition-all flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/15 transition-all" />
            
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 mb-6">
                <MapPin className="w-7 h-7" />
              </div>

              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 block">Mapeamento Geográfico</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight">
                Fotos georreferenciadas → KML/KMZ
              </h3>

              <p className="text-slate-300 leading-relaxed text-base mb-8">
                Selecione fotografias com coordenadas GPS e transforme seus registros em arquivos KML ou KMZ.
              </p>

              <div className="space-y-3 mb-8 pt-6 border-t border-slate-700/60">
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Localização precisa das fotos no mapa com visualização geográfica</span>
                </div>
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Geração rápida de arquivos KML leves para compartilhamento</span>
                </div>
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Geração de pacotes KMZ com as imagens incorporadas no arquivo</span>
                </div>
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Compatibilidade total com Google Earth, QGIS, ArcGIS e softwares GIS</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 flex items-center justify-between text-xs font-bold text-slate-400">
              <span>FORMATOS GERADOS</span>
              <div className="flex gap-2">
                <span className="bg-blue-900/60 text-cyan-300 px-2.5 py-1 rounded-md border border-cyan-500/30">.KML</span>
                <span className="bg-blue-900/60 text-cyan-300 px-2.5 py-1 rounded-md border border-cyan-500/30">.KMZ</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            {...fadeIn}
            className="group relative bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-emerald-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl hover:border-emerald-400/60 transition-all flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/15 transition-all" />
            
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 mb-6">
                <FolderTree className="w-7 h-7" />
              </div>

              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 block">Automação de Arquivos</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight">
                Tags → Pastas organizadas
              </h3>

              <p className="text-slate-300 leading-relaxed text-base mb-8">
                Use as tags gravadas nas fotografias para criar automaticamente pastas e subpastas.
              </p>

              <div className="space-y-3 mb-8 pt-6 border-t border-slate-700/60">
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Filtro inteligente e leitura automática de tags dos metadados EXIF</span>
                </div>
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Múltiplos níveis de organização hierárquica personalizada</span>
                </div>
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Prévia dinâmica em árvore antes de executar a organização</span>
                </div>
                <div className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Organização automática instantânea e geração de ZIP para compartilhamento</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 flex items-center justify-between text-xs font-bold text-slate-400">
              <span>ESTRUTURA GERADA</span>
              <div className="flex gap-2">
                <span className="bg-emerald-900/60 text-emerald-300 px-2.5 py-1 rounded-md border border-emerald-500/30">Pastas</span>
                <span className="bg-emerald-900/60 text-emerald-300 px-2.5 py-1 rounded-md border border-emerald-500/30">.ZIP</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// How it Works Section (3 steps)
function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      title: 'Selecione as fotos',
      desc: 'Importe suas fotografias e deixe o GMS Geo Tag identificar GPS e tags.',
      icon: Search,
      color: 'from-blue-600 to-cyan-500',
      tag: 'Leitura EXIF / GPS'
    },
    {
      num: '02',
      title: 'Escolha o que fazer',
      desc: 'Gere um mapa KML/KMZ ou defina os níveis de organização por tags.',
      icon: Layers,
      color: 'from-cyan-500 to-emerald-500',
      tag: 'KML, KMZ ou Pastas'
    },
    {
      num: '03',
      title: 'Exporte e compartilhe',
      desc: 'Salve seus arquivos organizados, KML, KMZ ou ZIP e utilize-os no seu trabalho.',
      icon: Share2,
      color: 'from-emerald-500 to-teal-600',
      tag: 'Pronto para Relatórios'
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest px-3 py-1 bg-cyan-950/60 border border-cyan-500/30 rounded-full inline-block mb-3">
            Fluxo Simplificado
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Como funciona o GMS Geo Tag
          </h2>
          <p className="text-slate-400 text-sm mt-3">Três etapas rápidas para automatizar seu fluxo de fotos técnicas.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                {...fadeIn}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative bg-slate-800/70 border border-slate-700/80 rounded-3xl p-8 shadow-xl hover:border-slate-600 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${step.color} flex items-center justify-center text-white shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-slate-700 tracking-tight">{step.num}</span>
                  </div>

                  <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider mb-2 block">{step.tag}</span>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Visual Examples (Tree and KML flow)
function VisualExamplesSection() {
  return (
    <section className="py-24 bg-[#07111f] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Example 1: Folder Tree Organization */}
          <motion.div {...fadeIn} className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-bold uppercase tracking-wider">
              <FolderTree className="w-3.5 h-3.5" /> Exemplo de Estrutura
            </div>
            
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Da tag para a pasta automaticamente
            </h3>
            
            <p className="text-slate-300 text-base leading-relaxed">
              Defina os níveis e o GMS Geo Tag monta a hierarquia para você. O sistema processa as tags salvas na foto e cria pastas estruturadas instantaneamente.
            </p>

            {/* Tree UI Box */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 shadow-2xl font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto">
              <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-800 text-slate-400 text-xs font-sans">
                <Folder className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-slate-300">Estrutura de Pastas Gerada</span>
              </div>
              
              <div className="space-y-1.5 text-slate-300">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <Folder className="w-4 h-4 text-emerald-400" />
                  <span>Fotos selecionadas/</span>
                </div>
                <div className="pl-5 flex items-center gap-2 text-cyan-300 font-bold">
                  <span className="text-slate-600">└──</span>
                  <Folder className="w-4 h-4 text-cyan-400" />
                  <span>Uruçuí/</span>
                </div>
                <div className="pl-10 flex items-center gap-2 text-blue-300 font-semibold">
                  <span className="text-slate-600">├──</span>
                  <Folder className="w-4 h-4 text-blue-400" />
                  <span>PI-247/</span>
                </div>
                <div className="pl-16 flex items-center gap-2 text-slate-200">
                  <span className="text-slate-600">├──</span>
                  <Folder className="w-4 h-4 text-amber-400" />
                  <span>Censo/</span>
                </div>
                <div className="pl-24 flex items-center gap-2 text-slate-400 text-xs">
                  <span className="text-slate-600">├──</span>
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span>foto001.jpg</span>
                </div>
                <div className="pl-24 flex items-center gap-2 text-slate-400 text-xs">
                  <span className="text-slate-600">└──</span>
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span>foto002.jpg</span>
                </div>
                <div className="pl-16 flex items-center gap-2 text-slate-300">
                  <span className="text-slate-600">└──</span>
                  <Folder className="w-4 h-4 text-slate-500" />
                  <span>Não Especificado/</span>
                </div>
                <div className="pl-24 flex items-center gap-2 text-slate-400 text-xs">
                  <span className="text-slate-600">└──</span>
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span>foto003.jpg</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Example 2: KML / KMZ Flow */}
          <motion.div {...fadeIn} className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950/70 border border-blue-500/30 text-cyan-300 rounded-full text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" /> Mapeamento KML
            </div>
            
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Do registro fotográfico ao mapa
            </h3>
            
            <p className="text-slate-300 text-base leading-relaxed">
              Integração direta entre o registro em campo e o seu software GIS preferido.
            </p>

            {/* Pipeline Visual Component */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5 items-stretch text-center">
                
                {/* 1. FOTO */}
                <div className="bg-slate-800/90 border border-slate-700/80 p-3 rounded-xl flex flex-col items-center justify-center min-w-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">ORIGEM</span>
                  <div className="text-xs sm:text-sm font-black text-white flex items-center justify-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" /> FOTO
                  </div>
                </div>

                {/* 2. GPS */}
                <div className="bg-slate-800/90 border border-slate-700/80 p-3 rounded-xl flex flex-col items-center justify-center min-w-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">METADADOS</span>
                  <div className="text-xs sm:text-sm font-black text-emerald-400 flex items-center justify-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> GPS
                  </div>
                </div>

                {/* 3. MOTOR */}
                <div className="col-span-2 sm:col-span-1 bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-xl flex flex-col items-center justify-center shadow-lg shadow-cyan-500/20 border border-cyan-400/30 min-w-0">
                  <span className="text-[10px] font-extrabold text-cyan-100 uppercase tracking-wider mb-1">MOTOR</span>
                  <div className="text-xs sm:text-sm font-black text-white whitespace-nowrap">GMS Geo Tag</div>
                </div>

                {/* 4. SAÍDA */}
                <div className="bg-slate-800/90 border border-slate-700/80 p-3 rounded-xl flex flex-col items-center justify-center min-w-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">SAÍDA</span>
                  <div className="text-xs sm:text-sm font-black text-cyan-300 whitespace-nowrap">KML / KMZ</div>
                </div>

                {/* 5. DESTINO */}
                <div className="bg-emerald-950/70 border border-emerald-500/40 p-3 rounded-xl flex flex-col items-center justify-center min-w-0">
                  <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider mb-1">DESTINO</span>
                  <div className="text-xs sm:text-sm font-black text-white flex items-center justify-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> MAPA
                  </div>
                </div>

              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Compatível com Google Earth, ArcGIS, QGIS, Google Maps e CAD/GIS.</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Android Specific Section
function AndroidSection() {
  const highlights = [
    'Seleção múltipla de fotos da galeria',
    'Seleção de pasta inteira de registros',
    'Receber fotos diretamente pelo menu Compartilhar do Android',
    'Leitura instantânea de coordenadas GPS',
    'Leitura e identificação de tags armazenadas',
    'Exportação de arquivos KML e KMZ completos',
    'Organização por múltiplos níveis hierárquicos',
    'Geração automática de arquivo compactado (.ZIP)',
    'Compartilhamento ágil para WhatsApp, Drive e e-mail',
    'Funcionamento offline nas principais funções em campo'
  ];

  return (
    <section id="android" className="py-24 bg-gradient-to-b from-slate-900 to-[#07111f] border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <motion.div {...fadeIn} className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-4 h-4" /> Versão Mobile
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              GMS Geo Tag no Android
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed font-normal">
              <strong>Leve o GMS Geo Tag para o campo.</strong> Selecione fotos diretamente da galeria, confira GPS e tags, gere KML/KMZ e organize seus arquivos pelo celular.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <GooglePlayBadge />
            </div>
          </motion.div>

          {/* Right Card with Working Dynamic QR Code */}
          <motion.div {...fadeIn} className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm bg-gradient-to-b from-slate-800 to-slate-900 border border-emerald-500/30 rounded-3xl p-8 shadow-2xl text-center">
              
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">Instalar no Android</h3>
              <p className="text-xs text-slate-400 mb-6">Escaneie o QR Code com a câmera do seu celular para abrir diretamente na Google Play Store:</p>

              {/* Dynamic Functional Scannable QR Code */}
              <div className="bg-white p-4 rounded-2xl shadow-xl inline-flex items-center justify-center mb-6 border border-slate-200">
                <QRCodeSVG
                  value={ANDROID_PLAY_STORE_URL}
                  size={180}
                  level="H"
                  includeMargin={false}
                  bgColor="#FFFFFF"
                  fgColor="#064e3b"
                />
              </div>

              <div className="text-[11px] text-slate-400">
                Compatível com smartphones e tablets Android.
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Windows Specific Section
function WindowsSection() {
  const highlights = [
    'Leitura de coordenadas GPS e metadados EXIF',
    'Leitura rápida de tags gravadas nas fotos',
    'Total compatibilidade com as “Marcas” reconhecidas pelo Windows Explorer',
    'Filtro flexível por tags com visualização em grade',
    'Organização instantânea em pastas e subpastas locais',
    'Múltiplos níveis de estrutura personalizada',
    'Prévia dinâmica e interativa da estrutura antes de aplicar',
    'Geração direta de arquivos KML e KMZ',
    'Processamento 100% local com alta performance no PC',
    'Distribuição segura e atualizações pela Microsoft Store'
  ];

  return (
    <section id="windows" className="py-24 bg-[#07111f] border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Decorative Window Mockup */}
          <motion.div {...fadeIn} className="lg:col-span-5 order-2 lg:order-1">
            <div className="w-full bg-gradient-to-b from-slate-800 to-slate-900 border border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
              
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5 text-cyan-400" /> GMS Geo Tag - Desktop
                </div>
                <div className="text-xs text-slate-500 font-mono">v1.0</div>
              </div>

              {/* Window Content */}
              <div className="space-y-4">
                <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-800">
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="text-slate-400 font-semibold">Volume de Fotos</span>
                    <span className="text-cyan-400 font-bold">1.420 imagens</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-500 mt-2">
                    <span>GPS Identificado: 100%</span>
                    <span>Marcas/Tags: 100%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 text-center">
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Saída KML/KMZ</div>
                    <div className="font-extrabold text-white mt-1">Google Earth / GIS</div>
                  </div>
                  <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 text-center">
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Pastas do Windows</div>
                    <div className="font-extrabold text-white mt-1">Organização Local</div>
                  </div>
                </div>

                <div className="p-3 bg-blue-950/40 border border-blue-500/20 rounded-xl text-[11px] text-slate-300 leading-relaxed">
                  ✓ Reconhece nativamente as <strong>Marcas</strong> adicionadas pelo Windows Explorer e softwares de edição fotográfica.
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Text */}
          <motion.div {...fadeIn} className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/40 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Monitor className="w-4 h-4" /> Versão Desktop
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              GMS Geo Tag para Windows
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed font-normal">
              <strong>Organize grandes volumes de fotografias no computador</strong> e transforme fotos georreferenciadas em KML/KMZ com uma interface feita para produtividade e alta velocidade de processamento.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <MicrosoftStoreBadge />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Benefits Grid Section (6 items)
function BenefitsSection() {
  const benefits = [
    {
      title: 'Processamento local',
      desc: 'As principais operações acontecem no próprio dispositivo com total rapidez e sigilo.',
      icon: Cpu,
      color: 'text-cyan-400'
    },
    {
      title: 'Trabalho offline',
      desc: 'Use as principais ferramentas mesmo sem conexão constante com a internet em áreas remotas.',
      icon: WifiOff,
      color: 'text-emerald-400'
    },
    {
      title: 'GPS das fotografias',
      desc: 'Aproveite as coordenadas já gravadas automaticamente nos metadados da sua câmera ou celular.',
      icon: MapPin,
      color: 'text-blue-400'
    },
    {
      title: 'Organização automática',
      desc: 'Reduza horas de trabalho manual renomeando ou separando grandes volumes de fotos.',
      icon: FolderTree,
      color: 'text-amber-400'
    },
    {
      title: 'KML e KMZ',
      desc: 'Transforme registros fotográficos em dados prontos para análise espacial no mapa.',
      icon: FileCode2,
      color: 'text-cyan-400'
    },
    {
      title: 'Android + Windows',
      desc: 'Use a plataforma mais adequada para cada etapa do trabalho: campo ou escritório.',
      icon: Layers,
      color: 'text-emerald-400'
    }
  ];

  return (
    <section className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest px-3 py-1 bg-cyan-950/60 border border-cyan-500/30 rounded-full inline-block mb-3">
            Vantagens Técnicas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Projetado para desempenho, autonomia e precisão
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                {...fadeIn}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-800/80 border border-slate-700/70 hover:border-slate-600 rounded-2xl p-7 shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mb-5 border border-slate-700/60">
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{item.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Target Audience (Público de Uso)
function TargetAudienceSection() {
  const sectors = [
    { name: 'Engenharia', icon: Building2 },
    { name: 'Meio Ambiente', icon: TreePine },
    { name: 'Inventário Florestal', icon: TreePine },
    { name: 'Fiscalização', icon: ShieldCheck },
    { name: 'Inspeções', icon: Search },
    { name: 'Rodovias', icon: Compass },
    { name: 'Obras & Construção', icon: HardHat },
    { name: 'Geoprocessamento', icon: MapPin },
    { name: 'Documentação Técnica', icon: FileText },
    { name: 'Levantamentos em Campo', icon: FolderTree }
  ];

  return (
    <section className="py-24 bg-[#07111f] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest px-3 py-1 bg-emerald-950/60 border border-emerald-500/30 rounded-full inline-block mb-3">
            Público de Uso
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Feito para quem trabalha com registros de campo
          </h2>
          <p className="text-slate-300 text-base">
            Uma solução versátil e direta para qualquer profissional ou empresa que lida com fotos georreferenciadas e documentação visual técnica.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3.5 max-w-4xl mx-auto">
          {sectors.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.name}
                className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-all shadow-md text-sm font-semibold"
              >
                <Icon className="w-4 h-4 text-cyan-400" />
                <span>{sec.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Comparison Table Section (Android x Windows)
function ComparisonSection() {
  const features = [
    { feature: 'Leitura de GPS', android: true, windows: true },
    { feature: 'Leitura e identificação de Tags', android: true, windows: true },
    { feature: 'Geração de KML', android: true, windows: true },
    { feature: 'Geração de KMZ', android: true, windows: true },
    { feature: 'Organização por tags', android: true, windows: true },
    { feature: 'Múltiplos níveis de pastas', android: true, windows: true },
    { feature: 'Trabalho móvel (em campo)', android: true, windows: false },
    { feature: 'Integração nativa com Windows Explorer', android: false, windows: true }
  ];

  return (
    <section id="comparativo" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest px-3 py-1 bg-cyan-950/60 border border-cyan-500/30 rounded-full inline-block mb-3">
            Tabela de Recursos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comparativo Android × Windows
          </h2>
          <p className="text-slate-400 text-sm mt-3">Escolha a plataforma ideal ou utilize ambas para o ciclo completo de trabalho.</p>
        </div>

        <div className="bg-slate-800/90 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/80 border-b border-slate-700">
                  <th className="py-5 px-6 font-bold text-slate-300 text-sm">Recurso</th>
                  <th className="py-5 px-6 font-extrabold text-emerald-400 text-sm text-center w-36 sm:w-44">
                    <div className="flex items-center justify-center gap-1.5">
                      <Smartphone className="w-4 h-4" /> Android
                    </div>
                  </th>
                  <th className="py-5 px-6 font-extrabold text-cyan-400 text-sm text-center w-36 sm:w-44">
                    <div className="flex items-center justify-center gap-1.5">
                      <Monitor className="w-4 h-4" /> Windows
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60 text-sm">
                {features.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-700/30 transition-colors">
                    <td className="py-4 px-6 font-medium text-slate-200">{row.feature}</td>
                    <td className="py-4 px-6 text-center">
                      {row.android ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-slate-600">
                          <Minus className="w-4 h-4" />
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {row.windows ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-950/80 border border-cyan-500/40 text-cyan-400">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-slate-600">
                          <Minus className="w-4 h-4" />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

// Security and Privacy Section
function SecuritySection() {
  return (
    <section className="py-20 bg-[#07111f] border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div {...fadeIn} className="bg-slate-800/60 border border-slate-700/80 rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
            Suas fotos permanecem sob seu controle
          </h2>

          <p className="text-slate-300 text-base leading-relaxed max-w-2xl mx-auto mb-8">
            O GMS Geo Tag foi projetado para realizar suas principais operações localmente. Fotos, coordenadas e tags são utilizadas para executar as ações solicitadas pelo usuário, garantindo privacidade e total autonomia para seu fluxo de trabalho.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
            <a
              href={PRIVACY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4 flex items-center gap-1.5"
            >
              Política de Privacidade <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span className="text-slate-600">•</span>
            <a
              href={TERMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4 flex items-center gap-1.5"
            >
              Termos de Uso <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCtaSection({ seasonal }: { seasonal: SeasonalThemeState }) {
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  return (
    <section className={`py-24 bg-gradient-to-b border-t border-slate-800 relative overflow-hidden ${
      isChristmas
        ? 'from-[#071a14] to-[#0b261c]'
        : isNewYear
          ? 'from-[#060b19] to-[#0d1730]'
          : 'from-[#07111f] to-[#0B192C]'
    }`}>
      {/* Background glow */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] rounded-full blur-3xl pointer-events-none ${
        isChristmas
          ? 'bg-gradient-to-r from-red-600/15 via-amber-400/15 to-emerald-500/15'
          : isNewYear
            ? 'bg-gradient-to-r from-amber-400/20 via-yellow-300/15 to-blue-500/15'
            : 'bg-gradient-to-r from-blue-600/15 via-cyan-500/15 to-emerald-500/10'
      }`} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <div className="max-w-3xl mx-auto mb-14">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-6">
            Escolha sua plataforma
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            Comece agora a organizar suas fotos e transformar registros georreferenciados em mapas com total agilidade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Card Android */}
          <motion.div
            {...fadeIn}
            className="bg-slate-800/90 border border-emerald-500/30 rounded-3xl p-8 shadow-2xl flex flex-col justify-between text-left hover:border-emerald-400/60 transition-all group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-600/30">
                <Smartphone className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Android</div>
              <h3 className="text-2xl font-black text-white mb-3">GMS Geo Tag Mobile</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Leve o aplicativo no smartphone para campo e gere KML e ZIP na hora.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-start min-h-[58px]">
              <GooglePlayBadge />
            </div>
          </motion.div>

          {/* Card Windows */}
          <motion.div
            {...fadeIn}
            className="bg-slate-800/90 border border-cyan-500/30 rounded-3xl p-8 shadow-2xl flex flex-col justify-between text-left hover:border-cyan-400/60 transition-all group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-600/30">
                <Monitor className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">Windows</div>
              <h3 className="text-2xl font-black text-white mb-3">GMS Geo Tag Desktop</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Organize grandes volumes de fotos no computador com rapidez e precisão.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-start min-h-[58px]">
              <MicrosoftStoreBadge />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function GeoTagFooter({ seasonal }: { seasonal: SeasonalThemeState }) {
  const [contactOpen, setContactOpen] = useState(false);
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  return (
    <footer className={`text-slate-400 py-16 border-t border-slate-800/80 ${
      isChristmas ? 'bg-[#04120d]' : isNewYear ? 'bg-[#040814]' : 'bg-[#050C16]'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-[2px]">
                <div className="w-full h-full bg-[#0B192C] rounded-[10px] flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                GMS <span className="text-cyan-400">Geo Tag</span>
              </span>
            </div>
            <p className="font-medium text-sm leading-relaxed max-w-sm mb-6 text-slate-400">
              Solução especializada em fotografias georreferenciadas, criação de arquivos KML/KMZ e organização inteligente por tags para Android e Windows.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/gms-florestal"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800/80 flex items-center justify-center hover:bg-blue-900/60 text-slate-400 hover:text-cyan-300 transition-colors font-bold text-sm border border-slate-700"
              >
                in
              </a>
              <a
                href="https://www.instagram.com/gmsinventario?igsh=MWl6d2djcTM1ODZ6YQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800/80 flex items-center justify-center hover:bg-blue-900/60 text-slate-400 hover:text-cyan-300 transition-colors font-bold text-sm border border-slate-700"
              >
                ig
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-tight">Downloads</h4>
            <ul className="space-y-3 font-medium text-sm">
              <li>
                <a href={ANDROID_PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> Google Play (Android)
                </a>
              </li>
              <li>
                <a href={WINDOWS_STORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5 text-cyan-400" /> Microsoft Store (Windows)
                </a>
              </li>
              <li>
                <Link to="/" className="hover:text-cyan-400 transition-colors">
                  GMS Inventário Florestal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-tight">Institucional</h4>
            <ul className="space-y-3 font-medium text-sm flex flex-col items-start">
              <li>
                <a href="https://gmsflorestal.com/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                  Sobre nós (GMS Florestal)
                </a>
              </li>
              <li className="w-full">
                <button
                  onClick={() => setContactOpen(!contactOpen)}
                  className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors outline-none"
                >
                  Contato
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${contactOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
                </button>
                <AnimatePresence>
                  {contactOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden w-full"
                    >
                      <div className="pt-3 pb-1 space-y-3 pl-3 border-l-[1.5px] border-slate-700 ml-1 mt-1">
                        <a href="mailto:gmsflorestal+suporte@gmail.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors group text-xs">
                          <Mail className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                          <span className="truncate">gmsflorestal+suporte@gmail.com</span>
                        </a>
                        <a href="https://wa.me/5589994249016" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cyan-400 transition-colors group text-xs">
                          <Phone className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                          <span>(89) 99424-9016</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
              <li>
                <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
          <p>© {new Date().getFullYear()} GMS Florestal Ltda. Todos os direitos reservados.</p>
          <p>
            {isChristmas
              ? 'GMS Geo Tag — Boas Festas e Feliz Natal!'
              : isNewYear
                ? `GMS Geo Tag — Feliz Ano Novo ${seasonal.celebrationYear}!`
                : 'GMS Geo Tag — Fotos georreferenciadas e mapas inteligentes.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
