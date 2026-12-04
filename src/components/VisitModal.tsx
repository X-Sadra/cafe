import { useEffect, useState } from 'react';
import { CalendarClock, CheckCircle2, MapPin, X } from 'lucide-react';
import {
  CAFE_ADDRESS,
  CAFE_BRAND,
  CAFE_HOURS,
  CAFE_PHONE,
  CAFE_ROAST_DAYS,
  toPersianDigits,
} from '../data/cafeData';

interface VisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VisitModal({ isOpen, onClose }: VisitModalProps) {
  const [guestName, setGuestName] = useState('');
  const [guestsCount, setGuestsCount] = useState('۲ نفر');
  const [timeSlot, setTimeSlot] = useState('۱۷:۰۰ تا ۱۹:۰۰');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`رزرو میز و بازدید از ${CAFE_BRAND}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-[#FAF7F0] text-[#231F1C] shadow-2xl border border-[#D4B982]/50 overflow-hidden"
      >
        <div className="px-6 py-4 bg-[#1E4936] text-[#FAF7F0] flex items-center justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-bold">بازدید و رزرو میز در {CAFE_BRAND}</h2>
            <p className="text-xs text-[#D4B982] mt-0.5">{CAFE_HOURS}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-[#FAF7F0] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-right">
          <div className="rounded-xl bg-[#F3EFE6] border border-[rgba(35,31,28,0.1)] p-4 space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#1E4936] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#1E4936] block mb-0.5">نشانی دقیق</span>
                <p className="text-[#3B342E] leading-relaxed">{CAFE_ADDRESS}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 pt-2 border-t border-[rgba(35,31,28,0.08)]">
              <CalendarClock className="w-4 h-4 text-[#1E4936] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#1E4936] block mb-0.5">
                  روزهای برشته‌کاری و تماس
                </span>
                <p className="text-[#3B342E] tabular-nums-fa">
                  {CAFE_ROAST_DAYS} · تلفن: {CAFE_PHONE}
                </p>
              </div>
            </div>
          </div>

          {confirmed ? (
            <div className="rounded-xl bg-[#1E4936]/10 border border-[#1E4936]/25 p-5 space-y-2 text-right">
              <div className="flex items-center gap-2 text-[#1E4936] font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>میز شما با موفقیت رزرو شد</span>
              </div>
              <p className="text-xs leading-relaxed text-[#3B342E]">
                مهمان گرامی {guestName || 'عزیز'}، میز برای <strong>{guestsCount}</strong> در بازه{' '}
                <strong className="tabular-nums-fa">{timeSlot}</strong> به نام شما در {CAFE_BRAND} ثبت گردید.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
                  onClose();
                }}
                className="mt-2 px-4 py-2 rounded-full bg-[#1E4936] text-[#FAF7F0] text-xs font-medium cursor-pointer"
              >
                بستن
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#3B342E] mb-1.5">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="مثلاً سارا محمدی"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[rgba(35,31,28,0.18)] bg-white focus:outline-none focus:border-[#1E4936]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#3B342E] mb-1.5">
                    تعداد نفرات
                  </label>
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-lg border border-[rgba(35,31,28,0.18)] bg-white focus:outline-none focus:border-[#1E4936]"
                  >
                    <option value="۱ نفر">{toPersianDigits(1)} نفر (میز مطالعه)</option>
                    <option value="۲ نفر">{toPersianDigits(2)} نفر</option>
                    <option value="۴ نفر">{toPersianDigits(4)} نفر</option>
                    <option value="۶ نفر">{toPersianDigits(6)} نفر</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3B342E] mb-1.5">
                    بازه زمانی حضور
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-lg border border-[rgba(35,31,28,0.18)] bg-white focus:outline-none focus:border-[#1E4936]"
                  >
                    <option value="۹:۰۰ تا ۱۱:۰۰">۹:۰۰ تا ۱۱:۰۰ (صبح)</option>
                    <option value="۱۲:۰۰ تا ۱۴:۰۰">۱۲:۰۰ تا ۱۴:۰۰ (ظهر)</option>
                    <option value="۱۷:۰۰ تا ۱۹:۰۰">۱۷:۰۰ تا ۱۹:۰۰ (عصر)</option>
                    <option value="۱۹:۳۰ تا ۲۱:۳۰">۱۹:۳۰ تا ۲۱:۳۰ (شب)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 min-h-[44px] rounded-full bg-[#1E4936] hover:bg-[#153527] text-[#FAF7F0] text-sm font-medium transition-colors cursor-pointer"
              >
                ثبت درخواست رزرو میز
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
