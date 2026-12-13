import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { LOGO_TOP, LOGO_BOTTOM } from './logos';
import mapImage2 from './assets/images/regenerated_image_1781494397041.png';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfUse from './TermsOfUse';
import GmsGeoTag from './GmsGeoTag';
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
  WifiOff,
  Calculator,
  FileSpreadsheet,
  Settings,
  ShieldAlert,
  Map as MapIcon,
  CheckCircle2,
  ChevronRight,
  Download,
  Check,
  Share2,
  Menu,
  X,
  Leaf,
  PieChart,
  ScanLine,
  Barcode,
  ChevronLeft,
  Search,
  Plus,
  TreePine,
  Navigation,
  Info,
  Mail,
  Phone,
  ChevronDown,
  MapPin,
  Smartphone,
  Monitor,
  TriangleAlert,
  FileText
} from 'lucide-react';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.gmsflorestal.inventario&pcampaignid=web_share';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 }
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app-inventario-florestal" element={<LandingPage />} />
      <Route path="/gms-geotag" element={<GmsGeoTag />} />
      <Route path="/geotag" element={<GmsGeoTag />} />
      <Route path="/privacidade" element={<PrivacyPolicy />} />
      <Route path="/termos" element={<TermsOfUse />} />
    </Routes>
  );
}

function AutoSlidingGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let slideInterval: number;
    let currentIndex = 0;
    const totalSlides = 8; // dash-1 to dash-8

    const startSliding = () => {
      slideInterval = window.setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        if (scrollContainer) {
           const slideWidth = scrollContainer.clientWidth;
           scrollContainer.scrollTo({
             left: currentIndex * slideWidth,
             behavior: 'smooth'
           });
        }
      }, 3000); // Change slide every 3 seconds
    };

    startSliding();

    return () => clearInterval(slideInterval);
  }, []);

  return (
    <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] bg-slate-100 rounded-[3rem] overflow-hidden border border-slate-200 shadow-inner group">
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory h-full w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x"
        style={{ scrollBehavior: 'smooth' }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((imgNum) => (
          <div key={imgNum} className="min-w-full h-full snap-center flex items-center justify-center p-6 sm:p-10 shrink-0">
             <img 
               src={`/dash-${imgNum}.jpeg`} 
               alt={`Dashboard Estatístico - Tela ${imgNum}`}
               className="max-h-full max-w-full object-contain rounded-2xl shadow-xl shadow-slate-300/50 border border-slate-200 bg-white"
               onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if(parent) {
                    parent.innerHTML = `<div class="text-center text-slate-400 text-sm font-medium border-2 border-dashed border-slate-300 rounded-2xl w-full h-full flex flex-col items-center justify-center p-6">Imagem dash-${imgNum}.jpeg não encontrada.<br/><span class="text-xs font-normal mt-2">Faça o upload na pasta /public</span></div>`;
                  }
               }}
             />
          </div>
        ))}
      </div>
    </div>
  );
}

function LandingPage() {
  const seasonal = useSeasonalTheme();
  const { theme } = seasonal;
  const isChristmas = theme === 'christmas';
  const isNewYear = theme === 'newyear';

  return (
    <div
      className={`min-h-screen font-sans ${
        isChristmas
          ? 'selection:bg-emerald-200 selection:text-emerald-950 bg-[#f6f8f6]'
          : isNewYear
            ? 'selection:bg-amber-200 selection:text-slate-950 bg-[#f8f7f3]'
            : 'selection:bg-brand-blue-200 selection:text-brand-blue-900 bg-brand-bg'
      }`}
    >
      {isChristmas && <SnowfallOverlay variant="light" />}
      {isNewYear && <NewYearSparklesOverlay variant="light" />}
      <Navbar seasonal={seasonal} />
      <Hero seasonal={seasonal} />
      <Benefits seasonal={seasonal} />
      <Features />
      <Reports seasonal={seasonal} />
      <Pricing seasonal={seasonal} />
      <FAQ seasonal={seasonal} />
      <Footer seasonal={seasonal} />
    </div>
  );
}

