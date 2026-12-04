import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import {
  CAFE_ADDRESS,
  CAFE_BRAND,
  FULL_MENU_ITEMS,
  MenuItem,
  formatPriceFa,
  toPersianDigits,
} from '../data/cafeData';

export interface CartEntry {
  id: string;
  name: string;
  priceNum: number;
  priceText: string;
  quantity: number;
}

interface MenuOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
}

const CATEGORIES: { id: 'all' | MenuItem['category']; label: string }[] = [
  { id: 'all', label: 'همه موارد' },
  { id: 'espresso', label: 'اسپرسو بار' },
  { id: 'filter', label: 'قهوه دمی' },
  { id: 'pastry', label: 'شیرینی تازه' },
  { id: 'beans', label: 'دانه قهوه' },
];

export function MenuOrderDrawer({
  isOpen,
  onClose,
  cart,
  onAddToCart,
  onUpdateQty,
  onClearCart,
}: MenuOrderDrawerProps) {
  const [filter, setFilter] = useState<'all' | MenuItem['category']>('all');
  const [customerName, setCustomerName] = useState('');
  const [pickupMode, setPickupMode] = useState<'dinein' | 'pickup'>('dinein');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredItems =
    filter === 'all'
      ? FULL_MENU_ITEMS
      : FULL_MENU_ITEMS.filter((item) => item.category === filter);

  const subtotal = cart.reduce((acc, item) => acc + item.priceNum * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const code = toPersianDigits(Math.floor(1000 + Math.random() * 8999));
    setSubmittedCode(code);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`منو و سفارش ${CAFE_BRAND}`}
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-[#FAF7F0] text-[#231F1C] shadow-2xl flex flex-col border-r border-[rgba(35,31,28,0.12)]"
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[rgba(35,31,28,0.1)] flex items-center justify-between bg-[#F3EFE6]">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#1E4936]">
              منوی کامل {CAFE_BRAND}
            </h2>
            <p className="text-xs text-[#5C5349] mt-0.5">{CAFE_ADDRESS}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
            className="w-10 h-10 rounded-full border border-[rgba(35,31,28,0.14)] flex items-center justify-center text-[#3B342E] hover:bg-[#1E4936] hover:text-[#FAF7F0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filter Bar */}
        <div className="px-6 py-3 border-b border-[rgba(35,31,28,0.08)] flex items-center gap-1.5 overflow-x-auto bg-[#FAF7F0]">
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1E4936] text-[#FAF7F0]'
                    : 'bg-[#EDE7DA] text-[#3B342E] hover:text-[#1E4936]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {submittedCode && (
            <div className="rounded-xl bg-[#1E4936] text-[#FAF7F0] p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#D4B982]">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold text-sm">سفارش شما با موفقیت ثبت شد</span>
              </div>
              <p className="text-xs leading-relaxed text-[#FAF7F0]/90">
                شماره پیگیری: <strong className="tabular-nums-fa">{submittedCode}</strong> · همکاران ما در بار {CAFE_BRAND} آماده آماده‌سازی سفارش شما هستند.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedCode(null)}
                className="text-xs underline text-[#D4B982] cursor-pointer pt-1"
              >
                ثبت سفارش جدید
              </button>
            </div>
          )}

          {/* Menu Items */}
          <ul className="divide-y divide-[rgba(35,31,28,0.08)]">
            {filteredItems.map((item) => (
              <li key={item.id} className="py-3.5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-sm font-semibold text-[#231F1C]">{item.name}</h3>
                    {item.origin && (
                      <span className="text-[11px] text-[#5C5349]">· {item.origin}</span>
                    )}
                  </div>
                  <p className="text-xs text-[#5C5349] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-[#1E4936] tabular-nums-fa whitespace-nowrap">
                    {item.priceText}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedCode(null);
                      onAddToCart(item);
                    }}
                    aria-label={`افزودن ${item.name}`}
                    className="w-9 h-9 rounded-full border border-[#1E4936]/30 text-[#1E4936] hover:bg-[#1E4936] hover:text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Active Cart Summary */}
          <div className="pt-4 border-t border-[rgba(35,31,28,0.14)]">
            <div className="flex items-center gap-2 mb-3 text-[#1E4936]">
              <ShoppingBag className="w-4 h-4" />
              <h3 className="text-sm font-bold">سبد سفارش شما</h3>
            </div>

            {cart.length === 0 ? (
              <p className="text-xs text-[#5C5349] py-3">
                هنوز موردی به سبد اضافه نشده است. از فهرست بالا نوشیدنی یا دانه دلخواه خود را انتخاب کنید.
              </p>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-4">
                <ul className="divide-y divide-[rgba(35,31,28,0.08)] bg-[#F3EFE6] rounded-xl px-4">
                  {cart.map((entry) => (
                    <li
                      key={entry.id}
                      className="py-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#231F1C] truncate">{entry.name}</p>
                        <p className="text-[#5C5349] tabular-nums-fa mt-0.5">
                          {formatPriceFa(entry.priceNum * entry.quantity)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.id, -1)}
                          aria-label="کاهش تعداد"
                          className="w-7 h-7 rounded-full border border-[rgba(35,31,28,0.2)] flex items-center justify-center hover:bg-[#EDE7DA] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center font-semibold tabular-nums-fa">
                          {toPersianDigits(entry.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.id, 1)}
                          aria-label="افزودن تعداد"
                          className="w-7 h-7 rounded-full border border-[rgba(35,31,28,0.2)] flex items-center justify-center hover:bg-[#EDE7DA] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="نام شما برای تحویل سفارش"
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-[rgba(35,31,28,0.18)] bg-white focus:outline-none focus:border-[#1E4936]"
                  />
                  <div className="flex gap-1.5 p-1 rounded-lg bg-[#EDE7DA]">
                    <button
                      type="button"
                      onClick={() => setPickupMode('dinein')}
                      className={`flex-1 py-1.5 rounded text-xs font-medium cursor-pointer ${
                        pickupMode === 'dinein'
                          ? 'bg-[#1E4936] text-[#FAF7F0]'
                          : 'text-[#3B342E]'
                      }`}
                    >
                      سرو در کافه
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickupMode('pickup')}
                      className={`flex-1 py-1.5 rounded text-xs font-medium cursor-pointer ${
                        pickupMode === 'pickup'
                          ? 'bg-[#1E4936] text-[#FAF7F0]'
                          : 'text-[#3B342E]'
                      }`}
                    >
                      تحویل حضوری
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-xs text-[#5C5349] block">مجموع قابل پرداخت</span>
                    <span className="text-base font-bold text-[#1E4936] tabular-nums-fa">
                      {formatPriceFa(subtotal)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 min-h-[44px] rounded-full bg-[#1E4936] hover:bg-[#153527] text-[#FAF7F0] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    ثبت نهایی سفارش
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
