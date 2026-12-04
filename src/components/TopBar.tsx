import { CAFE_BRAND, toPersianDigits } from '../data/cafeData';

interface TopBarProps {
  cartCount: number;
  onOpenMenuDrawer: () => void;
  onNavigateSection: (target: 'book' | 'pourover' | 'latte' | 'roast' | 'visit') => void;
}

export function TopBar({
  cartCount,
  onOpenMenuDrawer,
  onNavigateSection,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#EDE7DA]/88 backdrop-blur-md border-b border-[rgba(35,31,28,0.09)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-editorial text-2xl sm:text-[26px] font-bold text-[#1E4936] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4936] rounded"
        >
          {CAFE_BRAND}
        </a>

        {/* Zone 2: Concise single-line Persian nav links */}
        <nav
          aria-label="ناوبری اصلی"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3B342E]"
        >
          <button
            type="button"
            onClick={() => onNavigateSection('book')}
            className="hover:text-[#1E4936] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E4936]/50 cursor-pointer"
          >
            کتابچه منو
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('pourover')}
            className="hover:text-[#1E4936] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E4936]/50 cursor-pointer"
          >
            دم‌آوری دستی
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('latte')}
            className="hover:text-[#1E4936] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E4936]/50 cursor-pointer"
          >
            اسپرسو بار
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('roast')}
            className="hover:text-[#1E4936] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E4936]/50 cursor-pointer"
          >
            برشته‌کاری
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('visit')}
            className="hover:text-[#1E4936] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E4936]/50 cursor-pointer"
          >
            نشانی و بازدید
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenMenuDrawer}
            className="px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium text-[#FAF7F0] bg-[#1E4936] hover:bg-[#153527] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4936]"
          >
            {cartCount > 0
              ? `سبد سفارش (${toPersianDigits(cartCount)})`
              : 'منو و سفارش'}
          </button>
        </div>
      </div>
    </header>
  );
}
