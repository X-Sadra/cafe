import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Check } from 'lucide-react';
import { MenuItem } from './data/cafeData';
import { TopBar } from './components/TopBar';
import { HardcoverBookStage } from './components/HardcoverBookStage';
import { ExpandedEditorialFlow } from './components/ExpandedEditorialFlow';
import { CartEntry, MenuOrderDrawer } from './components/MenuOrderDrawer';
import { VisitModal } from './components/VisitModal';
import { PhotoLightbox } from './components/PhotoLightbox';

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisitOpen, setIsVisitOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string | null; caption: string }>({
    src: null,
    caption: '',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          priceNum: item.priceNum,
          priceText: item.priceText,
          quantity: 1,
        },
      ];
    });
    showToast(`«${item.name}» به سبد سفارش اضافه شد`);
  };

  const handleAddCustomBean = (name: string, priceNum: number, priceText: string) => {
    const id = `bean-${name}`;
    setCart((prev) => {
      const existing = prev.find((e) => e.id === id);
      if (existing) {
        return prev.map((e) =>
          e.id === id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { id, name, priceNum, priceText, quantity: 1 }];
    });
    showToast(`«${name}» به سبد سفارش اضافه شد`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleNavigateSection = (
    target: 'book' | 'pourover' | 'latte' | 'roast' | 'visit'
  ) => {
    const idMap: Record<typeof target, string> = {
      book: 'book-section',
      pourover: 'pourover-section',
      latte: 'latte-section',
      roast: 'roast-section',
      visit: 'visit-section',
    };
    const el = document.getElementById(idMap[target]);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" dir="rtl" className="min-h-screen bg-[#EDE7DA] text-[#231F1C]">
        <TopBar
          cartCount={totalItems}
          onOpenMenuDrawer={() => setIsMenuOpen(true)}
          onNavigateSection={handleNavigateSection}
        />

        <main>
          <HardcoverBookStage
            onAddToCart={handleAddToCart}
            onOpenMenuDrawer={() => setIsMenuOpen(true)}
            onOpenVisitModal={() => setIsVisitOpen(true)}
            onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
          />

          <ExpandedEditorialFlow
            onAddToCart={handleAddToCart}
            onAddCustomBean={handleAddCustomBean}
            onOpenMenuDrawer={() => setIsMenuOpen(true)}
            onOpenVisitModal={() => setIsVisitOpen(true)}
            onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
          />
        </main>

        <MenuOrderDrawer
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onClearCart={() => setCart([])}
        />

        <VisitModal isOpen={isVisitOpen} onClose={() => setIsVisitOpen(false)} />

        <PhotoLightbox
          src={lightbox.src}
          caption={lightbox.caption}
          onClose={() => setLightbox({ src: null, caption: '' })}
        />

        {/* Subtle non-intrusive Persian confirmation toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#1E4936] text-[#FAF7F0] text-xs sm:text-sm shadow-xl border border-[#D4B982]/40"
          >
            <Check className="w-4 h-4 text-[#D4B982] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
