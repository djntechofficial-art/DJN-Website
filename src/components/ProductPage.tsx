import React, { useState, useEffect } from 'react';
import {
  Star,
  ShieldCheck,
  Truck,
  Zap,
  ShoppingCart,
  Heart,
  Share2,
  Check,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Package,
  Award,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { Product } from '../types/store';
import { ProductCard } from './ProductCard';
import { GameCaseFrame } from './GameCaseFrame';

interface ProductPageProps {
  product: Product;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  isInCart: boolean;
  onBack: () => void;
  onNavigateCategory: (category: Product['category']) => void;
  onNavigateHome: () => void;
}

const getCategoryLabel = (cat: Product['category']) => {
  switch (cat) {
    case 'consoles':
      return 'Consoles';
    case 'playstation_handheld':
      return 'PlayStation Handheld';
    case 'controllers':
      return 'Controllers';
    case 'preowned_games':
      return 'Pre-Owned Games';
    case 'gamesloaded':
      return 'Games Loaded';
    case 'accessories':
      return 'Accessories';
    default:
      return 'All Products';
  }
};

const getWarrantyText = (product: Product) => {
  if (product.warranty?.trim()) return product.warranty.trim();
  const isNintendoConsole =
    (product.platform === 'Switch' || product.name.toLowerCase().includes('nintendo')) &&
    product.category === 'consoles';
  if (isNintendoConsole) return 'Testing Warranty';
  if (
    product.category === 'consoles' ||
    product.category === 'playstation_handheld' ||
    product.category === 'controllers' ||
    product.category === 'gamesloaded'
  )
    return '1 Month Shop Warranty';
  if (product.category === 'preowned_games') return '1 Day Testing Warranty';
  return 'DJN Tech Warranty';
};

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  allProducts,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isWishlisted,
  isInCart,
  onBack,
  onNavigateCategory,
  onNavigateHome,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [isDisclosuresOpen, setIsDisclosuresOpen] = useState(false);

  // Scroll to top on product change & reset collapsible states
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsDescExpanded(false);
    setIsDisclosuresOpen(false);

    const originalTitle = document.title;
    document.title = `${product.name} | DJN Tech Online Store`;

    const targetUrl = `/product/${product.id}`;
    if (typeof window !== 'undefined' && window.location.pathname !== targetUrl) {
      window.history.replaceState({ type: 'product', id: product.id }, '', targetUrl);
    }

    return () => {
      document.title = originalTitle;
    };
  }, [product.id, product.name]);

  const similarProducts = allProducts
    .filter((p) => p.id !== product.id && (p.category === product.category || p.platform === product.platform))
    .slice(0, 6);

  const recommendedGear = allProducts
    .filter((p) => p.id !== product.id && p.category !== product.category)
    .slice(0, 4);

  const handleShare = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://djntech.net';
    const shareUrl = `${origin}/product/${product.id}`;

    if (navigator.share) {
      navigator
        .share({
          title: `${product.name} · DJN Tech`,
          text: `Check out ${product.name} on DJN Tech!`,
          url: shareUrl,
        })
        .then(() => {
          setCopiedLink(true);
          setTimeout(() => setCopiedLink(false), 2000);
        })
        .catch(() => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(shareUrl);
            setCopiedLink(true);
            setTimeout(() => setCopiedLink(false), 2000);
          }
        });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const cleanHighlights = (product.features || []).filter((feat) => {
    const featLower = feat.toLowerCase();
    const nameLower = product.name.toLowerCase();
    if (featLower.includes('25-point') || featLower.includes('doorstep replacement')) return false;
    if (product.category === 'consoles') {
      if (
        (featLower.includes('dualshock') ||
          featLower.includes('dualsense') ||
          featLower.includes('joy-con') ||
          (featLower.includes('includes') && featLower.includes('controller'))) &&
        !nameLower.includes('controller') &&
        !nameLower.includes('bundle')
      ) {
        return false;
      }
      if (
        (featLower.includes('connection cables') ||
          featLower.includes('original cables') ||
          featLower.includes('hdmi') ||
          featLower.includes('power cord') ||
          featLower.includes('power cable')) &&
        !nameLower.includes('cable')
      ) {
        return false;
      }
    }
    return true;
  });

  const cleanBoxItems = (() => {
    const rawItems = product.inTheBox && product.inTheBox.length > 0 ? product.inTheBox : [product.name];
    const sanitized = rawItems.filter((item) => {
      const itemLower = item.toLowerCase();
      const nameLower = product.name.toLowerCase();
      if (itemLower.includes('qa certificate') || itemLower.includes('verification certificate')) return false;
      if (product.category === 'consoles') {
        if (
          (itemLower.includes('dualshock') ||
            itemLower.includes('dualsense') ||
            itemLower.includes('controller')) &&
          !nameLower.includes('controller') &&
          !nameLower.includes('bundle')
        ) {
          return false;
        }
        if ((itemLower.includes('cable') || itemLower.includes('cord')) && !nameLower.includes('cable')) {
          return false;
        }
        if (itemLower.includes('stand') && !nameLower.includes('stand')) return false;
        if (itemLower.includes('grip') && !nameLower.includes('grip')) return false;
      }
      if (product.category === 'controllers') {
        if (itemLower.includes('batteries') && !nameLower.includes('batteries') && !nameLower.includes('battery')) return false;
        if (itemLower.includes('manual') || itemLower.includes('guide')) return false;
      }
      return true;
    });
    return sanitized.length > 0 ? sanitized : [product.name];
  })();

  const isEnquiry = Boolean(product.isEnquiryOnly || product.price === 0);
  const warrantyLabel = getWarrantyText(product);
  const descriptionText = (product.description || '').trim();
  const showReadMore = descriptionText.length > 180;

  const renderBuyActions = (compactMobile = false) => (
    <div className={compactMobile ? 'pt-3 lg:hidden' : 'hidden lg:block w-full mt-4'}>
      {isEnquiry ? (
        <div>
          <a
            href={`https://wa.me/918446439374?text=${encodeURIComponent(
              product.whatsappMessage ||
                `Hi DJN Tech, I want to pre-order / enquire about: ${product.name}. Please share pricing and booking details.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm bg-[#25d366] hover:bg-[#20ba5a] text-white flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Pre-Order on WhatsApp</span>
          </a>
          <p className="text-[11px] text-center text-gray-500 dark:text-gray-400 mt-1.5">
            Zero advance payment · Instant WhatsApp confirmation
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => onAddToCart(product)}
              className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                isInCart
                  ? 'bg-[#10b981] hover:bg-[#059669] text-white'
                  : 'bg-[#ff9f00] hover:bg-[#f59400] text-white'
              }`}
            >
              {isInCart ? <Check className="w-4 h-4 shrink-0" /> : <ShoppingCart className="w-4 h-4 shrink-0" />}
              <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
            </button>

            <button
              onClick={() => onBuyNow(product)}
              className="py-3 px-3 rounded-xl font-bold text-xs sm:text-sm bg-[#fb641b] hover:bg-[#ea550a] text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <Zap className="w-4 h-4 shrink-0" />
              <span>Buy Now</span>
            </button>
          </div>

          <a
            href={`https://wa.me/918446439374?text=${encodeURIComponent(
              `Hi DJN Tech, I am interested in purchasing: ${product.name} (₹${product.price}). Is it available for delivery?`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="w-full py-2.5 px-3 rounded-xl font-semibold text-xs text-[#075e54] dark:text-emerald-300 bg-[#25d366]/10 dark:bg-emerald-950/30 border border-[#25d366]/30 dark:border-emerald-800 hover:bg-[#25d366]/20 transition-colors flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4 text-[#25d366] shrink-0" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full bg-[#f8f9fa] dark:bg-[#0b0f17] min-h-screen py-4 sm:py-6 text-[#212121] dark:text-gray-100 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        
        {/* Compact Breadcrumbs */}
        <div className="flex items-center justify-between gap-3 py-2 mb-3 text-xs text-[#6b7280] dark:text-gray-400">
          <nav className="flex items-center gap-1 min-w-0 truncate">
            <button
              onClick={onNavigateHome}
              className="hover:text-[#1a73e8] dark:hover:text-[#60a5fa] font-medium cursor-pointer shrink-0"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca3af] dark:text-gray-600 shrink-0" />
            <button
              onClick={() => onNavigateCategory(product.category)}
              className="hover:text-[#1a73e8] dark:hover:text-[#60a5fa] font-medium cursor-pointer shrink-0"
            >
              {getCategoryLabel(product.category)}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca3af] dark:text-gray-600 shrink-0" />
            <span className="text-[#111827] dark:text-white font-semibold truncate">
              {product.name}
            </span>
          </nav>

          <button
            onClick={onBack}
            className="flex items-center gap-1 text-xs font-semibold text-[#1a73e8] dark:text-[#60a5fa] hover:opacity-80 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        </div>

        {/* Main Product Card */}
        <div className="bg-white dark:bg-[#111827] rounded-2xl border border-[#e5e7eb] dark:border-[#1e293b] shadow-xs p-4 sm:p-6 lg:p-8 mb-8 sm:mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start">
            
            {/* LEFT COLUMN: Gallery (+ Desktop Sticky Buy Actions) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center">
              <div className="relative w-full aspect-square max-h-[380px] sm:max-h-none bg-[#fbfcfd] dark:bg-[#161f30] border border-[#eaedf0] dark:border-[#2d3748] rounded-2xl p-5 sm:p-7 flex items-center justify-center overflow-hidden group">
                {/* Wishlist */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 dark:bg-[#1e293b]/95 border border-[#eaedf0] dark:border-gray-700 flex items-center justify-center shadow-xs transition-transform hover:scale-110 cursor-pointer ${
                    isWishlisted ? 'text-[#e11d48]' : 'text-[#6b7280] dark:text-gray-300 hover:text-[#e11d48]'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                {product.category === 'preowned_games' && product.id !== 'gta-6-disc' ? (
                  <GameCaseFrame
                    imageUrl={product.imageUrl}
                    name={product.name}
                    platform={product.platform}
                    size="detail"
                    className="h-full py-1"
                  />
                ) : (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain filter drop-shadow-md transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                  />
                )}
              </div>

              {renderBuyActions(false)}
            </div>

            {/* RIGHT COLUMN: Title, Price, Mobile Buy Actions, Highlights, Overview, In Box */}
            <div className="lg:col-span-7 flex flex-col min-w-0">
              
              {/* Condition, Badge & Share */}
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-bold text-[#1a73e8] dark:text-[#60a5fa] uppercase tracking-wider">
                    {product.category === 'gamesloaded'
                      ? 'Games Loaded'
                      : `${product.platform === 'Switch' || product.platform === 'Nintendo' ? 'Nintendo Switch' : product.platform} · ${getCategoryLabel(product.category)}`}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {product.condition}
                  </span>
                  {product.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                        product.badge === 'ONLY GAME CARD'
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          : product.badge === 'WITH BOX'
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                          : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>
                
                <button
                  onClick={handleShare}
                  className="text-xs text-[#6b7280] dark:text-gray-400 hover:text-[#111827] dark:hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedLink ? 'Copied!' : 'Share'}</span>
                </button>
              </div>

              {(product.id === 'test-razorpay-1rs' || product.price === 1) && (
                <div className="mb-2.5 px-3 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 flex items-center gap-2 text-xs font-bold text-purple-900 dark:text-purple-200">
                  <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                  <span>Admin ₹1 Test Item (Hidden from public visitors)</span>
                </div>
              )}

              {/* Title & Subtitle */}
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#111827] dark:text-white tracking-tight leading-tight">
                {product.name}
              </h1>
              {product.subtitle && (
                <p className="text-xs sm:text-sm text-[#6b7280] dark:text-gray-300 mt-1 font-medium">
                  {product.subtitle}
                </p>
              )}

              {/* Rating Row */}
              <div className="flex items-center gap-2.5 mt-2.5 pb-3.5 border-b border-[#f3f4f6] dark:border-[#1e293b]">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#388e3c] text-white text-xs font-bold">
                  <span>{product.rating}</span>
                  <Star className="w-3 h-3 fill-current" />
                </div>
                <span className="text-xs text-[#6b7280] dark:text-gray-400 font-medium">
                  {product.reviewCount} Ratings
                </span>
              </div>

              {/* Price & Dispatch Summary */}
              <div className="py-3.5 border-b border-[#f3f4f6] dark:border-[#1e293b] space-y-2">
                {isEnquiry ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                      Pre-Order / Enquiry
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded-full">
                      Zero Advance Checkout
                    </span>
                  </div>
                ) : (
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="text-2xl sm:text-3xl font-black text-[#111827] dark:text-white">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.mrp > product.price && (
                      <>
                        <span className="text-sm sm:text-base text-[#9ca3af] dark:text-gray-500 line-through">
                          ₹{product.mrp.toLocaleString('en-IN')}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#388e3c] dark:text-emerald-400">
                          {product.discountPercent}% OFF
                        </span>
                      </>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-xs font-medium text-[#059669] dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isEnquiry
                      ? 'Pre-Orders Open · Express All-India Dispatch on Release'
                      : 'Ready to ship · 2–4 day insured delivery (Free over ₹1,000)'}
                  </span>
                </div>
              </div>

              {/* Mobile Buy Actions placed right below Price */}
              {renderBuyActions(true)}

              {/* Single Clean 3-Card Trust & Warranty Strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 py-3.5 border-b border-[#f3f4f6] dark:border-[#1e293b] text-center">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#f9fafb] dark:bg-[#161f30] border border-[#eaedf0] dark:border-[#2d3748]">
                  <ShieldCheck className="w-4 h-4 text-[#1a73e8] dark:text-[#60a5fa] mx-auto mb-1" />
                  <span className="text-[11px] font-bold text-[#111827] dark:text-white block leading-tight">
                    Warranty
                  </span>
                  <span className="text-[10px] text-[#6b7280] dark:text-gray-400 leading-tight mt-0.5 block">
                    {warrantyLabel}
                  </span>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#f9fafb] dark:bg-[#161f30] border border-[#eaedf0] dark:border-[#2d3748]">
                  <Truck className="w-4 h-4 text-[#059669] dark:text-emerald-400 mx-auto mb-1" />
                  <span className="text-[11px] font-bold text-[#111827] dark:text-white block leading-tight">
                    Insured Packing
                  </span>
                  <span className="text-[10px] text-[#6b7280] dark:text-gray-400 block mt-0.5">
                    Safe delivery
                  </span>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#f9fafb] dark:bg-[#161f30] border border-[#eaedf0] dark:border-[#2d3748]">
                  <Award className="w-4 h-4 text-[#9333ea] dark:text-purple-400 mx-auto mb-1" />
                  <span className="text-[11px] font-bold text-[#111827] dark:text-white block leading-tight">
                    DJN Assured
                  </span>
                  <span className="text-[10px] text-[#6b7280] dark:text-gray-400 block mt-0.5">
                    100% Tested
                  </span>
                </div>
              </div>

              {/* Overview / Description */}
              {descriptionText && (
                <div className="py-3.5 border-b border-[#f3f4f6] dark:border-[#1e293b]">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">
                    Overview
                  </h3>
                  <p className={`text-xs text-[#4b5563] dark:text-gray-300 leading-relaxed ${!isDescExpanded && showReadMore ? 'line-clamp-3' : ''}`}>
                    {descriptionText}
                  </p>
                  {showReadMore && (
                    <button
                      type="button"
                      onClick={() => setIsDescExpanded((v) => !v)}
                      className="mt-1 text-[11px] font-bold text-[#1a73e8] dark:text-[#60a5fa] hover:underline cursor-pointer"
                    >
                      {isDescExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </div>
              )}

              {/* Key Highlights */}
              {cleanHighlights.length > 0 && (
                <div className="py-3.5 border-b border-[#f3f4f6] dark:border-[#1e293b]">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                    Key Highlights
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#4b5563] dark:text-gray-300">
                    {cleanHighlights.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1a73e8] dark:bg-[#60a5fa] shrink-0 mt-1.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* In The Box */}
              <div className="mt-3.5 p-3 rounded-xl bg-[#f9fafb] dark:bg-[#161f30] border border-[#eaedf0] dark:border-[#2d3748]">
                <span className="text-xs font-bold text-[#111827] dark:text-white mb-1.5 flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-[#1a73e8] dark:text-[#60a5fa]" />
                  In The Box
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cleanBoxItems.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md text-[11px] bg-white dark:bg-[#111827] border border-[#e5e7eb] dark:border-gray-700 text-[#4b5563] dark:text-gray-300 font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Collapsible Seller & Legal Disclosures */}
              <div className="mt-3 rounded-xl bg-gray-50 dark:bg-[#161f30] border border-gray-200/80 dark:border-gray-800 text-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setIsDisclosuresOpen((v) => !v)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between text-left font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100/70 dark:hover:bg-gray-800/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Seller &amp; Legal Info
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDisclosuresOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDisclosuresOpen && (
                  <div className="px-3.5 pb-3 pt-2 border-t border-gray-200/60 dark:border-gray-700/60 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-[#4b5563] dark:text-gray-300">
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">Warranty: </span>
                      <span>{warrantyLabel} (excludes physical/liquid damage)</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">Net Quantity: </span>
                      <span>1 Unit</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">Origin: </span>
                      <span>
                        {product.platform === 'PS5' || product.platform === 'PS4'
                          ? 'Japan / China'
                          : product.platform === 'Xbox'
                          ? 'China / Vietnam'
                          : product.platform === 'Switch' || product.platform === 'Nintendo'
                          ? 'Japan / Vietnam'
                          : 'India'}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">Grievance Care: </span>
                      <span>+91 84464 39374 · djntechofficial@gmail.com</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">Seller: </span>
                      <span>DJN Tech, 101, Chamunda CHS, Lower Parel East, Mumbai 400011</span>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* Recommended Products */}
        {similarProducts.length > 0 && (
          <section className="mb-8 sm:mb-10">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#e5e7eb] dark:border-[#1e293b]">
              <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white tracking-tight">
                Customers Also Viewed
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
              {similarProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onSelect={(selected) => onSelectProduct(selected)}
                  onAddToCart={(prod) => onAddToCart(prod)}
                  onToggleWishlist={(prod) => onToggleWishlist(prod)}
                  isWishlisted={false}
                  isInCart={false}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recommended Accessories */}
        {recommendedGear.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#e5e7eb] dark:border-[#1e293b]">
              <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white tracking-tight">
                Recommended Gear &amp; Accessories
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {recommendedGear.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onSelect={(selected) => onSelectProduct(selected)}
                  onAddToCart={(prod) => onAddToCart(prod)}
                  onToggleWishlist={(prod) => onToggleWishlist(prod)}
                  isWishlisted={false}
                  isInCart={false}
                />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
