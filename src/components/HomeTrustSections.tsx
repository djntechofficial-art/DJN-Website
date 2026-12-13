import React from 'react';
import { ShieldCheck, Headphones, Truck } from 'lucide-react';
import { GoogleReviewsSection } from './GoogleReviewsSection';

interface HomeTrustSectionsProps {
  onShopNow: () => void;
}

export const HomeTrustSections: React.FC<HomeTrustSectionsProps> = () => {
  return (
    <div className="space-y-8 sm:space-y-12 w-full">
      
      {/* Three Trust Pillars Row */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-5">
          
          <div className="p-3.5 sm:p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#e5e7eb] dark:border-[#1e293b] flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white">Shop Warranty</h3>
              <p className="text-[11px] sm:text-xs text-[#6b7280] dark:text-gray-400 mt-0.5">
                1 Month on consoles &amp; controllers · 1 Day testing on discs.
              </p>
            </div>
          </div>

          <div className="p-3.5 sm:p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#e5e7eb] dark:border-[#1e293b] flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white">Direct Support</h3>
              <p className="text-[11px] sm:text-xs text-[#6b7280] dark:text-gray-400 mt-0.5">
                Fast help via WhatsApp &amp; phone before and after purchase.
              </p>
            </div>
          </div>

          <div className="p-3.5 sm:p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#e5e7eb] dark:border-[#1e293b] flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white">Free Express Shipping</h3>
              <p className="text-[11px] sm:text-xs text-[#6b7280] dark:text-gray-400 mt-0.5">
                Insured delivery across India (Free above ₹1,000).
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Verified Google Reviews Section */}
      <GoogleReviewsSection />
    </div>
  );
};
