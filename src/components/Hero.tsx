import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { HeroSlide, Product, SiteConfig } from '../types/store';
import { PRODUCTS } from '../data/products';
import { DEFAULT_HERO_SLIDES, DEFAULT_SITE_CONFIG } from '../data/siteConfig';

interface HeroProps {
  onExploreGames: () => void;
  onExploreConsoles: () => void;
  featuredProduct: Product;
  onSelectProduct: (product: Product) => void;
  products?: Product[];
  siteConfig?: SiteConfig;
}

const AMBIENT_GLOW_MAP: Record<string, string> = {
  pink: 'bg-gradient-to-tr from-fuchsia-600/35 via-pink-500/30 to-amber-400/25 dark:from-fuchsia-600/50 dark:via-pink-600/35 dark:to-orange-500/30',
  blue: 'bg-gradient-to-tr from-blue-600/25 via-cyan-400/20 to-blue-500/15 dark:from-blue-600/40 dark:via-cyan-500/30 dark:to-indigo-500/25',
  purple: 'bg-gradient-to-tr from-indigo-600/25 via-purple-500/20 to-blue-600/15 dark:from-indigo-600/40 dark:via-purple-600/30 dark:to-cyan-500/25',
  emerald: 'bg-gradient-to-tr from-emerald-500/30 via-teal-400/20 to-cyan-500/15 dark:from-emerald-500/45 dark:via-teal-500/30 dark:to-cyan-500/25',
  amber: 'bg-gradient-to-tr from-amber-500/30 via-orange-400/20 to-yellow-400/15 dark:from-amber-500/45 dark:via-orange-500/30 dark:to-yellow-500/25',
};