function Navbar({ seasonal }: { seasonal: SeasonalThemeState }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 shadow-md py-3 text-white transition-colors duration-300 ${
      isChristmas
        ? 'bg-gradient-to-r from-[#0e3a25] via-[#145034] to-[#0e3a25] border-b border-amber-400/30'
        : isNewYear
          ? 'bg-gradient-to-r from-[#0b132b] via-[#152244] to-[#0b132b] border-b border-amber-400/40'
          : 'bg-[#1655af]'
    }`}>
      {isChristmas && <ChristmasLightsGarland />}
      {isNewYear && <NewYearLightsGarland />}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 relative">
          <div className="relative">
            {isChristmas && (
              <SantaHatAccent className="w-6 h-5 absolute -top-[8px] -right-[4px] rotate-[16deg] z-10 drop-shadow" />
            )}
            {isNewYear && (
              <NewYearHatAccent className="w-6 h-5 absolute -top-[10px] -right-[3px] rotate-[16deg] z-10 drop-shadow" />
            )}
            <img src={LOGO_TOP} alt="GMS Inventário Logo" className="w-10 h-10 object-contain" width="40" height="40" fetchPriority="high" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            GMS Inventário
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium">
          <a href="#benefits" className="text-white/80 hover:text-white transition-colors">Benefícios</a>
          <a href="#features" className="text-white/80 hover:text-white transition-colors">Funcionalidades</a>
          <a href="#pricing" className="text-white/80 hover:text-white transition-colors">Planos</a>
          
          <Link 
            to="/gms-geotag" 
            className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <MapPin className="w-4 h-4 opacity-70" />
            Conheça também o GMS Geo Tag
          </Link>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-5 py-2 rounded-full transition-all text-sm font-bold shadow-sm ${
              isChristmas
                ? 'bg-white text-[#145034] hover:bg-amber-50'
                : isNewYear
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  : 'bg-white text-[#1655af] hover:bg-slate-50'
            }`}
          >
            Baixar na Google Play
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-xl text-white transition-colors ${
            isChristmas
              ? 'hover:bg-emerald-800/60'
              : isNewYear
                ? 'hover:bg-slate-800/70'
                : 'hover:bg-blue-700/50'
          }`}
          aria-label="Menu principal"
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
            className={`md:hidden border-t px-6 py-5 space-y-4 ${
              isChristmas
                ? 'bg-[#0b301f] border-amber-400/20'
                : isNewYear
                  ? 'bg-[#0b132b] border-amber-400/25'
                  : 'bg-[#12448d] border-blue-400/20'
            }`}
          >
            <div className="flex flex-col space-y-3 font-semibold text-sm">
              <Link
                to="/gms-geotag"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-white/90 hover:text-white flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 opacity-70" />
                <span>Conheça também o GMS Geo Tag</span>
              </Link>
              
              <a
                href="#benefits"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-white/90 hover:text-white"
              >
                Benefícios
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-white/90 hover:text-white"
              >
                Funcionalidades
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-white/90 hover:text-white"
              >
                Planos
              </a>
              
              <div className="pt-2">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm shadow-md ${
                    isChristmas
                      ? 'bg-white text-[#145034]'
                      : isNewYear
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white text-[#1655af]'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  Baixar GMS Inventário
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero({ seasonal }: { seasonal: SeasonalThemeState }) {
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  return (
    <section className={`relative pt-20 pb-0 overflow-hidden lg:h-[800px] ${
      isChristmas ? 'bg-[#f6f8f6]' : isNewYear ? 'bg-[#f8f7f3]' : 'bg-brand-bg'
    }`}>
      <div className={`flex flex-col lg:flex-row h-full max-w-7xl mx-auto bg-white lg:shadow-2xl lg:overflow-hidden relative z-10 w-full mb-10 mt-6 lg:rounded-2xl border-x ${
        isChristmas ? 'border-emerald-100' : isNewYear ? 'border-amber-100' : 'border-slate-100'
      }`}>
        
        {/* Left Content */}
        <div className="w-full lg:w-7/12 px-6 md:px-12 py-16 lg:py-24 flex flex-col justify-center relative z-10 bg-white">
          <div>
            {isChristmas && (
              <div className="flex items-center gap-2 text-sm font-semibold text-[#145034] mb-4">
                <ChristmasPineBadgeIcon className="w-5 h-5 shrink-0" />
                <span>Feliz Natal</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#b91c1c]">Boas Festas da GMS Florestal</span>
              </div>
            )}
            {isNewYear && (
              <div className="flex items-center gap-2 text-sm font-semibold text-[#b45309] mb-4">
                <NewYearStarBadgeIcon className="w-5 h-5 shrink-0" />
                <span>Feliz Ano Novo {seasonal.celebrationYear}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#0f172a]">Boas Festas da GMS Florestal</span>
              </div>
            )}
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              GMS Inventário, <br className="hidden md:block" />
              <span className={
                isChristmas
                  ? 'text-[#145034]'
                  : isNewYear
                    ? 'text-[#b45309]'
                    : 'text-brand-blue-600'
              }>seu aplicativo para Inventário Florestal</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              Organize a coleta de dados em campo, registre parcelas, árvores e fustes, utilize GPS, importe e exporte arquivo em KML, gere análises e relatórios técnicos em Excel e PDF, com estatística amostral, fitossociologia, volume por parcela e espécie, famílias botânicas, gráficos e outros indicadores florestais.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-8 py-4 rounded-xl text-lg font-bold shadow-lg transition-all w-full sm:w-auto text-center ${
                  isChristmas
                    ? 'bg-[#b91c1c] hover:bg-[#991b1b] text-white shadow-red-700/25'
                    : isNewYear
                      ? 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-amber-500/25'
                      : 'bg-brand-blue-500 hover:bg-brand-blue-600 text-white shadow-brand-blue-500/30'
                }`}
              >
                Baixar na Google Play
              </a>
              <a href="#features" className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-8 py-4 rounded-xl text-lg font-bold transition-all w-full sm:w-auto text-center">
                Conheça todos os recursos
              </a>
            </div>
            <div className="text-sm text-slate-400 font-medium sm:block">
              Desenvolvido por especialistas da <strong className="text-brand-green-600">GMS Florestal Ltda</strong>.
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className={`w-full lg:w-5/12 relative overflow-hidden flex items-center justify-center py-20 lg:py-12 border-t lg:border-t-0 lg:border-l ${
          isChristmas
            ? 'bg-[#092117] border-emerald-900/60'
            : isNewYear
              ? 'bg-[#0b132b] border-amber-500/20'
              : 'bg-slate-900 border-slate-800'
        }`}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
          {isChristmas ? (
            <>
              <div className="absolute top-16 -right-16 w-64 h-64 bg-red-600/20 rounded-full blur-3xl z-0"></div>
              <div className="absolute bottom-10 -left-10 w-56 h-56 bg-emerald-500/25 rounded-full blur-2xl z-0"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-amber-400/10 rounded-full blur-3xl z-0"></div>
            </>
          ) : isNewYear ? (
            <>
              <div className="absolute top-16 -right-16 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl z-0"></div>
              <div className="absolute bottom-10 -left-10 w-56 h-56 bg-yellow-300/15 rounded-full blur-2xl z-0"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-blue-500/15 rounded-full blur-3xl z-0"></div>
            </>
          ) : (
            <>
              <div className="absolute top-20 -right-20 w-64 h-64 bg-brand-blue-500/20 rounded-full blur-3xl z-0"></div>
              <div className="absolute bottom-10 -left-10 w-48 h-48 bg-brand-green-500/30 rounded-full blur-2xl z-0"></div>
            </>
          )}

          <div 
            className="relative z-10 w-64 md:w-[280px]"
          >
            {/* Phone Mockup Re-styled Sleek */}
            <div className="w-full h-[550px] bg-white rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden relative mx-auto flex flex-col font-sans">
              <div className="absolute top-0 w-full h-6 bg-slate-800 flex justify-center items-end pb-1 z-20">
                <div className="w-16 h-4 bg-slate-900 rounded-full"></div>
              </div>
              <div className="w-full h-full flex flex-col pt-8 bg-[#fafafa]">
                
                {/* Header */}
                <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-slate-100">
                  <ChevronLeft className="w-5 h-5 text-slate-600" />
                  <div className="flex flex-col text-brand-blue-600">
                     <TreePine className="w-5 h-5 -mb-1" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-[17px]">Coleta de Dados</h3>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                  {/* Tabs */}
                  <div className="bg-slate-100 p-1 rounded-xl flex gap-1 shadow-inner">
                    <div className="bg-white text-brand-blue-600 flex-1 py-2.5 rounded-lg text-center text-sm font-bold shadow-sm border border-slate-200">
                      Novo Indivíduo
                    </div>
                    <div className="text-slate-500 flex-1 py-2.5 rounded-lg text-center text-sm font-medium">
                      Fuste Adicional
                    </div>
                  </div>

                  {/* Arvore info */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="font-extrabold text-slate-900 text-[15px]">Árvore 4</span>
                      <span className="text-xs text-slate-500 font-bold mt-0.5">Fuste 01</span>
                    </div>
                    <button className="flex shrink-0 items-center gap-1.5 bg-[#262423] border border-[#363433] text-white px-3.5 py-2 rounded-[14px] text-xs font-bold shadow-sm hover:bg-black transition-colors whitespace-nowrap">
                      <Navigation className="w-3.5 h-3.5 stroke-[2.5]" />
                      Capturar GPS
                    </button>
                  </div>

                  {/* Especie */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 tracking-wider">ESPÉCIE</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-slate-400" />
                      </div>
                      <div className="w-full pl-9 pr-3 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 text-base shadow-sm">
                        jatoba
                      </div>
                    </div>
                  </div>

                  {/* CAP / DAP Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 tracking-wider">CAP</label>
                      <div className="relative">
                        <div className="w-full pl-3 pr-8 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 text-lg tracking-widest text-center shadow-sm font-medium">
                          68,5
                        </div>
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <span className="text-sm font-bold text-slate-400">cm</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 tracking-wider">DAP</label>
                      <div className="relative">
                        <div className="w-full pl-3 pr-8 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 text-lg tracking-widest text-center shadow-sm font-medium">
                          21,8
                        </div>
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <span className="text-sm font-bold text-slate-400">cm</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Numero Plaqueta */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 tracking-wider">NUMERO PLAQUETA</label>
                    <div className="relative">
                      <div className="w-full pl-4 pr-12 py-3.5 border border-slate-200 rounded-xl bg-white text-slate-900 text-base font-bold shadow-sm">
                        5060
                      </div>
                      <div className="absolute inset-y-0 right-1.5 flex items-center">
                        <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors shadow-sm">
                          <Barcode className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Alturas Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 tracking-wider">ALT. TOT (M)</label>
                      <div className="w-full px-3 py-3.5 border border-slate-200 rounded-xl bg-white text-slate-900 text-lg tracking-widest text-center shadow-sm font-medium">
                        7,5
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 tracking-wider">ALT. COM (M)</label>
                      <div className="w-full px-3 py-3.5 border border-slate-200 rounded-xl bg-white text-slate-300 text-lg tracking-widest text-center shadow-sm font-medium">
                        0,0
                      </div>
                    </div>
                  </div>

                  {/* Qualidade do Fuste */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-900">Qualidade do Fuste (1-4)</span>
                      <Info className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">1</button>
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">2</button>
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">3</button>
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">4</button>
                    </div>
                  </div>

                  {/* Sanidade da Arvore */}
                  <div className="space-y-2 pb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-900">Sanidade da Árvore (1-4)</span>
                      <Info className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">1</button>
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">2</button>
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">3</button>
                      <button className="py-2 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 hover:bg-slate-50 shadow-sm text-sm">4</button>
                    </div>
                  </div>

                  {/* Observação */}
                  <div className="space-y-1.5 pb-24">
                    <label className="text-xs font-bold text-slate-700 tracking-wider">OBSERVAÇÃO</label>
                    <textarea 
                      className="w-full h-20 px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-500 text-[13px] placeholder:text-slate-400 resize-none shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500/20 focus:border-brand-blue-500"
                      placeholder="Observações gerais da árvore (opcional)"
                    ></textarea>
                  </div>
                </div>

                {/* Bottom Actions Fixed Area */}
                <div className="absolute bottom-0 w-full bg-white border-t border-slate-100 p-4 pt-3 space-y-3 z-30 pb-6 rounded-b-[2.5rem]">
                  <button className="w-full py-3.5 border border-brand-blue-200 bg-white text-brand-blue-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-blue-50 transition-colors shadow-sm text-sm">
                    <Plus className="w-4 h-4" />
                    Salvar e Add Fuste
                  </button>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="w-full py-[14px] border border-slate-200 bg-white text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-colors shadow-sm text-sm">
                      Cancelar
                    </button>
                    <button className="w-full py-[14px] bg-[#18539e] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-md text-sm px-4">
                      <Check className="w-4 h-4 shrink-0 stroke-[3]" />
                      <div className="flex-1 text-center -ml-2 leading-tight">
                        Salvar<br/>Árvore
                      </div>
                    </button>
                  </div>
                </div>

              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits({ seasonal }: { seasonal: SeasonalThemeState }) {
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  const benefits = [
    {
      icon: WifiOff,
      title: '100% Offline',
      description: 'O melhor aplicativo para inventário florestal offline. Continue trabalhando sem sinal de internet. O sistema salva os dados localmente e sincroniza com a nuvem.'
    },
    {
      icon: Calculator,
      title: 'Estatística Florestal Offline',
      description: 'Acesse um dashboard renovado com análise volumétrica, erro amostral, suficiência da amostra e indicadores fitossociológicos automáticos (IVI, IVC, VC%).'
    },
    {
      icon: FileSpreadsheet,
      title: 'Relatórios Excel e PDF',
      description: 'Gere planilhas altamente organizadas e relatórios técnicos em PDF com gráficos de distribuição, além da exportação de dados SIG em (KML/KMZ).'
    },
    {
      icon: PieChart,
      title: 'Cálculo de Suficiência Amostral',
      description: 'Faça o cálculo de suficiência amostral com precisão. Saiba na hora se o número de parcelas atingiu a exigência dos órgãos ambientais, sem precisar de planilhas extras.'
    }
  ];

  return (
    <section id="benefits" className={`py-20 relative z-20 -mt-10 ${
      isChristmas ? 'bg-[#f6f8f6]' : isNewYear ? 'bg-[#f8f7f3]' : 'bg-brand-bg'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
          {benefits.map((b, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className={`bg-white p-6 md:p-8 rounded-2xl border shadow-sm ${
                isChristmas
                  ? 'border-emerald-100'
                  : isNewYear
                    ? 'border-amber-100'
                    : 'border-brand-blue-100'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                isChristmas
                  ? i % 2 === 0
                    ? 'bg-emerald-50 text-[#145034]'
                    : 'bg-red-50 text-[#b91c1c]'
                  : isNewYear
                    ? i % 2 === 0
                      ? 'bg-amber-50 text-[#b45309]'
                      : 'bg-slate-100 text-slate-900'
                    : 'bg-brand-blue-50 text-brand-blue-600'
              }`}>
                <b.icon className="w-7 h-7 stroke-[1.5]" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2 uppercase tracking-tighter">{b.title}</h4>
              <p className="text-slate-500 leading-relaxed text-[13px] font-medium">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MapSlideshow() {
  const [index, setIndex] = useState(0);
  const images = ["/mapa-gps-1.jpeg", "/mapa-gps-2.jpeg", mapImage2];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full aspect-[4/5] bg-slate-100 xl:bg-white xl:border-[8px] xl:border-white rounded-[3rem] shadow-xl overflow-hidden">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`Mapeamento e GPS Avançado ${i + 1}`}
          loading="lazy"
          width="800"
          height="1000"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="py-24 bg-white overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div {...fadeIn} className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-widest text-brand-blue-600 uppercase mb-3">O Motor do Sistema</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Projetado por quem vive a floresta.</h3>
        </motion.div>

        {/* Block 1 */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="aspect-square bg-brand-bg rounded-[3rem] border border-slate-100 p-8 relative flex items-center justify-center">
               <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-30 rounded-[3rem]"></div>
               <div className="relative z-10 w-full max-w-sm bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-brand-blue-100">
                 <div className="flex items-center gap-3 mb-6">
                   <Settings className="text-brand-blue-600 w-6 h-6" />
                   <h4 className="font-bold text-lg text-slate-900">Metodologia</h4>
                 </div>
                 <div className="space-y-4">
                   <div className="p-3 rounded-lg border border-brand-blue-200 bg-brand-blue-50 flex justify-between items-center">
                     <span className="font-medium text-brand-blue-900 text-sm">Amostragem Casual Simples</span>
                     <CheckCircle2 className="text-brand-blue-600 w-5 h-5" />
                   </div>
                   <div className="p-3 rounded-lg border border-slate-100 text-slate-500 text-sm">Amostragem Estratificada</div>
                   <div className="p-3 rounded-lg border border-slate-100 text-slate-500 text-sm">Censo 100%</div>
                 </div>
                 <div className="mt-6 pt-6 border-t border-slate-100">
                   <div className="flex justify-between text-sm mb-2">
                     <span className="text-slate-500">Erro Admitido</span>
                     <span className="font-bold text-slate-900">10%</span>
                   </div>
                   <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full bg-brand-green-500 w-1/3"></div>
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Gestão de Projetos e <br />Precisão Metodológica</h3>
            <div className="space-y-6 text-slate-600 font-light">
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Múltiplas Metodologias</strong>
                Suporte para Amostragem (Casual Simples ou Estratificada) e Censo 100%, com validação matemática rigorosa de estratos.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Configuração Dinâmica</strong>
                Personalize os parâmetros da parcela, erro de amostragem (5% a 25%), probabilidade estatística (75% a 99%) e variáveis de coleta exigidas em campo.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Modo Silvicultura</strong>
                Opções otimizadas para florestas plantadas com fixação de espécie-alvo para máxima agilidade.
              </div>
            </div>
          </motion.div>
        </div>

        {/* Block 8 - Dashboard Estatístico */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Dashboard Estatístico e <br />Relatórios Fitossociológicos</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              O aplicativo agora conta com análises estatísticas completas, entregando resultados instantâneos para tomada de decisão em campo e relatórios técnicos finalizados.
            </p>
            <div className="space-y-6 text-slate-600 font-light mt-6">
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Dashboard Renovado</strong>
                Acompanhe o andamento para Censo, Amostragem Simples e Estratificada. Visualize em tempo real o resumo por parcela, detalhamento por estratos, erro amostral, coeficiente de variação e a suficiência da amostra.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Indicadores Fitossociológicos</strong>
                O GMS Inventário calcula automaticamente os índices estruturais da floresta: Índice de Valor de Importância (IVI), Índice de Valor de Cobertura (IVC) e Valor de Cobertura (VC%).
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Relatórios PDF e Excel Aprimorados</strong>
                Exporte planilhas super organizadas e relatórios técnicos em PDF com gráficos de distribuição diamétrica, curvas de acumulação de espécies e tabelas completas, prontas para seus laudos.
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <AutoSlidingGallery />
          </motion.div>
        </div>

        {/* Block 2 */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Coleta Inteligente e <br />Prevenção de Erros</h3>
            <div className="space-y-6 text-slate-600 font-light">
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Prevenção de Anomalias (Outliers)</strong>
                Alertas visuais impedem a digitação de dados absurdos (ex: DAP {'<'} 2cm ou alturas incompatíveis com o bioma), garantindo a qualidade técnica da amostra.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Entrada Dinâmica</strong>
                Separação inteligente de "Novo Indivíduo" e "Fuste Adicional", com catálogo de espécies que aprende com o seu histórico de inserções.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Segurança Máxima</strong>
                Rascunhos automáticos protegem seus dados caso o aplicativo seja fechado acidentalmente. Bloqueio inteligente contra plaquetas duplicadas.
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-square bg-brand-bg rounded-[3rem] border border-slate-100 p-8 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-30 rounded-[3rem]"></div>
               <div className="relative z-10 w-full max-w-sm bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                       <ShieldAlert className="text-red-500 w-5 h-5" />
                       <h4 className="font-bold text-red-600">Alerta de Padrão</h4>
                    </div>
                  </div>
                  <div className="bg-red-50 text-red-800 p-4 rounded-xl text-sm mb-6 border border-red-100 font-medium">
                    O DAP informado (185 cm) excede o limite histórico desta espécie no bioma Cerrado. Tem certeza?
                  </div>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Espécie</label>
                      <div className="text-slate-900 font-bold text-lg border-b border-slate-100 pb-1">Caryocar brasiliense</div>
                    </div>
                    <div>
                      <label className="text-[10px] text-red-500 uppercase font-bold tracking-wider">DAP (cm)</label>
                      <div className="text-red-600 font-bold text-3xl border-b border-red-100 pb-1">185.0</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 py-3 text-sm font-bold border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors">Corrigir</button>
                    <button className="flex-1 py-3 text-sm font-bold bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors">Confirmar</button>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Block 3 */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
           <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
           <MapSlideshow />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Mapeamento e <br />GPS Avançado</h3>
            <div className="space-y-6 text-slate-600 font-light">
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Visualização e Ajuste no Mapa</strong>
                Visualize a localização das parcelas e árvores que tiveram coordenadas coletadas e faça o ajuste de pontos no mapa, se precisar.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Medição e Precisão</strong>
                Realize medições de distância e área diretamente no mapa, podendo ajustar os nós das linhas e polígonos para obter o melhor resultado na medição.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Imagens de Satélite Offline</strong>
                Faça o download das imagens de satélite de maneira fácil e garanta o acesso ao mapa de navegação durante o trabalho em campo, sem depender de internet.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Importação de Áreas (KML/KMZ)</strong>
                Visualize os polígonos do local do inventário diretamente no mapa do app (offline).
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Exportação Espacial (KML)</strong>
                Gere mapas de pontos prontos para o QGIS e Google Earth.
              </div>
            </div>
          </motion.div>
        </div>

        {/* Block 4 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Leitor de Plaquetas <br />Integrado</h3>
            <div className="space-y-6 text-slate-600 font-light">
              <p>
                Sabemos que o dia a dia no campo exige praticidade. Digitar números longos de etiquetas enquanto se usa luvas ou debaixo de sol forte toma tempo e gera inconsistências.
              </p>
              <p>
                Pensando nisso, o GMS Inventário traz um leitor de código de barras e QR Code embutido, totalmente otimizado para a leitura de plaquetas florestais (como as da Signumat). Com um único toque, a câmera captura o código e insere a informação automaticamente no sistema, funcionando perfeitamente mesmo offline nas áreas mais remotas.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-square bg-slate-50 rounded-[3rem] border border-slate-100 p-8 relative flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-30 rounded-[3rem]"></div>
               <div className="relative z-10 w-full h-full max-w-sm bg-slate-900 rounded-[2.5rem] shadow-2xl p-2 border-[6px] border-slate-800 flex flex-col justify-between">
                 {/* App Topbar */}
                 <div className="pt-6 pb-2 px-4 flex justify-between items-center text-white">
                   <div className="text-xs font-bold">Ler Plaqueta</div>
                   <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center"><Check className="w-3 h-3 text-brand-green-400" /></div>
                 </div>
                 {/* Camera Viewfinder */}
                 <div className="flex-1 my-2 bg-slate-800 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-700">
                    <video 
                      src="/video.mp4" 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      className="absolute inset-0 w-full h-full object-cover opacity-90"
                    >
                      {/* Placeholder fallback se o vídeo não carregar */}
                      <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400" alt="Camera View" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale mix-blend-overlay" loading="lazy" width="400" height="500" />
                    </video>
                    {/* Viewfinder brackets - kept for overlay effect if desired, or we can just let the video play. Since the video already has the viewfinder, we can remove the fake green brackets or keep them subtle */}
                    {/* Corner marks */}
                    <div className="absolute inset-4 pointer-events-none">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/50 rounded-tl-lg"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/50 rounded-tr-lg"></div>
                      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/50 rounded-bl-lg"></div>
                      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/50 rounded-br-lg"></div>
                    </div>
                 </div>
                 {/* Bottom Action */}
                 <div className="p-4">
                   <div className="bg-brand-blue-500 rounded-xl p-4 flex items-center justify-center gap-2 cursor-pointer hover:bg-brand-blue-400 transition-colors">
                     <ScanLine className="w-5 h-5 text-brand-green-400" />
                     <span className="text-white font-bold text-sm">Capturar Código</span>
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Block 5 */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="aspect-square bg-slate-50 border border-slate-100 rounded-[3rem] p-8 relative flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
               {/* UI Mockup for Flora Catalog */}
               <div className="relative z-10 w-full max-w-sm bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-200 overflow-hidden h-[450px]">
                 
                 {/* Top Info */}
                 <div className="flex items-center justify-between mb-6">
                   <div className="flex flex-col">
                     <span className="font-extrabold text-slate-900 text-[18px]">Árvore 3</span>
                     <span className="text-[13px] text-slate-500 font-bold mt-0.5">Fuste 01</span>
                   </div>
                   <button className="flex shrink-0 items-center justify-center gap-2 bg-[#262423] text-white px-4 py-2.5 rounded-[12px] text-sm font-bold shadow-sm hover:bg-black transition-colors whitespace-nowrap">
                     <Navigation className="w-4 h-4 stroke-[2.5] -rotate-45" />
                     Capturar GPS
                   </button>
                 </div>

                 {/* Espécie */}
                 <div className="space-y-2 relative z-20">
                   <label className="text-xs font-bold text-slate-700 tracking-wider">ESPÉCIE</label>
                   
                   <div className="relative">
                     <div className="relative z-20">
                       <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                         <Search className="h-[18px] w-[18px] text-slate-400 stroke-[2.5]" />
                       </div>
                       <input type="text" value="Jato|" readOnly className="w-full bg-white border-[1.5px] border-brand-blue-400/60 ring-2 ring-brand-blue-50 rounded-xl pl-10 pr-3 py-3 text-[17px] text-slate-900 font-medium focus:outline-none shadow-sm rounded-b-none border-b-0" />
                     </div>
                     
                     {/* Dropdown Menu */}
                     <div className="absolute left-0 right-0 top-full bg-white border border-slate-200 rounded-b-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] z-30 pt-1 pb-1">
                       
                       <div className="px-4 py-3 border-b border-slate-100 hover:bg-slate-50 cursor-pointer">
                         <div className="flex justify-between items-center mb-1">
                           <span className="font-bold text-slate-900 text-[15px]">Jatobá</span>
                           <span className="text-[10px] text-slate-400 font-bold tracking-wider">FABACEAE</span>
                         </div>
                         <div className="flex items-center gap-2 text-brand-green-600">
                           <Leaf className="w-3.5 h-3.5 stroke-[2.5]" />
                           <span className="text-[14px] italic text-slate-500 font-medium">Hymenaea courbaril L.</span>
                         </div>
                       </div>

                       <div className="px-4 py-3 border-b border-slate-100 hover:bg-slate-50 cursor-pointer">
                         <div className="flex justify-between items-center mb-1">
                           <span className="font-bold text-slate-900 text-[15px]">Jatobá-do-cerrado</span>
                           <span className="text-[10px] text-slate-400 font-bold tracking-wider">FABACEAE</span>
                         </div>
                         <div className="flex items-start gap-2 text-brand-green-600">
                           <Leaf className="w-3.5 h-3.5 stroke-[2.5] mt-1 shrink-0" />
                           <span className="text-[14px] italic text-slate-500 font-medium leading-snug">Hymenaea stigonocarpa Mart. ex Hayn</span>
                         </div>
                       </div>

                       <div className="px-4 py-3 hover:bg-slate-50 cursor-pointer">
                         <div className="flex justify-between items-center mb-1">
                           <span className="font-bold text-slate-900 text-[15px]">Jatobá</span>
                           <span className="text-[10px] text-slate-400 font-bold tracking-wider">FABACEAE</span>
                         </div>
                         <div className="flex items-center gap-2 text-brand-green-600">
                           <Leaf className="w-3.5 h-3.5 stroke-[2.5]" />
                           <span className="text-[14px] italic text-slate-500 font-medium">Hymenaea courbaril L.</span>
                         </div>
                       </div>

                     </div>
                   </div>
                 </div>

                 {/* Qualidade do fuste placeholder under dropdown */}
                 <div className="absolute top-[370px] left-6 right-6 space-y-2 opacity-50 pointer-events-none">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-slate-900">Qualidade do Fuste (1-4)</span>
                      <Info className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      <button className="py-2.5 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 text-sm">1</button>
                      <button className="py-2.5 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 text-sm">2</button>
                      <button className="py-2.5 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 text-sm">3</button>
                      <button className="py-2.5 border border-slate-200 bg-white rounded-xl font-bold text-slate-900 text-sm">4</button>
                    </div>
                 </div>

               </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Catálogo de Espécies Offline <br />e Personalizado</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              Importação simplificada e automação de ponta a ponta no inventário nativo. Esqueça as listas fixas que não se aplicam à sua região ou as horas gastas digitando nomes científicos no meio do mato. O GMS Inventário traz uma solução de gerenciamento botânico inteligente e 100% offline:
            </p>
            <div className="space-y-6 text-slate-600 font-light mt-6">
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Sua Lista, Suas Regras</strong>
                Carregue o seu próprio catálogo de espécies direto no aplicativo. Basta preparar uma planilha simples em formato CSV com <span className="font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 border border-slate-200 shadow-sm">NOME POPULAR</span>, <span className="font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 border border-slate-200 shadow-sm">NOME CIENTÍFICO</span> e <span className="font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 border border-slate-200 shadow-sm">FAMÍLIA</span>.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Vínculo Instantâneo em Campo</strong>
                Apenas selecione ou digite o Nome Popular da planta. O aplicativo cruza os dados e preenche de forma invisível o Nome Científico e a Família.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Pós-Processamento Automático</strong>
                Na exportação final, a planilha no Excel já conta com as três colunas preenchidas corretamente por árvore. Zero digitação no escritório.
              </div>
            </div>
          </motion.div>
        </div>

        {/* Block 6 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Modo Silvicultura: Máxima<br/> Velocidade em Plantios</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              Otimização extrema para inventário de florestas plantadas.
              O monitoramento de plantios comerciais (como eucalipto ou pinus) exige rapidez de movimentação entre as linhas e parcelas. O Modo Silvicultura foi desenhado especificamente para essa dinâmica de alta produtividade:
            </p>
            <div className="space-y-6 text-slate-600 font-light mt-6">
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Configuração em Um Clique</strong>
                Ao ativar o modo silvicultural na parcela, o usuário define apenas uma vez qual é a espécie plantada que será inventariada.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Foco no que Importa</strong>
                Durante a medição das árvores, a interface se fecha no essencial. O operador só precisa inserir o Diâmetro (DAP) e a Altura.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Preenchimento Automatizado</strong>
                O nome da espécie configurada no início é injetado automaticamente em cada novo registro, eliminando etapas repetitivas de seleção.
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-sm mx-auto"
          >
            {/* Phone Mockup Re-styled Sleek */}
            <div className="w-full h-[550px] bg-white rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden relative mx-auto flex flex-col font-sans bg-[#fafafa]">
              <div className="absolute top-0 w-full h-6 bg-slate-800 flex justify-center items-end pb-1 z-20">
                <div className="w-16 h-4 bg-slate-900 rounded-full"></div>
              </div>
              <div className="w-full h-full flex flex-col pt-8 bg-[#fafafa]">
                
                {/* Header */}
                <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-slate-100">
                  <ChevronLeft className="w-5 h-5 text-slate-600" />
                  <div className="flex flex-col text-brand-blue-600">
                     <TreePine className="w-5 h-5 -mb-1" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-[17px]">Coleta de Dados</h3>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-hidden relative">
                  <div className="absolute top-0 left-0 right-0 bottom-[90px] overflow-y-auto px-4 py-4 space-y-4">
                    {/* Tabs */}
                    <div className="bg-slate-100 p-1 rounded-xl flex gap-1 shadow-inner">
                      <div className="bg-white text-brand-blue-600 flex-1 py-2.5 rounded-lg text-center text-sm font-bold shadow-sm border border-slate-200">
                        Novo Indivíduo
                      </div>
                      <div className="text-slate-500 flex-1 py-2.5 rounded-lg text-center text-sm font-medium">
                        Fuste Adicional
                      </div>
                    </div>

                    {/* Arvore info */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-extrabold text-slate-900 text-[15px]">Árvore 3</span>
                        <span className="text-xs text-slate-500 font-bold mt-0.5">Fuste 01</span>
                      </div>
                      <button className="flex shrink-0 items-center gap-1.5 bg-[#262423] border border-[#363433] text-white px-3.5 py-2 rounded-[14px] text-xs font-bold shadow-sm hover:bg-black transition-colors whitespace-nowrap">
                        <Navigation className="w-3.5 h-3.5 stroke-[2.5]" />
                        Capturar GPS
                      </button>
                    </div>

                    {/* Especie */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 tracking-wider">ESPÉCIE</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Search className="h-4 w-4 text-slate-400" />
                        </div>
                        <div className="w-full pl-9 pr-3 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 text-base shadow-sm font-medium">
                          Eucalyptus grandis
                        </div>
                      </div>
                    </div>

                    {/* CAP / DAP Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 tracking-wider">CAP</label>
                        <div className="relative">
                          <div className="w-full pl-3 pr-8 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 text-lg tracking-widest text-center shadow-sm font-medium">
                            82,0
                          </div>
                          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <span className="text-sm font-bold text-slate-400">cm</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 tracking-wider">DAP</label>
                        <div className="relative">
                          <div className="w-full pl-3 pr-8 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 text-lg tracking-widest text-center shadow-sm font-medium">
                            26,1
                          </div>
                          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <span className="text-sm font-bold text-slate-400">cm</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Altura */}
                    <div className="space-y-1.5 pb-8">
                      <label className="text-xs font-bold text-slate-700 tracking-wider">ALT. TOT (M)</label>
                      <div className="w-full px-3 py-3.5 border border-green-500 ring-2 ring-green-100 rounded-xl bg-white text-slate-900 text-lg tracking-widest text-center shadow-sm font-medium">
                        10,0
                      </div>
                    </div>
                  </div>

                  {/* Bottom Actions Fixed Area */}
                  <div className="absolute bottom-0 w-full bg-[#fafafa] border-t border-slate-100 p-4 pt-3 space-y-3 z-30 pb-6 rounded-b-[2.5rem]">
                    <button className="w-full py-3.5 border border-brand-blue-200 bg-white text-brand-blue-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-blue-50 transition-colors shadow-sm text-sm">
                      <Plus className="w-4 h-4" />
                      Salvar e Add Fuste
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="w-full py-[14px] border border-slate-200 bg-white text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-colors shadow-sm text-sm">
                        Cancelar
                      </button>
                      <button className="w-full py-[14px] bg-[#18539e] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors shadow-md text-sm px-4">
                        <Check className="w-4 h-4 shrink-0 stroke-[3]" />
                        <span>Salvar Árvore</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>

        {/* Block 7 - Curva do Coletor */}
        <div className="grid md:grid-cols-2 gap-12 items-center mt-32 mb-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="aspect-[4/3] bg-slate-50 border border-slate-100 rounded-[3rem] p-6 sm:p-10 relative flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
               
               {/* UI Mockup for Curva do Coletor */}
               <div className="relative z-10 w-full max-w-sm bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 sm:p-8 border border-slate-200">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-xl font-extrabold text-slate-900 tracking-tight">Curva do Coletor</h4>
                    <span className="bg-blue-50 text-brand-blue-600 font-bold px-3 py-1 rounded-full text-sm">7 spp.</span>
                  </div>

                  {/* Chart Area */}
                  <div className="relative h-48 border border-slate-100 rounded-2xl mb-6 bg-white p-4 pt-6">
                     {/* Y-axis labels */}
                     <div className="absolute left-3 top-6 bottom-9 flex flex-col justify-between text-slate-400 font-bold text-[11px]">
                        <span>7</span>
                        <span>4</span>
                        <span>0</span>
                     </div>
                     {/* X-axis labels */}
                     <div className="absolute left-10 right-6 bottom-3 flex justify-between text-slate-400 font-bold text-[11px]">
                        <span>1</span>
                        <span>6</span>
                     </div>
                     {/* Y-axis title */}
                     <div className="absolute left-2 top-0 bottom-0 flex items-center justify-center w-6">
                        <span className="text-[10px] font-bold text-slate-500 tracking-widest -rotate-90 origin-center whitespace-nowrap">ESPÉCIES</span>
                     </div>
                     {/* X-axis title */}
                     <div className="absolute left-10 right-6 bottom-0 flex justify-center pb-0.5">
                        <span className="text-[10px] font-bold text-slate-500 tracking-widest">UNIDADES AMOSTRAIS</span>
                     </div>

                     {/* Chart Lines / Grid */}
                     <div className="absolute left-10 right-6 top-6 bottom-9">
                        <div className="w-full h-full border-l-2 border-b-2 border-slate-200 relative">
                           {/* Grid line */}
                           <div className="absolute w-full border-t border-slate-100 top-1/2 left-0"></div>
                           
                           {/* Data Line (SVG) */}
                           <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                              <polyline points="0,55 33,35 66,15 100,15" fill="none" stroke="#2563eb" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                           </svg>
                           {/* Points */}
                           <div className="absolute w-2 h-2 bg-green-500 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: '0%', top: '55%' }}></div>
                           <div className="absolute w-2 h-2 bg-green-500 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: '33%', top: '35%' }}></div>
                           <div className="absolute w-2 h-2 bg-green-500 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: '66%', top: '15%' }}></div>
                           <div className="absolute w-1.5 h-1.5 bg-blue-600 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: '100%', top: '15%' }}></div>
                        </div>
                     </div>
                  </div>

                  {/* Summary Cards */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                       <div className="text-[11px] font-bold text-slate-500 tracking-wider mb-1">UNIDADES</div>
                       <div className="text-2xl font-black text-slate-900">6</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                       <div className="text-[11px] font-bold text-slate-500 tracking-wider mb-1">NOVAS SPP.</div>
                       <div className="text-2xl font-black text-slate-900">7</div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-500 font-medium text-center">
                    Última espécie acumulada: <strong className="text-slate-800">Murici</strong> em Parcela 2.
                  </p>
               </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Análise de Suficiência<br/>Amostral em Tempo Real</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              Tome decisões enquanto ainda está no campo. Acompanhe a suficiência amostral do inventário da sua floresta nativa de forma dinâmica e visual através da Curva do Coletor:
            </p>
            <div className="space-y-6 text-slate-600 font-light mt-6">
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Gráfico Dinâmico</strong>
                O gráfico de acúmulo de espécies é atualizado automaticamente a cada nova unidade amostral registrada.
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Indicadores Instantâneos</strong>
                Verifique imediatamente a quantidade total de parcelas inventariadas e o total de espécies distintas acumuladas (novas spp.).
              </div>
              <div>
                <strong className="text-slate-900 font-semibold block mb-1">Rastreabilidade Visual</strong>
                Saiba exatamente em qual unidade amostral e qual foi a última espécie que adicionou riqueza ao seu levantamento florístico, garantindo precisão técnica para encerrar as medições na estabilização da curva.
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function Reports({ seasonal }: { seasonal: SeasonalThemeState }) {
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  return (
    <section className={`py-24 text-white relative overflow-hidden ${
      isChristmas ? 'bg-[#0b2e1f]' : isNewYear ? 'bg-[#0b132b]' : 'bg-brand-blue-900'
    }`}>
      <div className={`absolute top-20 right-0 w-[500px] h-[500px] rounded-full blur-[100px] translate-x-1/3 ${
        isChristmas ? 'bg-red-500/15' : isNewYear ? 'bg-amber-400/20' : 'bg-brand-blue-500/20'
      }`}></div>
      <div className={`absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[120px] -translate-x-1/3 ${
        isChristmas ? 'bg-amber-400/15' : isNewYear ? 'bg-yellow-300/15' : 'bg-brand-green-500/20'
      }`}></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:w-1/2 space-y-8"
        >
          <div>
            <h2 className="text-sm font-bold tracking-widest text-brand-green-400 uppercase mb-3">Relatórios e Entregáveis</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">Do Celular para o Relatório Técnico em Segundos.</h3>
          </div>
          
          <p className="text-brand-blue-100 font-light leading-relaxed text-lg">
            Ganhe dias de trabalho no escritório. O aplicativo estrutura seus dados brutos de campo e exporta planilhas Excel e relatórios PDF já com análises estatísticas prontas, além de diversas outras informações relevantes para o seu inventário.
          </p>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-brand-green-400 shrink-0 mt-0.5" />
              <span className="text-white/80 font-light leading-snug">Exportação de planilhas com Composição Florística, Fitossociologia, Distribuição Diamétrica, Parcelas, Estatística Amostral, Resumo por Parcela, Coordenadas, Distribuição de Altura, Curva do Coletor, Volume e Famílias Botânicas.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-brand-green-400 shrink-0 mt-0.5" />
              <span className="text-white/80 font-light leading-snug">Relatórios em <strong className="text-white">PDF</strong> com indicadores fitossociológicos (IVI, IVC, VC%) e gráficos prontos.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-brand-green-400 shrink-0 mt-0.5" />
              <span className="text-white/80 font-light leading-snug">Inventário ordenado logicamente (Parcela {'>'} Árvore {'>'} Fuste).</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-brand-green-400 shrink-0 mt-0.5" />
              <span className="text-white/80 font-light leading-snug">Exportação <strong className="text-white">KML automática</strong> compatível com Google Earth e QGIS.</span>
            </li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:w-1/2 w-full"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 flex flex-col gap-4 shadow-2xl">
            <div className="bg-white rounded-2xl p-5 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 mb-4 gap-3 sm:gap-0">
                <div className="flex items-center gap-3 overflow-hidden w-full">
                  <div className="w-10 h-10 bg-brand-green-50 text-brand-green-600 rounded-xl flex items-center justify-center shrink-0">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h5 className="text-slate-900 font-bold text-sm truncate">Relatório_Inv_Fazenda.xlsx</h5>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wide truncate">Modificado agora • 1.2 MB</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 mb-4">
                <div className="h-6 bg-slate-100 rounded w-full"></div>
                <div className="h-6 bg-slate-100 rounded w-full"></div>
                <div className="h-6 bg-slate-100 rounded w-full"></div>
                <div className="h-6 bg-slate-100 rounded w-full"></div>
                <div className="h-6 bg-slate-50 rounded w-full"></div>
                <div className="h-6 bg-slate-50 rounded w-full"></div>
                <div className="h-6 bg-slate-50 rounded w-full"></div>
                <div className="h-6 bg-slate-50 rounded w-full"></div>
              </div>
              <div className="flex flex-wrap text-[10px] text-slate-400 gap-2 mt-2 font-bold tracking-wider uppercase overflow-x-auto whitespace-nowrap pb-1 [&::-webkit-scrollbar]:hidden">
                 <span className="px-2 py-1 bg-brand-blue-50 text-brand-blue-700 rounded">Fitossociologia</span>
                 <span className="px-2 py-1">Dist. Diamétrica</span>
                 <span className="px-2 py-1">Est. Amostral</span>
                 <span className="px-2 py-1">Comp. Florística</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-xl flex justify-between items-center gap-3">
               <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center shrink-0">
                    <MapIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-slate-900 font-bold text-sm truncate">Pontos_Arvores.kml</h5>
                  </div>
                </div>
                <button className="text-brand-blue-600 text-[10px] md:text-xs font-bold bg-brand-blue-50 px-3 md:px-4 py-2 rounded-lg hover:bg-brand-blue-100 transition-colors uppercase tracking-wider shrink-0">
                  Compartilhar
                </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Pricing({ seasonal }: { seasonal: SeasonalThemeState }) {
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  const premiumFeatures = [
    'Inventários ilimitados',
    'Dashboard Estatístico de Volume e volume por hectare em tempo real',
    'Indicador de suficiência amostral, erro amostral e coeficiente de variação em tempo real',
    'Curva do Coletor',
    'Backup em nuvem (Sincronização automática)',
    'Exportação e importação de Planilhas Excel (.xlsx) e CSV',
    'Importação e Exportação de coordenadas (KML/KMZ)',
    'GPS, captura de coordenadas de árvore e parcelas',
    'Catálogo de espécies e Modo Silvicultura',
    'Suporte prioritário via WhatsApp',
  ];

  return (
    <section id="pricing" className={`py-24 ${
      isChristmas ? 'bg-[#f6f8f6]' : isNewYear ? 'bg-[#f8f7f3]' : 'bg-brand-bg'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div {...fadeIn} className="text-center max-w-2xl mx-auto mb-16">
          <h2 className={`text-sm font-bold tracking-widest uppercase mb-3 ${
            isChristmas ? 'text-[#b91c1c]' : isNewYear ? 'text-[#b45309]' : 'text-brand-blue-600'
          }`}>Planos e Preços</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Ferramentas profissionais para todo tamanho de projeto.</h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 max-w-6xl mx-auto items-stretch pt-4">
          {/* 1. Basic Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col"
          >
            <div>
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Plano Básico</h4>
              <p className="text-slate-900 font-extrabold text-2xl mb-4">Gratuito p/ Testar</p>
              <div className="mb-2 tabular-nums">
                <span className="text-5xl font-extrabold tracking-tight text-slate-900">R$0</span>
                <span className="text-slate-400 font-medium">/mês</span>
              </div>
              <p className="text-xs text-slate-400 mb-8 font-medium">Ideal para conhecer o aplicativo em campo</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                <Check className="w-5 h-5 text-brand-green-500 shrink-0" />
                <span>Limite de até 3 projetos</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                <Check className="w-5 h-5 text-brand-green-500 shrink-0" />
                <span>Máximo de 5 parcelas por projeto</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                <Check className="w-5 h-5 text-brand-green-500 shrink-0" />
                <span>Coleta 100% offline</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                <Check className="w-5 h-5 text-brand-green-500 shrink-0" />
                <span>Exportação de inventário florestal em Excel</span>
              </li>
            </ul>
            
            <a 
              href={PLAY_STORE_URL}
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center w-full py-4 rounded-xl font-bold border-2 border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              Começar Grátis
            </a>
          </motion.div>

          {/* 2. Monthly Premium Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`bg-white rounded-3xl p-8 border-2 shadow-md flex flex-col ${
              isChristmas
                ? 'border-emerald-200'
                : isNewYear
                  ? 'border-amber-200'
                  : 'border-brand-blue-200'
            }`}
          >
            <div>
              <h4 className={`text-sm font-bold uppercase tracking-widest mb-2 ${
                isChristmas ? 'text-[#145034]' : isNewYear ? 'text-[#b45309]' : 'text-brand-blue-600'
              }`}>Plano Mensal</h4>
              <p className="text-slate-900 font-extrabold text-2xl mb-4">Ilimitado + Sinc Nuvem</p>
              <div className="mb-2 tabular-nums">
                <span className="text-5xl font-extrabold tracking-tight text-slate-900">R$59,90</span>
                <span className="text-slate-400 font-medium">/mês</span>
              </div>
              <p className="text-xs text-slate-500 mb-8 font-medium">Flexibilidade com renovação mensal</p>
            </div>
            
            <ul className="space-y-3.5 mb-8 flex-1">
              {premiumFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                  <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isChristmas ? 'text-[#145034]' : isNewYear ? 'text-[#b45309]' : 'text-brand-blue-600'
                  }`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <a 
              href={PLAY_STORE_URL}
              target="_blank" 
              rel="noopener noreferrer"
              className={`block text-center w-full py-4 rounded-xl font-bold transition-colors border-2 ${
                isChristmas
                  ? 'border-[#145034] text-[#145034] hover:bg-emerald-50'
                  : isNewYear
                    ? 'border-[#b45309] text-[#b45309] hover:bg-amber-50'
                    : 'border-brand-blue-500 text-brand-blue-600 hover:bg-brand-blue-50'
              }`}
            >
              Assinar Plano Mensal
            </a>
          </motion.div>

          {/* 3. Annual Premium Plan (Highlighted) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`text-white rounded-3xl p-8 shadow-2xl relative flex flex-col lg:-translate-y-4 ${
              isChristmas
                ? 'bg-[#0e3a25] border-2 border-amber-400/50'
                : isNewYear
                  ? 'bg-[#0b132b] border-2 border-amber-400/60'
                  : 'bg-brand-blue-900 border-2 border-brand-green-400/50'
            }`}
          >
            <div className={`absolute top-0 right-8 -translate-y-1/2 px-3.5 py-1 font-bold text-[10px] rounded-full tracking-widest uppercase shadow-lg ${
              isChristmas
                ? 'bg-[#b91c1c] text-white shadow-red-700/30'
                : isNewYear
                  ? 'bg-amber-400 text-slate-950 shadow-amber-500/30'
                  : 'bg-brand-green-500 text-white shadow-brand-green-500/30'
            }`}>
              2 Meses Grátis · Mais Vantajoso
            </div>
            <div>
              <h4 className={`text-sm font-bold uppercase tracking-widest mb-2 ${
                isChristmas ? 'text-amber-300' : isNewYear ? 'text-amber-300' : 'text-brand-green-400'
              }`}>Plano Anual</h4>
              <p className="text-white font-extrabold text-2xl mb-4">Ilimitado + Sinc Nuvem</p>
              <div className="mb-2 tabular-nums">
                <span className="text-5xl font-extrabold tracking-tight text-white">R$599,90</span>
                <span className={`${isChristmas ? 'text-emerald-200' : isNewYear ? 'text-amber-200' : 'text-brand-blue-200'} font-medium`}>/ano</span>
              </div>
              <p className={`text-xs mb-8 font-semibold tabular-nums ${
                isChristmas ? 'text-amber-300' : isNewYear ? 'text-amber-300' : 'text-brand-green-300'
              }`}>
                Equivale a R$49,99/mês · Economize R$118,90 no ano
              </p>
            </div>
            
            <ul className="space-y-3.5 mb-8 flex-1">
              {premiumFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-white/90 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-green-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <a 
              href={PLAY_STORE_URL}
              target="_blank" 
              rel="noopener noreferrer"
              className={`block text-center w-full py-4 rounded-xl font-bold transition-colors shadow-lg ${
                isChristmas
                  ? 'bg-[#b91c1c] hover:bg-[#991b1b] text-white shadow-red-700/25'
                  : isNewYear
                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-500/25'
                    : 'bg-brand-green-500 hover:bg-brand-green-400 text-white shadow-brand-green-500/25'
              }`}
            >
              Assinar Plano Anual
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer({ seasonal }: { seasonal: SeasonalThemeState }) {
  const [contactOpen, setContactOpen] = useState(false);
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';

  return (
    <footer className={`bg-white text-slate-500 py-16 border-t ${
      isChristmas ? 'border-emerald-100' : isNewYear ? 'border-amber-100' : 'border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src={LOGO_BOTTOM} alt="GMS Inventário Logo" className="h-10 w-auto" loading="lazy" width="40" height="40" />
              <span className="text-xl font-extrabold tracking-tight text-brand-blue-900">
                GMS <span className="font-medium text-brand-green-600">Inventário</span>
              </span>
            </div>
            <p className="font-medium text-sm leading-relaxed max-w-sm mb-6 text-slate-500">
              Desenvolvemos soluções tecnológicas para a engenharia florestal moderna, focando na precisão dos dados, velocidade em campo e facilidade nas entregas técnicas.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/company/gms-florestal" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-brand-blue-50 text-slate-400 hover:text-brand-blue-600 transition-colors font-bold text-sm">
                in
              </a>
              <a href="https://www.instagram.com/gmsinventario?igsh=MWl6d2djcTM1ODZ6YQ==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-brand-blue-50 text-slate-400 hover:text-brand-blue-600 transition-colors font-bold text-sm">
                ig
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-slate-900 font-bold mb-6 tracking-tight">Produto</h4>
            <ul className="space-y-3 font-medium text-sm">
              <li><Link to="/gms-geotag" className="text-brand-blue-600 font-bold hover:text-brand-blue-700 transition-colors flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-cyan-500" /> GMS Geo Tag</Link></li>
              <li><a href="#features" className="hover:text-brand-blue-600 transition-colors">Funcionalidades</a></li>
              <li><a href="#benefits" className="hover:text-brand-blue-600 transition-colors">Benefícios</a></li>
              <li><a href="#pricing" className="hover:text-brand-blue-600 transition-colors">Preços</a></li>
              <li><a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-600 transition-colors">Google Play</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-slate-900 font-bold mb-6 tracking-tight">Institucional</h4>
            <ul className="space-y-3 font-medium text-sm flex flex-col items-start">
              <li><a href="https://gmsflorestal.com/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-600 transition-colors">Sobre nós</a></li>
              <li className="w-full">
                <button 
                  onClick={() => setContactOpen(!contactOpen)} 
                  className="flex items-center gap-1.5 hover:text-brand-blue-600 transition-colors outline-none"
                >
                  Contato
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${contactOpen ? 'rotate-180 text-brand-blue-600' : 'text-slate-400'}`} />
                </button>
                <AnimatePresence>
                  {contactOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden w-full"
                    >
                      <div className="pt-3 pb-1 space-y-3 pl-3 border-l-[1.5px] border-slate-100 ml-1 mt-1">
                        <a href="mailto:gmsflorestal+suporte@gmail.com" className="flex items-center gap-2 hover:text-brand-blue-600 transition-colors group">
                          <Mail className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-blue-600 transition-colors" />
                          <span className="truncate">gmsflorestal<wbr/>+suporte<wbr/>@gmail.com</span>
                        </a>
                        <a href="https://wa.me/5589994249016" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand-blue-600 transition-colors group">
                          <Phone className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-blue-600 transition-colors" />
                          <span>(89) 99424-9016</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
              <li><Link to="/termos" className="hover:text-brand-blue-600 transition-colors">Termos de Uso</Link></li>
              <li><Link to="/privacidade" className="hover:text-brand-blue-600 transition-colors">Política de Privacidade</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <p>© {new Date().getFullYear()} GMS Inventário. Todos os direitos reservados.</p>
          <p>
            {isChristmas
              ? 'Feito para quem vive a floresta · Boas Festas e Feliz Natal!'
              : isNewYear
                ? `Feito para quem vive a floresta · Feliz Ano Novo ${seasonal.celebrationYear}!`
                : 'Feito para quem vive a floresta.'}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FAQ({ seasonal }: { seasonal: SeasonalThemeState }) {
  const isChristmas = seasonal.theme === 'christmas';
  const isNewYear = seasonal.theme === 'newyear';
  const faqs = [
    {
      q: "O que é o GMS Inventário?",
      a: "O GMS Inventário é um aplicativo desenvolvido para auxiliar profissionais na organização da coleta de dados em inventários florestais. Ele permite registrar informações de parcelas, árvores e fustes, além de apoiar o uso de GPS, mapas e exportação de dados."
    },
    {
      q: "O GMS Inventário serve para inventário florestal?",
      a: "Sim. O aplicativo foi criado para apoiar atividades de inventário florestal, facilitando o registro de dados em campo, a organização das informações coletadas e a exportação para planilhas e arquivos georreferenciados."
    },
    {
      q: "Quais dados posso registrar no app?",
      a: "O app permite registrar informações como parcelas, árvores, fustes, espécies, CAP, DAP, altura total, altura comercial, família botânica, qualidade do fuste, sanidade, observações e coordenadas geográficas."
    },
    {
      q: "O aplicativo usa GPS?",
      a: "Sim. O GMS Inventário permite utilizar coordenadas GPS para apoiar o registro espacial das parcelas, árvores e pontos coletados em campo."
    },
    {
      q: "O GMS Inventário trabalha com KML e KMZ?",
      a: "Sim. O aplicativo permite importar e exportar arquivos KML/KMZ, facilitando a integração com mapas, limites de áreas e dados georreferenciados."
    },
    {
      q: "O app exporta dados para planilhas?",
      a: "Sim. O GMS Inventário permite exportar dados em formatos úteis para organização, conferência e elaboração de relatórios técnicos."
    },
    {
      q: "O aplicativo substitui o responsável técnico?",
      a: "Não. O GMS Inventário é uma ferramenta de apoio à coleta, organização e exportação de dados. A análise técnica, interpretação dos resultados e responsabilidade profissional continuam sendo do responsável técnico habilitado."
    },
    {
      q: "O GMS Inventário pode ser usado em licenciamento ambiental?",
      a: "O aplicativo pode auxiliar na organização dos dados de campo utilizados em estudos ambientais e inventários florestais relacionados ao licenciamento ambiental, conforme a metodologia adotada pelo responsável técnico."
    },
    {
      q: "Onde posso baixar o GMS Inventário?",
      a: "O GMS Inventário está disponível oficialmente na Google Play Store para dispositivos Android."
    },
    {
      q: "Quem desenvolveu o GMS Inventário?",
      a: "O aplicativo foi desenvolvido pela GMS Florestal, empresa com atuação em inventários florestais, estudos ambientais, geoprocessamento e serviços técnicos florestais."
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-slate-100" id="faq">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Tire suas dúvidas sobre o GMS Inventário</h2>
        </div>
        
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h4 className="text-lg font-bold text-slate-900 mb-2">{faq.q}</h4>
              <p className="text-slate-600 font-medium leading-relaxed text-sm">
                {faq.a}
              </p>
              {idx === 8 && (
                <div className="mt-4">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                      isChristmas
                        ? 'bg-[#145034] hover:bg-[#0e3a25] text-white'
                        : isNewYear
                          ? 'bg-amber-400 hover:bg-amber-500 text-slate-950'
                          : 'bg-brand-blue-500 hover:bg-brand-blue-600 text-white'
                    }`}
                  >
                    Baixar na Google Play
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
