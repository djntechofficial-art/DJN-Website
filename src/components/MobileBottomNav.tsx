import React from 'react';
import { Home, Gamepad2, Disc, Banknote, Wrench } from 'lucide-react';
import { AuthUser, Category, Platform } from '../types/store';

interface MobileBottomNavProps {
  currentPage: string;
  activeCategory: Category | 'all';
  onNavigateHome: () => void;
  onSelectCategory: (category: Category | 'all', platform?: Platform | 'all') => void;
  onNavigateSellConsoles: () => void;
  onNavigateRepairConsole: () => void;
  authUser?: AuthUser | null;
  onOpenAuth?: () => void;
  onOpenUserOrders?: () => void;
  userOrdersCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  activeCategory,
  onNavigateHome,
  onSelectCategory,
  onNavigateSellConsoles,
  onNavigateRepairConsole,
}) => {
  const isHomeActive = currentPage === 'home';
  const isConsolesActive = currentPage === 'consoles';
  const isGamesActive = currentPage === 'preowned_games';
  const isTradeActive = currentPage === 'sell-consoles';
  const isRepairActive = currentPage === 'repair-console';

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0b0f17]/95 backdrop-blur-xl border-t border-gray-200/80 dark:border-gray-800/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_25px_rgba(0,0,0,0.5)] transition-colors"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 h-14 items-center px-1">
        
        {/* 1. HOME */}
        <button
          onClick={onNavigateHome}
          className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer select-none ${
            isHomeActive
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
          aria-label="Navigate Home"
        >
          <Home className={`w-5 h-5 ${isHomeActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 leading-none">Home</span>
        </button>

        {/* 2. CONSOLES */}
        <button
          onClick={() => onSelectCategory('consoles', 'all')}
          className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer select-none ${
            isConsolesActive
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
          aria-label="Browse Consoles"
        >
          <Gamepad2 className={`w-5 h-5 ${isConsolesActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 leading-none">Consoles</span>
        </button>

        {/* 3. GAMES (Pre-Owned & Sealed Discs) */}
        <button
          onClick={() => onSelectCategory('preowned_games', 'all')}
          className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer select-none ${
            isGamesActive
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
          aria-label="Browse Pre-Owned Games"
        >
          <Disc className={`w-5 h-5 ${isGamesActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 leading-none">Games</span>
        </button>

        {/* 4. TRADE (Sell / Trade-In Console) */}
        <button
          onClick={onNavigateSellConsoles}
          className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer select-none ${
            isTradeActive
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
          aria-label="Sell or Trade-In Console"
        >
          <Banknote className={`w-5 h-5 ${isTradeActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 leading-none">Trade</span>
        </button>

        {/* 5. REPAIR (Console & Controller Repairs) */}
        <button
          onClick={onNavigateRepairConsole}
          className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer select-none ${
            isRepairActive
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
          aria-label="Console Repair Service"
        >
          <Wrench className={`w-5 h-5 ${isRepairActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 leading-none">Repair</span>
        </button>

      </div>
    </nav>
  );
};