export const Hero: React.FC<HeroProps> = ({
  onExploreGames,
  onExploreConsoles,
  featuredProduct,
  onSelectProduct,
  products = [],
  siteConfig,
}) => {
  const rawSlides: HeroSlide[] =
    siteConfig?.heroSlides && siteConfig.heroSlides.length > 0
      ? siteConfig.heroSlides
      : DEFAULT_HERO_SLIDES;

  const findMatchedProduct = (slide: HeroSlide) =>
    slide.productId
      ? products.find((p) => p.id === slide.productId) ||
        PRODUCTS.find((p) => p.id === slide.productId)
      : undefined;

  const activeSlides = rawSlides.filter((s) => {
    if (s.hidden) return false;
    if (s.mode === 'custom_image') {
      return Boolean(s.imageUrl?.trim() || findMatchedProduct(s) || s.isWhatsAppPreOrder);
    }
    return Boolean(findMatchedProduct(s));
  });

  const nonHiddenSlides = rawSlides.filter((s) => !s.hidden);
  const slides: HeroSlide[] =
    activeSlides.length > 0
      ? activeSlides
      : nonHiddenSlides.length > 0
      ? nonHiddenSlides
      : DEFAULT_HERO_SLIDES;

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;

  useEffect(() => {
    if (activeIndex >= slides.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const current = slides[safeIndex];
    const duration = current?.id === 'gta6' || current?.isWhatsAppPreOrder ? 8500 : 6000;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, duration);
    return () => clearTimeout(timer);
  }, [safeIndex, slides]);

  const baseSlide = slides[safeIndex] || DEFAULT_HERO_SLIDES[0];
  const matchedProduct = findMatchedProduct(baseSlide);

  const isCustomImageMode = baseSlide.mode === 'custom_image';
  const resolvedImage = isCustomImageMode
    ? baseSlide.imageUrl?.trim() || matchedProduct?.imageUrl || featuredProduct?.imageUrl || '/hero-ps5-slim.png'
    : matchedProduct?.imageUrl || baseSlide.imageUrl?.trim() || featuredProduct?.imageUrl || '/hero-ps5-slim.png';

  const resolvedTitle =
    baseSlide.title?.trim() ||
    matchedProduct?.name ||
    featuredProduct?.name ||
    'Featured Product';

  const resolvedPrice = matchedProduct
    ? `₹${matchedProduct.price.toLocaleString('en-IN')}`
    : '';

  const resolvedBadge =
    baseSlide.badgeText?.trim() ||
    (matchedProduct && matchedProduct.discountPercent > 0
      ? `${matchedProduct.discountPercent}% OFF`
      : '');

  const glowClass =
    AMBIENT_GLOW_MAP[baseSlide.ambientGlow || 'blue'] ||
    (baseSlide.ambientGlow?.startsWith('bg-') ? baseSlide.ambientGlow : AMBIENT_GLOW_MAP.blue);

  const headline = siteConfig?.heroHeadline?.trim() || DEFAULT_SITE_CONFIG.heroHeadline;
  const subheadline = siteConfig?.heroSubheadline?.trim() || DEFAULT_SITE_CONFIG.heroSubheadline;
  const primaryCta = siteConfig?.heroPrimaryCta?.trim() || DEFAULT_SITE_CONFIG.heroPrimaryCta || 'Shop Consoles';
  const secondaryCta = siteConfig?.heroSecondaryCta?.trim() || DEFAULT_SITE_CONFIG.heroSecondaryCta || 'Browse Discs';

  const handleProductClick = () => {
    if (baseSlide.isWhatsAppPreOrder) {
      const digits = (siteConfig?.whatsappNumber || DEFAULT_SITE_CONFIG.whatsappNumber || '918446439374').replace(/\D/g, '');
      const message = encodeURIComponent(
        baseSlide.whatsappMessage?.trim() ||
          `Hi DJN Tech, I want to know more about ${resolvedTitle}.`
      );
      window.open(
        `https://wa.me/${digits}?text=${message}`,
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }
    if (matchedProduct) {
      onSelectProduct(matchedProduct);
    } else if (featuredProduct) {
      onSelectProduct(featuredProduct);
    }
  };

  return (
    <section className="relative w-full bg-gradient-to-b from-slate-50/60 via-white to-slate-50/40 dark:from-[#0b0f17] dark:via-[#0e1420] dark:to-[#0b0f17] overflow-hidden transition-colors duration-300">
      
      {/* Background Soft Ambient Lights */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[420px] h-[420px] bg-indigo-500/5 dark:bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-3 sm:pt-6 lg:pt-8 pb-6 sm:pb-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Editorial Content */}
          <div className="lg:col-span-6 flex flex-col justify-start z-10 lg:-mt-4">
            
            {/* Headline - Sofia Sans Condensed */}
            <h1 className="font-sofia-condensed text-[32px] sm:text-[50px] md:text-[58px] lg:text-[66px] xl:text-[74px] font-bold text-black dark:text-white tracking-[-0.95px] leading-[1.06] sm:leading-[1.03]">
              {headline}
            </h1>

            {/* Subline */}
            <p className="mt-2 sm:mt-4 text-xs sm:text-base md:text-lg text-gray-600 dark:text-gray-300 font-medium leading-relaxed max-w-xl">
              {subheadline}
            </p>

            {/* Action CTA Buttons (Side-by-side on mobile & desktop) */}
            <div className="mt-4 sm:mt-7 grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-4 w-full max-w-md sm:max-w-none">
              {baseSlide.isWhatsAppPreOrder ? (
                <button
                  onClick={handleProductClick}
                  className="justify-center px-4 sm:px-7 py-2.5 sm:py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex items-center gap-1.5 active:scale-[0.98]"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white shrink-0" />
                  <span className="truncate">Pre-Order</span>
                </button>
              ) : (
                <button
                  onClick={onExploreConsoles}
                  className="justify-center px-4 sm:px-7 py-2.5 sm:py-3 bg-[#111827] dark:bg-blue-600 hover:bg-black dark:hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex items-center gap-1.5 active:scale-[0.98]"
                >
                  <span className="truncate">{primaryCta}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>
              )}

              <button
                onClick={onExploreGames}
                className="justify-center px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111827] sm:border-transparent sm:bg-transparent text-xs sm:text-sm font-bold text-[#111827] dark:text-gray-200 hover:text-[#1a73e8] dark:hover:text-[#60a5fa] transition-colors cursor-pointer flex items-center gap-1 group"
              >
                <span className="truncate">{secondaryCta}</span>
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 shrink-0" />
              </button>
            </div>

            {/* Trust Pill Strip */}
            <div className="hidden sm:flex mt-7 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
              <span>Free delivery over ₹{(siteConfig?.freeShippingThreshold ?? 1000).toLocaleString('en-IN')}</span>
              <span>·</span>
              <span>1 Month Hardware Warranty</span>
              <span>·</span>
              <span>Verified Pre-Owned</span>
            </div>

          </div>

          {/* Right Column: Frameless Floating 3D Showcase */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[255px] sm:min-h-[380px] lg:min-h-[460px]">
            
            {/* Dynamic Ambient Glow */}
            <div
              className={`absolute w-[240px] sm:w-[360px] lg:w-[430px] h-[240px] sm:h-[360px] lg:h-[430px] rounded-full blur-[85px] opacity-60 dark:opacity-75 pointer-events-none transition-all duration-700 ${glowClass}`}
            />

            {/* Interactive Floating Product */}
            <div
              onClick={handleProductClick}
              className="relative z-10 w-full flex flex-col items-center justify-center cursor-pointer group select-none"
              title={matchedProduct ? `View ${matchedProduct.name}` : `View ${resolvedTitle}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${baseSlide.id}-${resolvedImage}`}
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.04, y: -12 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="relative flex items-center justify-center py-1 sm:py-3"
                >
                  <motion.img
                    src={resolvedImage}
                    alt={resolvedTitle}
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-auto h-[210px] sm:h-[330px] md:h-[380px] lg:h-[430px] max-w-full object-contain filter drop-shadow-[0_20px_32px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105 rounded-2xl"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Compact Product Pill */}
              {baseSlide.isWhatsAppPreOrder ? (
                <motion.div
                  key={`pill-${baseSlide.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 rounded-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl border border-emerald-500/30 dark:border-emerald-500/40 shadow-lg transition-all group-hover:scale-105 max-w-[94vw] sm:max-w-none cursor-pointer"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[11px] sm:text-sm font-bold text-gray-900 dark:text-white truncate">
                    {resolvedTitle}
                  </span>
                  <div className="h-3.5 w-px bg-slate-300/60 dark:bg-slate-700/60 shrink-0" />
                  <span className="flex items-center gap-1 shrink-0 text-emerald-700 dark:text-emerald-400 font-extrabold text-[11px] sm:text-xs">
                    <MessageCircle className="w-3.5 h-3.5 fill-emerald-500 text-white dark:text-emerald-950" />
                    <span>{resolvedBadge || 'WhatsApp'}</span>
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key={`pill-${baseSlide.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 rounded-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 shadow-lg transition-all group-hover:scale-105 max-w-[94vw] sm:max-w-none"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-[11px] sm:text-sm font-bold text-gray-900 dark:text-white truncate">
                    {resolvedTitle}
                  </span>
                  {(resolvedPrice || resolvedBadge) && (
                    <div className="h-3.5 w-px bg-slate-300/60 dark:bg-slate-700/60 shrink-0" />
                  )}
                  {(resolvedPrice || resolvedBadge) && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      {resolvedPrice && (
                        <span className="text-xs sm:text-sm font-black text-blue-600 dark:text-blue-400 font-mono">
                          {resolvedPrice}
                        </span>
                      )}
                      {resolvedBadge && (
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded-md">
                          {resolvedBadge}
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

            </div>

            {/* Carousel Slide Switcher Dots */}
            {slides.length > 1 && (
              <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 z-20">
                {slides.map((item, idx) => (
                  <button
                    key={item.id || idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(idx);
                    }}
                    aria-label={`Show ${item.title || `Slide ${idx + 1}`}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      safeIndex === idx
                        ? 'w-6 h-2 bg-blue-600 dark:bg-blue-400'
                        : 'w-2 h-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};




