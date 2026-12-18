import { HeroSlide, SiteConfig } from '../types/store';

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'gta6',
    mode: 'custom_image',
    productId: 'gta-6-disc',
    imageUrl: '/hero-gta6.png',
    title: 'Grand Theft Auto VI (PS5 Digital Edition)',
    badgeText: 'WhatsApp',
    isWhatsAppPreOrder: true,
    whatsappMessage:
      'Hi DJN Tech, I want to pre-order Grand Theft Auto VI (GTA 6) PS5 Digital Edition. Please share the pricing and booking details.',
    ambientGlow: 'pink',
  },
  {
    id: 'console',
    mode: 'product',
    productId: 'ps5-slim-disc',
    imageUrl: '/hero-ps5-slim.png',
    ambientGlow: 'blue',
  },
  {
    id: 'controller',
    mode: 'product',
    productId: 'dualsense-midnight-black',
    imageUrl: '/hero-dualsense.png',
    ambientGlow: 'purple',
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  storeName: 'DJN Tech',
  phone: '+91 84464 39374',
  whatsappNumber: '918446439374',
  email: 'djntechofficial@gmail.com',
  instagram: '@djntech',
  supportHours: 'Monday to Sunday, 10:00 AM – 9:00 PM IST',
  address: '101, Chamunda CHS, Delisle Road, Lower Parel East, Mumbai 400011',
  marqueeAnnouncement: 'Free Express Shipping Across India · Tested Pre-Owned & Sealed Consoles · 1 Month Shop Warranty on Consoles & Controllers (Testing Warranty on Nintendo) · WhatsApp Support',
  heroHeadline: 'PlayStation 5, controllers & certified games.',
  heroSubheadline: 'Brand new consoles, genuine accessories, and verified pre-owned games tested in-house before dispatch.',
  heroPrimaryCta: 'Shop Consoles',
  heroSecondaryCta: 'Browse Discs',
  heroSlides: DEFAULT_HERO_SLIDES,
  promoCode: 'DJN2026',
  promoDiscountPercent: 10,
  freeShippingThreshold: 1000,
  standardShippingFee: 99,
  razorpayKeyId: 'rzp_live_TpRIohlYKoheVz',
  razorpayEnabled: true,
  maintenanceMode: false,
  maintenanceHeadline: 'Upgrading the Gaming Experience',
  maintenanceMessage: 'We are currently performing scheduled system upgrades, optimizing server performance, and restocking our verified PlayStation & Xbox inventory. We will be back online shortly!',
  maintenanceEstimatedReturn: 'Back Today at 6:00 PM IST',
};
