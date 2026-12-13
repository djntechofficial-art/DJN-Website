import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { Product } from '../types/store';
import { PRODUCTS } from '../data/products';

interface HeroProps {
  onExploreGames: () => void;
  onExploreConsoles: () => void;
  featuredProduct: Product;
  onSelectProduct: (product: Product) => void;
  products?: Product[];
}

interface HeroItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  price: string;
  mrp: string;
  discount: string;
  image: string;
  productId: string;
  ambientGlow: string;
  badgeText: string;
  isExternalWhatsApp?: boolean;
  whatsappNumber?: string;
  whatsappMessage?: string;
}

const HERO_ITEMS: HeroItem[] = [
  {
    id: 'gta6',
    label: 'Upcoming Pre-Order',
    title: 'Grand Theft Auto VI (PS5 Digital Edition)',
    subtitle: 'Rockstar Games · Official PS5 Digital Edition · Pre-Order on WhatsApp',
    price: 'Pre-Order Now',
    mrp: '',
    discount: 'HOT',
    image: '/hero-gta6.png',
    productId: 'gta-6-disc',
    isExternalWhatsApp: true,
    whatsappNumber: '+91 84464 39374',
    whatsappMessage: 'Hi DJN Tech, I want to pre-order Grand Theft Auto VI (GTA 6) PS5 Digital Edition. Please share the pricing and booking details.',
    ambientGlow: 'bg-gradient-to-tr from-fuchsia-600/35 via-pink-500/30 to-amber-400/25 dark:from-fuchsia-600/50 dark:via-pink-600/35 dark:to-orange-500/30',
    badgeText: 'Pre-Order on WhatsApp',
  },
  {
    id: 'console',
    label: 'Consoles',
    title: 'PlayStation 5 Slim (Disc Edition) 1TB',
    subtitle: '1TB Custom SSD · 4K 120Hz · Ray Tracing · Ultra HD Blu-ray',
    price: '₹62,000',
    mrp: '₹64,990',
    discount: '5% OFF',
    image: '/hero-ps5-slim.png',
    productId: 'ps5-slim-disc',
    ambientGlow: 'bg-gradient-to-tr from-blue-600/25 via-cyan-400/20 to-blue-500/15 dark:from-blue-600/40 dark:via-cyan-500/30 dark:to-indigo-500/25',
    badgeText: 'DJN Tech Store Warranty',
  },
  {
    id: 'controller',
    label: 'Controllers',
    title: 'PlayStation 5 DualSense Wireless Controller (Midnight Black)',
    subtitle: 'Midnight Black · Haptic Feedback & Adaptive Triggers',
    price: '₹4,200',
    mrp: '₹6,390',
    discount: '34% OFF',
    image: '/hero-dualsense.png',
    productId: 'dualsense-midnight-black',
    ambientGlow: 'bg-gradient-to-tr from-indigo-600/25 via-purple-500/20 to-blue-600/15 dark:from-indigo-600/40 dark:via-purple-600/30 dark:to-cyan-500/25',
    badgeText: 'Original DualSense',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onExploreGames,
  onExploreConsoles,
  featuredProduct,
  onSelectProduct,
  products = [],
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-switch between featured products (GTA VI appears first and stays for at least 8.5 seconds)
  useEffect(() => {
    const duration = HERO_ITEMS[activeIndex].id === 'gta6' ? 8500 : 6000;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_ITEMS.length);
    }, duration);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const baseItem = HERO_ITEMS[activeIndex];
  const matchedProduct =
    products.find((p) => p.id === baseItem.productId) ||
    PRODUCTS.find((p) => p.id === baseItem.productId);

  const currentItem = {
    ...baseItem,
    title: matchedProduct?.name || baseItem.title,
    price: baseItem.isExternalWhatsApp
      ? baseItem.price
      : matchedProduct
      ? `₹${matchedProduct.price.toLocaleString('en-IN')}`
      : baseItem.price,
    mrp: baseItem.isExternalWhatsApp
      ? baseItem.mrp
      : matchedProduct && matchedProduct.mrp > matchedProduct.price
      ? `₹${matchedProduct.mrp.toLocaleString('en-IN')}`
      : baseItem.mrp,
    discount: baseItem.isExternalWhatsApp
      ? baseItem.discount
      : matchedProduct && matchedProduct.discountPercent
      ? `${matchedProduct.discountPercent}% OFF`
      : baseItem.discount,
  };

  const handleProductClick = () => {
    if (baseItem.isExternalWhatsApp) {
      const message = encodeURIComponent(
        baseItem.whatsappMessage ||
          'Hi DJN Tech, I want to pre-order Grand Theft Auto VI (GTA 6) PS5 Digital Edition. Please share the pricing and booking details.'
      );
      window.open(
        `https://wa.me/918446439374?text=${message}`,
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
            <h1 className="font-sofia-condensed text-[34px] sm:text-[50px] md:text-[58px] lg:text-[66px] xl:text-[74px] font-bold text-black dark:text-white tracking-[-0.95px] leading-[1.06] sm:leading-[1.03]">
              <span className="sm:hidden">PlayStation 5 &amp; Tested Games</span>
              <span className="hidden sm:inline">PlayStation 5, controllers &amp; certified games.</span>
            </h1>

            {/* Subline */}
            <p className="mt-2 sm:mt-4 text-xs sm:text-base md:text-lg text-gray-600 dark:text-gray-300 font-medium leading-relaxed max-w-xl">
              <span className="sm:hidden">Consoles, controllers &amp; verified pre-owned discs.</span>
              <span className="hidden sm:inline">Brand new consoles, genuine accessories, and verified pre-owned games tested in-house before dispatch.</span>
            </p>

            {/* Action CTA Buttons (Side-by-side on mobile & desktop) */}
            <div className="mt-4 sm:mt-7 grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-4 w-full max-w-md sm:max-w-none">
              {baseItem.isExternalWhatsApp ? (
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
                  <span className="truncate">Shop Consoles</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>
              )}

              <button
                onClick={onExploreGames}
                className="justify-center px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111827] sm:border-transparent sm:bg-transparent text-xs sm:text-sm font-bold text-[#111827] dark:text-gray-200 hover:text-[#1a73e8] dark:hover:text-[#60a5fa] transition-colors cursor-pointer flex items-center gap-1 group"
              >
                <span className="truncate">Browse Discs</span>
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 shrink-0" />
              </button>
            </div>

            {/* Trust Pill Strip */}
            <div className="hidden sm:flex mt-7 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
              <span>Free delivery over ₹1,000</span>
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
              className={`absolute w-[240px] sm:w-[360px] lg:w-[430px] h-[240px] sm:h-[360px] lg:h-[430px] rounded-full blur-[85px] opacity-60 dark:opacity-75 pointer-events-none transition-all duration-700 ${currentItem.ambientGlow}`}
            />

            {/* Interactive Floating Product */}
            <div
              onClick={handleProductClick}
              className="relative z-10 w-full flex flex-col items-center justify-center cursor-pointer group select-none"
              title={`View ${currentItem.title}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.04, y: -12 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="relative flex items-center justify-center py-1 sm:py-3"
                >
                  <motion.img
                    src={currentItem.image}
                    alt={currentItem.title}
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-auto h-[210px] sm:h-[330px] md:h-[380px] lg:h-[430px] max-w-full object-contain filter drop-shadow-[0_20px_32px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Compact Product Pill */}
              {baseItem.isExternalWhatsApp ? (
                <motion.div
                  key={`pill-${currentItem.id}`}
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
                    {currentItem.title}
                  </span>
                  <div className="h-3.5 w-px bg-slate-300/60 dark:bg-slate-700/60 shrink-0" />
                  <span className="flex items-center gap-1 shrink-0 text-emerald-700 dark:text-emerald-400 font-extrabold text-[11px] sm:text-xs">
                    <MessageCircle className="w-3.5 h-3.5 fill-emerald-500 text-white dark:text-emerald-950" />
                    <span>WhatsApp</span>
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key={`pill-${currentItem.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 rounded-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 shadow-lg transition-all group-hover:scale-105 max-w-[94vw] sm:max-w-none"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-[11px] sm:text-sm font-bold text-gray-900 dark:text-white truncate">
                    {currentItem.title}
                  </span>
                  <div className="h-3.5 w-px bg-slate-300/60 dark:bg-slate-700/60 shrink-0" />
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-xs sm:text-sm font-black text-blue-600 dark:text-blue-400 font-mono">
                      {currentItem.price}
                    </span>
                    {currentItem.discount && (
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded-md">
                        {currentItem.discount}
                      </span>
                    )}
                  </div>
                </motion.div>
              )}

            </div>

            {/* Carousel Slide Switcher Dots */}
            <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 z-20">
              {HERO_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  aria-label={`Show ${item.title}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    activeIndex === idx
                      ? 'w-6 h-2 bg-blue-600 dark:bg-blue-400'
                      : 'w-2 h-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};




