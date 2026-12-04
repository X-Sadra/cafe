import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, MapPin, Plus } from 'lucide-react';
import {
  BREW_METHODS,
  CAFE_ADDRESS,
  CAFE_BRAND,
  CAFE_HOURS,
  CAFE_PHONE,
  CAFE_ROAST_DAYS,
  FULL_MENU_ITEMS,
  GRIND_OPTIONS,
  IMAGES,
  MenuItem,
  ROAST_BAG_OPTIONS,
} from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

interface ExpandedEditorialFlowProps {
  onAddToCart: (item: MenuItem) => void;
  onAddCustomBean: (name: string, priceNum: number, priceText: string) => void;
  onOpenMenuDrawer: () => void;
  onOpenVisitModal: () => void;
  onOpenLightbox: (src: string, caption: string) => void;
}

export function ExpandedEditorialFlow({
  onAddToCart,
  onAddCustomBean,
  onOpenMenuDrawer,
  onOpenVisitModal,
  onOpenLightbox,
}: ExpandedEditorialFlowProps) {
  const [selectedBrewId, setSelectedBrewId] = useState<string>(BREW_METHODS[0].id);
  const [selectedBagId, setSelectedBagId] = useState<'250' | '500'>('250');
  const [selectedGrindId, setSelectedGrindId] = useState<'whole' | 'filter' | 'espresso'>('whole');
  const [justAddedBean, setJustAddedBean] = useState(false);

  const activeBrew = BREW_METHODS.find((m) => m.id === selectedBrewId) || BREW_METHODS[0];
  const activeBag = ROAST_BAG_OPTIONS.find((b) => b.id === selectedBagId) || ROAST_BAG_OPTIONS[0];
  const activeGrind = GRIND_OPTIONS.find((g) => g.id === selectedGrindId) || GRIND_OPTIONS[0];

  const signatureLatte = FULL_MENU_ITEMS.find((i) => i.id === 'latte-signature')!;
  const pourOverDrink = FULL_MENU_ITEMS.find((i) => i.id === 'v60-ethiopia')!;

  const handleAddBeanBag = () => {
    onAddCustomBean(
      `دانه برشته‌شده ${CAFE_BRAND} (${activeBag.label} · ${activeGrind.label})`,
      activeBag.priceNum,
      activeBag.priceText
    );
    setJustAddedBean(true);
    window.setTimeout(() => setJustAddedBean(false), 1800);
  };

  return (
    <div className="relative bg-[#EDE7DA] border-t border-[rgba(35,31,28,0.08)]">
      {/* ================= 1. POUR-OVER BREWING EDITORIAL SECTION ================= */}
      <section
        id="pourover-section"
        className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Photography Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#FAF7F0] p-3 sm:p-4 shadow-[0_18px_40px_rgba(35,28,20,0.09)]"
          >
            <div className="relative aspect-[3/4] lg:h-full lg:aspect-auto min-h-[420px] rounded-xl overflow-hidden bg-[#1E4936]">
              <ResilientImage
                src={IMAGES.copperPourover}
                alt="دم‌آوری دستی با کتری گردن‌غاز مسی و قوری شیشه‌ای در کافه"
                fallbackTitle="دم‌آوری دستی"
                onClick={() =>
                  onOpenLightbox(
                    IMAGES.copperPourover,
                    'دم‌آوری دستی با کتری مسی و دانه تک‌خاستگاه در کافه'
                  )
                }
                className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/38 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-[#FAF7F0]">
                <p className="text-sm leading-relaxed">
                  عصاره‌گیری آرام با کتری مسی برای حفظ عطرهای گلی و میوه‌ای دانه
                </p>
                <span className="shrink-0 px-2.5 py-1 rounded bg-black/50 border border-white/15 text-xs tabular-nums-fa">
                  ۱/۳
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy & Interactive Brew Specs */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 text-right">
            <div>
              <p className="text-xs text-[#5C5349] mb-2">آیین دم‌آوری · دقت در دما و زمان</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#231F1C] leading-snug text-balance">
                دم‌آوری دستی با کتری مسی و دانه تک‌خاستگاه
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.9] text-[#4A423A]">
                هر روش دم‌آوری چهرهٔ تازه‌ای از یک دانه را آشکار می‌کند. در میز بار {CAFE_BRAND}، باریستاها متناسب با ویژگی هر برداشت، دما، درجه آسیاب و سرعت ریزش آب را تنظیم می‌کنند.
              </p>

              {/* Interactive Brew Method Segmented Control */}
              <div className="mt-8">
                <p className="text-xs font-medium text-[#5C5349] mb-3">انتخاب روش دم‌آوری:</p>
                <div
                  role="tablist"
                  aria-label="روش‌های دم‌آوری"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E3DCCD] rounded-xl"
                >
                  {BREW_METHODS.map((method) => {
                    const isSelected = method.id === selectedBrewId;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedBrewId(method.id)}
                        className={`px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-[#1E4936] text-[#FAF7F0] shadow-sm'
                            : 'text-[#3B342E] hover:text-[#1E4936]'
                        }`}
                      >
                        {method.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Unboxed Editorial Spec Grid */}
              <div className="mt-6 border-y border-[rgba(35,31,28,0.12)] divide-y divide-[rgba(35,31,28,0.08)]">
                <div className="py-3.5 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-[#5C5349] block">نسبت قهوه به آب</span>
                    <span className="text-base font-semibold text-[#1E4936] tabular-nums-fa mt-0.5 block">
                      {activeBrew.ratio}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#5C5349] block">دمای آب</span>
                    <span className="text-base font-semibold text-[#1E4936] tabular-nums-fa mt-0.5 block">
                      {activeBrew.temp}
                    </span>
                  </div>
                </div>
                <div className="py-3.5 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-[#5C5349] block">زمان دم‌آوری</span>
                    <span className="text-base font-semibold text-[#231F1C] tabular-nums-fa mt-0.5 block">
                      {activeBrew.duration}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#5C5349] block">درجه آسیاب</span>
                    <span className="text-base font-semibold text-[#231F1C] mt-0.5 block">
                      {activeBrew.grind}
                    </span>
                  </div>
                </div>
                <div className="py-4">
                  <p className="text-sm leading-relaxed text-[#3B342E]">{activeBrew.notes}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(pourOverDrink)}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#1E4936] hover:bg-[#153527] text-[#FAF7F0] text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>سفارش {pourOverDrink.name}</span>
              </button>
              <button
                type="button"
                onClick={onOpenMenuDrawer}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full border border-[#1E4936]/30 hover:border-[#1E4936] text-[#1E4936] text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>فهرست قهوه‌های دمی</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. SUNLIT OVERHEAD LATTE ART SECTION ================= */}
      <section
        id="latte-section"
        className="bg-[#F3EFE6] border-y border-[rgba(35,31,28,0.08)] py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Editorial Text */}
            <div className="lg:col-span-5 order-2 lg:order-1 text-right">
              <p className="text-xs text-[#5C5349] mb-2">اسپرسو بار · صبح‌های روشن</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#231F1C] leading-snug text-balance">
                تعادل شیر تازه و اسپرسو در نور میزهای چوبی
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.9] text-[#4A423A]">
                فنجان لاتهٔ {CAFE_BRAND} با دبل اسپرسوی تازه عصاره‌گیری‌شده و شیر بخاردهی‌شده با بافت مخملی آماده می‌شود؛ همراهی آرام برای صبح‌های کاری یا گفت‌وگوی عصرگاهی.
              </p>

              <div className="mt-6 space-y-3 border-t border-[rgba(35,31,28,0.1)] pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#5C5349]">پیشنهاد باریستا</span>
                  <span className="font-semibold text-[#231F1C]">لاته ویژه + کروسان هل و بادام</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5C5349]">بافت فوم</span>
                  <span className="font-medium text-[#231F1C]">مخملی و ریزحباب در دمای ۶۲ درجه</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAddToCart(signatureLatte)}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#1E4936] hover:bg-[#153527] text-[#FAF7F0] text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>افزودن {signatureLatte.name} ({signatureLatte.priceText})</span>
                </button>
              </div>
            </div>

            {/* Sunlit Overhead Latte Photo Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 order-1 lg:order-2 rounded-2xl overflow-hidden bg-[#FAF7F0] p-3 sm:p-4 shadow-[0_18px_40px_rgba(35,28,20,0.09)]"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#231F1C]">
                <ResilientImage
                  src={IMAGES.latteOverhead}
                  alt="نمای از بالای فنجان لاته آرت روی میز چوبی با دانه‌های قهوه و قاشق برنجی"
                  fallbackTitle="لاته آرت روی میز چوبی"
                  onClick={() =>
                    onOpenLightbox(
                      IMAGES.latteOverhead,
                      'نمای آفتاب‌گیر فنجان لاته با قاشق برنجی و دانه‌های برشته‌شده در کافه'
                    )
                  }
                  className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/78 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-[#FAF7F0]">
                  <p className="text-xs sm:text-sm leading-relaxed">
                    میز چوب گردو، قاشق برنجی و دانه‌های برشته‌شده در نور صبحگاهی پنجره
                  </p>
                  <span className="shrink-0 px-2.5 py-1 rounded bg-black/50 border border-white/15 text-xs tabular-nums-fa">
                    ۲/۳
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= 3. ROASTED BEANS & KRAFT BAG CLOSE-UP SECTION ================= */}
      <section
        id="roast-section"
        className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Close-up Roasted Beans Photo Card with 3/3 Counter Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 rounded-2xl overflow-hidden bg-[#FAF7F0] p-3 sm:p-4 shadow-[0_18px_40px_rgba(35,28,20,0.09)]"
          >
            <div className="relative aspect-[3/4] lg:h-full lg:aspect-auto min-h-[420px] rounded-xl overflow-hidden bg-[#231F1C]">
              <ResilientImage
                src={IMAGES.roastedBeans}
                alt="نمای نزدیک دانه‌های قهوه برشته‌شده در حال ریختن از پاکت کاغذی کرافت"
                fallbackTitle="بسته دانه قهوه"
                onClick={() =>
                  onOpenLightbox(
                    IMAGES.roastedBeans,
                    'دانه‌های تازه برشته‌شده کارگاه کافه در پاکت کاغذی کرافت'
                  )
                }
                className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/84 via-black/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-[#FAF7F0]">
                <div className="text-right">
                  <span className="text-[11px] text-[#D4B982] block mb-1">
                    برشته‌کاری تازه در کارگاه
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    دانه‌های دست‌چین‌شده با برشت مدیوم، بسته‌بندی‌شده در پاکت‌های کرافت سوپاپ‌دار
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded bg-black/55 border border-white/20 text-xs font-semibold tabular-nums-fa text-[#FAF7F0]">
                  ۳/۳
                </span>
              </div>
            </div>
          </motion.div>

          {/* Interactive Roast Package Configurator */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 text-right">
            <div>
              <p className="text-xs text-[#5C5349] mb-2">فروشگاه دانه · برشت هفتگی</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#231F1C] leading-snug text-balance">
                عطر کارگاه {CAFE_BRAND} را به خانه ببرید
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.9] text-[#4A423A]">
                دانه‌های ما هر شنبه و سه‌شنبه در حجم محدود برشته می‌شوند تا بیشترین طراوت و پیچیدگی طعمی را در دم‌آوری خانگی تجربه کنید.
              </p>

              {/* Bag Weight Selector */}
              <div className="mt-8 space-y-5">
                <div>
                  <span className="text-xs font-medium text-[#5C5349] block mb-2.5">
                    انتخاب وزن بسته:
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {ROAST_BAG_OPTIONS.map((bag) => {
                      const active = bag.id === selectedBagId;
                      return (
                        <button
                          key={bag.id}
                          type="button"
                          onClick={() => setSelectedBagId(bag.id)}
                          className={`p-3.5 rounded-xl border text-right transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'border-[#1E4936] bg-[#1E4936]/8 text-[#1E4936]'
                              : 'border-[rgba(35,31,28,0.14)] bg-[#FAF7F0] text-[#3B342E] hover:border-[#1E4936]/40'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{bag.label}</span>
                          <span className="block text-xs mt-1 tabular-nums-fa opacity-85">
                            {bag.priceText}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grind Selector */}
                <div>
                  <span className="text-xs font-medium text-[#5C5349] block mb-2.5">
                    نوع آسیاب:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {GRIND_OPTIONS.map((grind) => {
                      const active = grind.id === selectedGrindId;
                      return (
                        <button
                          key={grind.id}
                          type="button"
                          onClick={() => setSelectedGrindId(grind.id)}
                          className={`px-4 py-2.5 min-h-[42px] rounded-lg border text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                            active
                              ? 'border-[#1E4936] bg-[#1E4936] text-[#FAF7F0]'
                              : 'border-[rgba(35,31,28,0.14)] bg-[#FAF7F0] text-[#3B342E] hover:border-[#1E4936]/40'
                          }`}
                        >
                          {grind.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(35,31,28,0.12)] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#5C5349] block">قیمت بسته انتخابی</span>
                <span className="text-lg font-bold text-[#1E4936] tabular-nums-fa">
                  {activeBag.priceText}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddBeanBag}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#1E4936] hover:bg-[#153527] text-[#FAF7F0] text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                {justAddedBean ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>به سبد سفارش اضافه شد</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>افزودن بسته قهوه به سبد</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. VISIT & EDITORIAL FOOTER ================= */}
      <footer
        id="visit-section"
        className="cover-linen-texture text-[#FAF7F0] pt-16 pb-10 border-t border-[#D4B982]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="lg:col-span-5 text-right">
              <span className="font-editorial text-4xl font-bold text-[#FAF7F0] block">
                {CAFE_BRAND}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/80 max-w-md">
                فضایی آرام برای نوشیدن قهوه تخصصی، ورق زدن کتاب و تجربه دم‌آوری دستی با دانه‌های تازه برشته‌شده.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenMenuDrawer}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#FAF7F0] hover:bg-[#EDE7DA] text-[#1E4936] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>مشاهده کامل منو</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenVisitModal}
                  className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-full border border-[#D4B982]/60 hover:bg-[#D4B982]/15 text-[#FAF7F0] text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  رزرو میز و ساعت بازدید
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-right">
              <div className="rounded-xl bg-[#153527]/75 border border-[#D4B982]/25 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-[#D4B982] text-xs font-medium">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>نشانی {CAFE_BRAND}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#FAF7F0]">{CAFE_ADDRESS}</p>
                <p className="text-xs text-[#FAF7F0]/75 tabular-nums-fa pt-1">
                  تلفن هماهنگی: {CAFE_PHONE}
                </p>
              </div>

              <div className="rounded-xl bg-[#153527]/75 border border-[#D4B982]/25 p-5 space-y-3 text-sm">
                <div>
                  <span className="text-xs text-[#D4B982] block mb-1">ساعات کاری</span>
                  <p className="text-[#FAF7F0] tabular-nums-fa">{CAFE_HOURS}</p>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <span className="text-xs text-[#D4B982] block mb-1">روزهای برشته‌کاری</span>
                  <p className="text-[#FAF7F0]/90 text-xs sm:text-sm">{CAFE_ROAST_DAYS}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F0]/70">
            <p>© ۱۴۰۵ {CAFE_BRAND} · تمامی حقوق محفوظ است</p>
            <p>{CAFE_ADDRESS}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
