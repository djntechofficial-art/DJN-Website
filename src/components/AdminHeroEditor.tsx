import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Link2,
  Loader2,
  Package,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { HeroAmbientColor, HeroSlide, Product, SiteConfig } from '../types/store';
import { DEFAULT_HERO_SLIDES, DEFAULT_SITE_CONFIG } from '../data/siteConfig';
import { uploadHeroBannerImage } from '../lib/supabase';

interface AdminHeroEditorProps {
  configForm: SiteConfig;
  setConfigForm: React.Dispatch<React.SetStateAction<SiteConfig>>;
  products: Product[];
  showToast: (msg: string) => void;
  onToggleProductStock?: (product: Product) => void;
}

const GLOW_OPTIONS: { id: HeroAmbientColor; label: string; dotClass: string }[] = [
  { id: 'blue', label: 'Blue', dotClass: 'bg-blue-500' },
  { id: 'purple', label: 'Purple', dotClass: 'bg-purple-500' },
  { id: 'pink', label: 'Pink', dotClass: 'bg-pink-500' },
  { id: 'emerald', label: 'Emerald', dotClass: 'bg-emerald-500' },
  { id: 'amber', label: 'Amber', dotClass: 'bg-amber-500' },
];

export const AdminHeroEditor: React.FC<AdminHeroEditorProps> = ({
  configForm,
  setConfigForm,
  products,
  showToast,
  onToggleProductStock,
}) => {
  const slides: HeroSlide[] =
    configForm.heroSlides && configForm.heroSlides.length > 0
      ? configForm.heroSlides
      : DEFAULT_HERO_SLIDES;
  const visibleSlidesCount = slides.filter((s) => !s.hidden).length;

  const [uploadingSlideId, setUploadingSlideId] = useState<string | null>(null);
  const [productSearchBySlide, setProductSearchBySlide] = useState<Record<string, string>>({});

  const updateSlides = (nextSlides: HeroSlide[]) => {
    setConfigForm((prev) => ({ ...prev, heroSlides: nextSlides }));
  };

  const updateSlide = (index: number, patch: Partial<HeroSlide>) => {
    const next = slides.map((s, idx) => (idx === index ? { ...s, ...patch } : s));
    updateSlides(next);
  };

  const handleAddSlide = () => {
    const firstProduct = products.find((p) => p.inStock !== false && p.price > 1) || products[0];
    const newSlide: HeroSlide = {
      id: `hero-slide-${Date.now()}`,
      mode: 'product',
      productId: firstProduct?.id || '',
      title: '',
      badgeText: '',
      ambientGlow: 'blue',
    };
    updateSlides([...slides, newSlide]);
  };

  const handleRemoveSlide = (index: number) => {
    if (slides.length <= 1) {
      showToast('At least one hero slide is required.');
      return;
    }
    updateSlides(slides.filter((_, idx) => idx !== index));
  };

  const handleMoveSlide = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    updateSlides(copy);
  };

  const handleUploadImage = async (index: number, slideId: string, file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }

    setUploadingSlideId(slideId);
    try {
      const { url, storedInCloud } = await uploadHeroBannerImage(file);
      updateSlide(index, { mode: 'custom_image', imageUrl: url });
      showToast(
        storedInCloud
          ? 'Hero image uploaded to Supabase Storage.'
          : 'Hero image compressed & attached (run add_hero_customization.sql for cloud storage).'
      );
    } catch (err) {
      console.error('Hero image upload error:', err);
      showToast('Could not upload image. You can still paste an image URL.');
    } finally {
      setUploadingSlideId(null);
    }
  };

  const handleResetDefaults = () => {
    setConfigForm((prev) => ({
      ...prev,
      heroHeadline: DEFAULT_SITE_CONFIG.heroHeadline,
      heroSubheadline: DEFAULT_SITE_CONFIG.heroSubheadline,
      heroPrimaryCta: DEFAULT_SITE_CONFIG.heroPrimaryCta,
      heroSecondaryCta: DEFAULT_SITE_CONFIG.heroSecondaryCta,
      heroSlides: DEFAULT_HERO_SLIDES,
    }));
    showToast('Hero settings reset in form. Click "Save Website Settings" to apply.');
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">
              Hero Section &amp; Showcase Customizer
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Edit homepage heading, subtitle, CTA buttons, and pick website products or upload custom linked hero images.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] hover:bg-gray-100 dark:hover:bg-[#222d42] text-[11px] font-semibold text-gray-700 dark:text-gray-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Hero Defaults</span>
        </button>
      </div>

      {/* Headings & Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
        <div className="sm:col-span-2">
          <label className="font-semibold block mb-1 text-gray-800 dark:text-gray-200">
            Hero Main Heading *
          </label>
          <input
            type="text"
            required
            value={configForm.heroHeadline || ''}
            onChange={(e) => setConfigForm({ ...configForm, heroHeadline: e.target.value })}
            placeholder="PlayStation 5, controllers & certified games."
            className="w-full bg-gray-50 dark:bg-[#1a2333] border border-gray-200 dark:border-gray-700 rounded-xl p-2.5 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="font-semibold block mb-1 text-gray-800 dark:text-gray-200">
            Hero Subheading / Description *
          </label>
          <textarea
            rows={2}
            required
            value={configForm.heroSubheadline || ''}
            onChange={(e) => setConfigForm({ ...configForm, heroSubheadline: e.target.value })}
            placeholder="Brand new consoles, genuine accessories, and verified pre-owned games tested in-house before dispatch."
            className="w-full bg-gray-50 dark:bg-[#1a2333] border border-gray-200 dark:border-gray-700 rounded-xl p-2.5 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="font-semibold block mb-1 text-gray-800 dark:text-gray-200">
            Primary Button Title
          </label>
          <input
            type="text"
            value={configForm.heroPrimaryCta || ''}
            onChange={(e) => setConfigForm({ ...configForm, heroPrimaryCta: e.target.value })}
            placeholder="Shop Consoles"
            className="w-full bg-gray-50 dark:bg-[#1a2333] border border-gray-200 dark:border-gray-700 rounded-xl p-2.5 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="font-semibold block mb-1 text-gray-800 dark:text-gray-200">
            Secondary Button Title
          </label>
          <input
            type="text"
            value={configForm.heroSecondaryCta || ''}
            onChange={(e) => setConfigForm({ ...configForm, heroSecondaryCta: e.target.value })}
            placeholder="Browse Discs"
            className="w-full bg-gray-50 dark:bg-[#1a2333] border border-gray-200 dark:border-gray-700 rounded-xl p-2.5 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Hero Product & Custom Image Slides */}
      <div className="pt-2 border-t border-gray-100 dark:border-gray-800 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-bold text-gray-900 dark:text-white">
              Hero Showcase Slides ({slides.length} total · {visibleSlidesCount} visible)
            </h4>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              Show a website product directly or upload a custom product image and link it to any store product.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddSlide}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Slide</span>
          </button>
        </div>

        <div className="space-y-3">
          {slides.map((slide, index) => {
            const matchedProduct = products.find((p) => p.id === slide.productId);
            const searchQuery = (productSearchBySlide[slide.id] || '').trim().toLowerCase();
            const selectableCatalog = products
              .filter((p) => p.price > 1 && !p.name.toLowerCase().includes('gateway test'))
              .sort((a, b) => Number(b.inStock !== false) - Number(a.inStock !== false));

            const filteredCatalog = searchQuery
              ? selectableCatalog.filter(
                  (p) =>
                    p.name.toLowerCase().includes(searchQuery) ||
                    p.platform.toLowerCase().includes(searchQuery) ||
                    p.category.toLowerCase().includes(searchQuery)
                )
              : selectableCatalog;

            // Ensure currently linked product stays selectable even while searching
            const selectOptions =
              matchedProduct && !filteredCatalog.some((p) => p.id === matchedProduct.id)
                ? [matchedProduct, ...filteredCatalog]
                : filteredCatalog;

            const previewImage =
              slide.mode === 'custom_image'
                ? slide.imageUrl || matchedProduct?.imageUrl || '/hero-ps5-slim.png'
                : matchedProduct?.imageUrl || slide.imageUrl || '/hero-ps5-slim.png';

            const previewTitle =
              slide.title?.trim() || matchedProduct?.name || 'Select a product';

            const isUploading = uploadingSlideId === slide.id;

            return (
              <div
                key={slide.id || index}
                className={`p-3.5 sm:p-4 rounded-xl border space-y-3 text-xs transition-opacity ${
                  slide.hidden
                    ? 'bg-gray-100/80 dark:bg-[#121826] border-dashed border-gray-300 dark:border-gray-700 opacity-75'
                    : 'bg-gray-50/80 dark:bg-[#161e2e] border-gray-200 dark:border-gray-700/80'
                }`}
              >
                {/* Slide Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200/70 dark:border-gray-700/60">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-bold text-[11px]">
                      Slide #{index + 1}
                    </span>
                    {slide.hidden && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 font-bold text-[10px]">
                        Hidden
                      </span>
                    )}
                    <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-300 truncate max-w-[200px] sm:max-w-[300px]">
                      {previewTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {/* Hide / Show Slide Toggle */}
                    <button
                      type="button"
                      onClick={() => updateSlide(index, { hidden: !slide.hidden })}
                      title={slide.hidden ? 'Show this slide on hero section' : 'Hide this slide from hero section'}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                        slide.hidden
                          ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50'
                          : 'bg-white dark:bg-[#111827] border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400'
                      }`}
                    >
                      {slide.hidden ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hidden</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Hide</span>
                        </>
                      )}
                    </button>
                    {/* Glow Color Picker */}
                    <div className="flex items-center gap-1 mr-1.5 px-2 py-1 rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700">
                      <span className="text-[10px] text-gray-400 mr-0.5">Glow:</span>
                      {GLOW_OPTIONS.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => updateSlide(index, { ambientGlow: g.id })}
                          title={`${g.label} Glow`}
                          className={`w-3.5 h-3.5 rounded-full ${g.dotClass} transition-transform cursor-pointer ${
                            (slide.ambientGlow || 'blue') === g.id
                              ? 'ring-2 ring-offset-1 ring-gray-900 dark:ring-white scale-110'
                              : 'opacity-50 hover:opacity-90'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMoveSlide(index, -1)}
                      title="Move slide up"
                      className="p-1.5 rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-blue-600 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === slides.length - 1}
                      onClick={() => handleMoveSlide(index, 1)}
                      title="Move slide down"
                      className="p-1.5 rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-blue-600 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={slides.length <= 1}
                      onClick={() => handleRemoveSlide(index)}
                      title="Delete slide"
                      className="p-1.5 rounded-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Mode Switcher */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => updateSlide(index, { mode: 'product', isWhatsAppPreOrder: false })}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      slide.mode === 'product'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-white dark:bg-[#111827] text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-400'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Website Product</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateSlide(index, { mode: 'custom_image' })}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      slide.mode === 'custom_image'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-white dark:bg-[#111827] text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-400'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Upload Image + Link Product</span>
                  </button>
                </div>

                {/* Slide Content Editor Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
                  {/* Left: Compact Visual Preview */}
                  <div className="md:col-span-3 flex flex-col items-center justify-center p-2.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700/80 min-h-[120px]">
                    <img
                      src={previewImage}
                      alt={previewTitle}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/hero-ps5-slim.png';
                      }}
                      className="w-24 h-24 object-contain"
                    />
                    <span className="mt-1.5 text-[10px] font-semibold text-gray-500 dark:text-gray-400 text-center line-clamp-1">
                      {matchedProduct
                        ? `Links to: ${matchedProduct.name}`
                        : slide.isWhatsAppPreOrder
                        ? 'WhatsApp Pre-Order Action'
                        : 'No product linked'}
                    </span>
                  </div>

                  {/* Right: Slide Inputs */}
                  <div className="md:col-span-9 space-y-2.5">
                    {/* Custom Image Uploader + URL when mode === 'custom_image' */}
                    {slide.mode === 'custom_image' && (
                      <div className="p-2.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 space-y-2">
                        <label className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 block">
                          Hero Product / Banner Image
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer shrink-0 transition-colors">
                            {isUploading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Upload className="w-3.5 h-3.5" />
                            )}
                            <span>{isUploading ? 'Uploading...' : 'Upload Image'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={isUploading}
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                handleUploadImage(index, slide.id, file);
                                e.currentTarget.value = '';
                              }}
                            />
                          </label>

                          <input
                            type="text"
                            value={slide.imageUrl || ''}
                            onChange={(e) => updateSlide(index, { imageUrl: e.target.value })}
                            placeholder="Or paste image URL (https://... or /hero-ps5-slim.png)"
                            className="w-full bg-gray-50 dark:bg-[#1a2333] border border-gray-200 dark:border-gray-700 rounded-lg px-2.5 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    )}

                    {/* Product Picker (Display Product OR Linked Redirect Product) */}
                    <div className="p-2.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 space-y-2">
                      <label className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                        <Link2 className="w-3.5 h-3.5 text-blue-600" />
                        <span>
                          {slide.mode === 'product'
                            ? 'Select Website Product to Display'
                            : 'Link Website Product (Redirects on Click)'}
                        </span>
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <div className="sm:col-span-5 relative">
                          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            value={productSearchBySlide[slide.id] || ''}
                            onChange={(e) =>
                              setProductSearchBySlide((prev) => ({
                                ...prev,
                                [slide.id]: e.target.value,
                              }))
                            }
                            placeholder="Filter products..."
                            className="w-full pl-8 pr-2.5 py-2 rounded-lg bg-gray-50 dark:bg-[#1a2333] border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div className="sm:col-span-7">
                          <select
                            value={slide.productId || ''}
                            onChange={(e) =>
                              updateSlide(index, {
                                productId: e.target.value,
                                ...(slide.mode === 'product' ? { imageUrl: undefined } : {}),
                              })
                            }
                            className="w-full py-2 px-2.5 rounded-lg bg-gray-50 dark:bg-[#1a2333] border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">-- Select Product --</option>
                            {selectOptions.map((prod) => (
                              <option key={prod.id} value={prod.id}>
                                {prod.inStock === false ? '[Out of Stock] ' : ''}
                                {prod.name} — ₹{prod.price.toLocaleString('en-IN')} ({prod.platform})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {matchedProduct && matchedProduct.inStock === false && (
                        <div className="mt-1.5 p-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-800 dark:text-amber-300">
                          <span className="flex items-center gap-1.5 font-medium">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span>
                              <strong>{matchedProduct.name}</strong> is marked <strong>Out of Stock</strong>, so it is hidden from the storefront Hero until restocked.
                            </span>
                          </span>
                          {onToggleProductStock && (
                            <button
                              type="button"
                              onClick={() => onToggleProductStock(matchedProduct)}
                              className="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] cursor-pointer shrink-0 transition-colors"
                            >
                              Mark In Stock
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Title & Badge Overrides */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 block mb-1">
                          Display Title Override <span className="text-gray-400 font-normal">(optional)</span>
                        </label>
                        <input
                          type="text"
                          value={slide.title || ''}
                          onChange={(e) => updateSlide(index, { title: e.target.value })}
                          placeholder={matchedProduct?.name || 'Auto-uses linked product name'}
                          className="w-full bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 block mb-1">
                          Pill Badge Text <span className="text-gray-400 font-normal">(optional)</span>
                        </label>
                        <input
                          type="text"
                          value={slide.badgeText || ''}
                          onChange={(e) => updateSlide(index, { badgeText: e.target.value })}
                          placeholder={
                            matchedProduct?.discountPercent
                              ? `Auto: ${matchedProduct.discountPercent}% OFF`
                              : 'e.g. HOT, NEW, 15% OFF'
                          }
                          className="w-full bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    {/* Optional WhatsApp Pre-Order Action Toggle (for custom image slides) */}
                    {slide.mode === 'custom_image' && (
                      <div className="pt-1 space-y-2">
                        <label className="inline-flex items-center gap-2 text-[11px] font-semibold text-gray-600 dark:text-gray-300 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={Boolean(slide.isWhatsAppPreOrder)}
                            onChange={(e) =>
                              updateSlide(index, { isWhatsAppPreOrder: e.target.checked })
                            }
                            className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <span>Use WhatsApp Pre-Order button instead of product page redirect</span>
                        </label>

                        {slide.isWhatsAppPreOrder && (
                          <input
                            type="text"
                            value={slide.whatsappMessage || ''}
                            onChange={(e) =>
                              updateSlide(index, { whatsappMessage: e.target.value })
                            }
                            placeholder="Pre-filled WhatsApp message..."
                            className="w-full bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Save Footer */}
      <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-[11px] text-gray-500 dark:text-gray-400">
          Changes apply to the homepage Hero immediately after saving.
        </span>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xs shadow-sm shadow-blue-600/20 transition-all cursor-pointer shrink-0"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Hero &amp; Site Settings</span>
        </button>
      </div>
    </div>
  );
};
