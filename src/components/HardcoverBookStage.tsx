import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ChevronDown, Plus } from 'lucide-react';
import {
  BOOK_MENU_ITEMS,
  CAFE_ADDRESS,
  CAFE_BRAND,
  CAFE_HOURS,
  CAFE_ROAST_DAYS,
  IMAGES,
  MenuItem,
} from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

interface HardcoverBookStageProps {
  onAddToCart: (item: MenuItem) => void;
  onOpenMenuDrawer: () => void;
  onOpenVisitModal: () => void;
  onOpenLightbox: (src: string, caption: string) => void;
}

const STAGE_STOPS = [
  { id: 0, label: 'روی جلد', progress: 0.0 },
  { id: 1, label: 'منوی کافه', progress: 0.31 },
  { id: 2, label: 'نگارخانه برشته‌کاری', progress: 0.6 },
  { id: 3, label: 'داستان و دم‌آوری', progress: 0.92 },
] as const;

export function HardcoverBookStage({
  onAddToCart,
  onOpenMenuDrawer,
  onOpenVisitModal,
  onOpenLightbox,
}: HardcoverBookStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.55,
  });

  const [leaf0Flipped, setLeaf0Flipped] = useState(false);
  const [leaf1Flipped, setLeaf1Flipped] = useState(false);
  const [leaf2Flipped, setLeaf2Flipped] = useState(false);
  const [activeStage, setActiveStage] = useState<0 | 1 | 2 | 3>(0);
  const [mobileStage, setMobileStage] = useState<0 | 1 | 2 | 3>(0);

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    setLeaf0Flipped(v >= 0.19);
    setLeaf1Flipped(v >= 0.46);
    setLeaf2Flipped(v >= 0.75);

    if (v < 0.16) setActiveStage(0);
    else if (v < 0.45) setActiveStage(1);
    else if (v < 0.74) setActiveStage(2);
    else setActiveStage(3);
  });

  // 3D book transforms (in deterministic physical LTR coordinate space for CSS rotateY)
  const bookShiftX = useTransform(smoothProgress, [0, 0.06, 0.28], ['-25%', '-25%', '0%']);
  const bookAmbientRotateX = useTransform(smoothProgress, [0, 0.12, 0.9, 1], [6, 2, 1.5, 0]);
  const bookShadowOpacity = useTransform(smoothProgress, [0, 0.25, 1], [0.22, 0.16, 0.14]);

  // Leaf angles
  const coverAngle = useTransform(smoothProgress, [0.06, 0.3], [0, -180]);
  const leaf1Angle = useTransform(smoothProgress, [0.34, 0.58], [0, -180]);
  const leaf2Angle = useTransform(smoothProgress, [0.62, 0.88], [0, -180]);

  // Curved page-turn lighting & cast shadow across spine during mid-turn
  const coverTurnShadow = useTransform(smoothProgress, [0.06, 0.18, 0.3], [0, 0.34, 0]);
  const leaf1TurnShadow = useTransform(smoothProgress, [0.34, 0.46, 0.58], [0, 0.36, 0]);
  const leaf2TurnShadow = useTransform(smoothProgress, [0.62, 0.75, 0.88], [0, 0.36, 0]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  const jumpToStage = (progressValue: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = trackTop + Math.max(0, scrollable * progressValue);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section id="book-section" aria-label="کتابچه تعاملی کافه" className="relative">
      {/* ================= DESKTOP / TABLET 3D HARDCOVER BOOK ================= */}
      <div ref={trackRef} className="hidden md:block relative h-[360vh]">
        <div className="sticky top-16 h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-6 overflow-hidden">
          {/* Warm ambient table surface glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(250,247,240,0.65)_0%,rgba(237,231,218,0)_68%)]"
          />

          {/* 3D Perspective Book Wrapper */}
          <div className="relative w-full flex items-center justify-center book-perspective">
            <motion.div
              dir="ltr"
              style={{
                x: bookShiftX,
                rotateX: bookAmbientRotateX,
              }}
              className="relative w-[min(920px,88vw)] h-[min(590px,70vh)] preserve-3d will-change-transform"
            >
              {/* Angled soft drop shadow beneath book */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: bookShadowOpacity }}
                className="pointer-events-none absolute -bottom-7 left-[51%] right-[-1%] h-12 rounded-[50%] bg-[#201912] blur-2xl"
              />
              {leaf0Flipped && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-7 left-[-1%] right-[50%] h-12 rounded-[50%] bg-[#201912]/16 blur-2xl transition-opacity duration-500"
                />
              )}

              {/* Back Hardcover Board (Left Base - exposed slightly around inner cover) */}
              <div
                aria-hidden="true"
                className={`absolute inset-y-[-6px] left-[-6px] w-[calc(50%+6px)] rounded-l-[14px] cover-linen-texture shadow-2xl transition-opacity duration-300 ${
                  leaf0Flipped ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Back Hardcover Board (Right Base under all pages) */}
              <div
                aria-hidden="true"
                className="absolute inset-y-[-6px] right-[-6px] w-[calc(50%+6px)] rounded-r-[14px] cover-linen-texture shadow-[0_24px_48px_rgba(24,20,14,0.22)]"
              />

              {/* ================= STATIC RIGHT BASE (STAGE 3 RIGHT PAGE: COPPER KETTLE POUR-OVER) ================= */}
              <div
                className={`absolute inset-y-0 left-1/2 w-1/2 rounded-r-[8px] paper-surface page-stack-right overflow-hidden border-r border-[#D6CEBA] ${
                  activeStage === 3 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{ zIndex: 10 }}
              >
                {/* Left spine crease shading */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#201912]/14 via-[#201912]/5 to-transparent z-20"
                />

                <div dir="rtl" className="relative h-full w-full p-4 lg:p-5 flex flex-col">
                  <div className="relative flex-1 rounded-[6px] overflow-hidden bg-[#1E4936]">
                    <ResilientImage
                      src={IMAGES.copperPourover}
                      alt="دم‌آوری دستی قهوه با کتری گردن‌غاز مسی و سرور شیشه‌ای در کافه"
                      fallbackTitle="دم‌آوری دستی"
                      onClick={() =>
                        onOpenLightbox(
                          IMAGES.copperPourover,
                          'دم‌آوری دستی با کتری گردن‌غاز مسی و دانه تک‌خاستگاه'
                        )
                      }
                      className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 hover:scale-[1.02]"
                    />
                    {/* Contrast scrim overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/82 via-black/42 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5 flex items-end justify-between gap-4 text-[#FAF7F0]">
                      <div className="text-right">
                        <p className="text-[11px] text-[#D4B982] font-medium mb-1">
                          آیین دم‌آوری دستی
                        </p>
                        <p className="text-xs lg:text-sm leading-relaxed text-[#FAF7F0]/95">
                          ریزش آرام آب با دمای ۹۳ درجه از کتری مسی بر بستر قهوه تازه آسیاب‌شده
                        </p>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded bg-black/45 backdrop-blur-sm border border-white/15 text-xs font-medium tabular-nums-fa text-[#FAF7F0]">
                        ۱/۳
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ================= LEAF 2: FRONT = STAGE 2 RIGHT (ROASTED BEANS + ۰۱), BACK = STAGE 3 LEFT (STORY + INFO) ================= */}
              <motion.div
                style={{
                  rotateY: leaf2Angle,
                  transformOrigin: 'left center',
                  zIndex: leaf2Flipped ? 30 : 20,
                }}
                className="absolute inset-y-0 left-1/2 w-1/2 preserve-3d will-change-transform"
              >
                {/* FRONT OF LEAF 2 (Stage 2 Right Page) */}
                <div
                  dir="rtl"
                  className={`absolute inset-0 backface-hidden rounded-r-[8px] paper-surface page-stack-right overflow-hidden border-r border-[#D6CEBA] ${
                    activeStage === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#201912]/15 via-[#201912]/5 to-transparent z-20"
                  />
                  {/* Turn shadow overlay */}
                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: leaf2TurnShadow }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/45 via-black/15 to-transparent z-30"
                  />

                  <div className="h-full flex flex-col justify-between p-5 lg:p-7">
                    <div className="flex items-start justify-between gap-4 border-b border-[rgba(35,31,28,0.1)] pb-3">
                      <div>
                        <span className="text-xs text-[#5C5349] block mb-0.5">
                          یادداشت برشته‌کاری
                        </span>
                        <h3 className="font-editorial text-xl lg:text-2xl font-bold text-[#1E4936]">
                          دانه‌های تازه برشته‌شده
                        </h3>
                      </div>
                      <span className="font-editorial text-3xl lg:text-4xl font-bold text-[#1E4936]/90 tabular-nums-fa leading-none">
                        ۰۱
                      </span>
                    </div>

                    <div className="relative my-3 flex-1 min-h-0 rounded-[6px] overflow-hidden bg-[#231F1C]">
                      <ResilientImage
                        src={IMAGES.roastedBeans}
                        alt="دانه‌های قهوه برشته‌شده در حال ریختن از پاکت کاغذی کرافت"
                        fallbackTitle="دانه‌های برشته‌شده"
                        onClick={() =>
                          onOpenLightbox(
                            IMAGES.roastedBeans,
                            'برشته‌کاری مدیوم در کارگاه کافه · بسته‌بندی کاغذی کرافت'
                          )
                        }
                        className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>

                    <div className="text-right space-y-1.5 pt-1">
                      <p className="text-xs lg:text-[13px] leading-relaxed text-[#3B342E]">
                        برشته‌کاری در بچ‌های کوچک هفتگی برای حفظ عطر شکلات تلخ، بادام بو‌داده و میوه‌های هسته‌دار.
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-[#5C5349] tabular-nums-fa">
                        <span>درجه برشت: مدیوم</span>
                        <span aria-hidden="true">·</span>
                        <span>زمان استراحت: ۷ روز</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BACK OF LEAF 2 (Stage 3 Left Page: Story + Hand-Drawn Oval + 3-Row Info + 2 Buttons) */}
                <div
                  dir="rtl"
                  style={{ transform: 'rotateY(180deg)' }}
                  className={`absolute inset-0 backface-hidden rounded-l-[8px] paper-surface page-stack-left overflow-hidden border-l border-[#D6CEBA] ${
                    activeStage === 3 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  {/* Right spine crease shading */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#201912]/14 via-[#201912]/5 to-transparent z-20"
                  />

                  <div className="h-full flex flex-col justify-between p-6 lg:p-8 text-right">
                    <div>
                      <p className="text-xs text-[#5C5349] mb-2">درباره {CAFE_BRAND}</p>
                      <h2 className="font-editorial text-2xl lg:text-[30px] font-bold leading-[1.45] text-[#231F1C]">
                        قهوه برشته‌شدهٔ{' '}
                        <span className="relative inline-block px-2 py-0.5 text-[#1E4936]">
                          آرام
                          {/* Subtle hand-drawn oval highlight ring around key word */}
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 120 56"
                            fill="none"
                            className="pointer-events-none absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)]"
                          >
                            <path
                              d="M14 31 C11 14, 42 5, 76 7 C104 9, 114 23, 108 37 C102 49, 64 52, 34 48 C14 45, 9 34, 17 22"
                              stroke="#1E4936"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              opacity="0.78"
                            />
                          </svg>
                        </span>
                        ،
                        <br />
                        برای لحظه‌های مکث
                      </h2>

                      <p className="mt-3 text-xs lg:text-[13.5px] leading-[1.8] text-[#4A423A]">
                        در «{CAFE_BRAND}» هر فنجان با صبوری برشته می‌شود و با دقت دست دم می‌کشد؛ فضایی دنج و نورگیر برای گفت‌وگو، مطالعه و چشیدن طعم واقعی دانه.
                      </p>
                    </div>

                    {/* Clean structured 3-row info block */}
                    <div className="my-3 border-y border-[rgba(35,31,28,0.12)] divide-y divide-[rgba(35,31,28,0.09)] text-xs">
                      <div className="py-2.5 flex items-baseline justify-between gap-4">
                        <span className="font-semibold text-[#1E4936] shrink-0">باز است</span>
                        <span className="text-[#3B342E] tabular-nums-fa text-left">{CAFE_HOURS}</span>
                      </div>
                      <div className="py-2.5 flex items-baseline justify-between gap-4">
                        <span className="font-semibold text-[#1E4936] shrink-0">نشانی</span>
                        <span className="text-[#3B342E] leading-relaxed text-left">
                          {CAFE_ADDRESS}
                        </span>
                      </div>
                      <div className="py-2.5 flex items-baseline justify-between gap-4">
                        <span className="font-semibold text-[#1E4936] shrink-0">
                          روزهای برشته‌کاری
                        </span>
                        <span className="text-[#3B342E] text-left">{CAFE_ROAST_DAYS}</span>
                      </div>
                    </div>

                    {/* Two action buttons: Solid dark green with arrow + Secondary outlined */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={onOpenMenuDrawer}
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-[#1E4936] hover:bg-[#153527] text-[#FAF7F0] text-xs lg:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
                      >
                        <span>مشاهده منوی کامل</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={onOpenVisitModal}
                        className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] rounded-full border border-[#1E4936]/35 hover:border-[#1E4936] hover:bg-[#1E4936]/6 text-[#1E4936] text-xs lg:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
                      >
                        رزرو میز و بازدید
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* ================= LEAF 1: FRONT = STAGE 1 RIGHT (MENU "منو"), BACK = STAGE 2 LEFT (LATTE TABLE) ================= */}
              <motion.div
                style={{
                  rotateY: leaf1Angle,
                  transformOrigin: 'left center',
                  zIndex: leaf1Flipped ? 20 : 30,
                }}
                className="absolute inset-y-0 left-1/2 w-1/2 preserve-3d will-change-transform"
              >
                {/* FRONT OF LEAF 1 (Stage 1 Right Page: Persian Menu "منو") */}
                <div
                  dir="rtl"
                  className={`absolute inset-0 backface-hidden rounded-r-[8px] paper-surface page-stack-right overflow-hidden border-r border-[#D6CEBA] ${
                    activeStage === 1 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#201912]/16 via-[#201912]/5 to-transparent z-20"
                  />
                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: leaf1TurnShadow }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/45 via-black/15 to-transparent z-30"
                  />

                  <div className="h-full flex flex-col justify-between p-6 lg:p-7 text-right">
                    <div className="flex items-baseline justify-between border-b border-[rgba(35,31,28,0.14)] pb-3">
                      <div>
                        <span className="text-[11px] text-[#5C5349] block">فهرست برگزیده روز</span>
                        <h2 className="font-editorial text-2xl lg:text-3xl font-bold text-[#1E4936]">
                          منو
                        </h2>
                      </div>
                      <span className="text-xs text-[#5C5349] tabular-nums-fa">
                        اسپرسو بار · دمی
                      </span>
                    </div>

                    <ul className="flex-1 divide-y divide-[rgba(35,31,28,0.08)] flex flex-col justify-center my-2">
                      {BOOK_MENU_ITEMS.map((item) => (
                        <li
                          key={item.id}
                          className="py-2.5 flex items-start justify-between gap-3 group"
                        >
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-2">
                              <h3 className="text-xs lg:text-sm font-semibold text-[#231F1C]">
                                {item.name}
                              </h3>
                              {item.origin && (
                                <span className="text-[11px] text-[#5C5349]">
                                  · {item.origin}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] lg:text-xs text-[#5C5349] mt-0.5 line-clamp-1">
                              {item.description}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-semibold text-[#1E4936] tabular-nums-fa whitespace-nowrap">
                              {item.priceText}
                            </span>
                            <button
                              type="button"
                              onClick={() => onAddToCart(item)}
                              aria-label={`افزودن ${item.name} به سبد سفارش`}
                              className="w-7 h-7 rounded-full border border-[#1E4936]/25 text-[#1E4936] hover:bg-[#1E4936] hover:text-[#FAF7F0] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 border-t border-[rgba(35,31,28,0.1)] flex items-center justify-between text-[11px] text-[#5C5349]">
                      <span>امکان سرو با شیر جو دوسر و بادام</span>
                      <button
                        type="button"
                        onClick={onOpenMenuDrawer}
                        className="font-semibold text-[#1E4936] hover:underline cursor-pointer"
                      >
                        مشاهده منوی کامل ←
                      </button>
                    </div>
                  </div>
                </div>

                {/* BACK OF LEAF 1 (Stage 2 Left Page: Sunlit Wooden Table + Latte Art + Bottom Caption) */}
                <div
                  dir="rtl"
                  style={{ transform: 'rotateY(180deg)' }}
                  className={`absolute inset-0 backface-hidden rounded-l-[8px] paper-surface page-stack-left overflow-hidden border-l border-[#D6CEBA] ${
                    activeStage === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#201912]/16 via-[#201912]/5 to-transparent z-20"
                  />

                  <div className="h-full w-full p-4 lg:p-5 flex flex-col">
                    <div className="relative flex-1 rounded-[6px] overflow-hidden bg-[#231F1C]">
                      <ResilientImage
                        src={IMAGES.latteTable}
                        alt="فنجان لاته آرت روی میز چوبی آفتاب‌گیر در فضای آرام کافه"
                        fallbackTitle="لاته آرت صبحگاهی"
                        onClick={() =>
                          onOpenLightbox(
                            IMAGES.latteTable,
                            'نور صبحگاهی بر میز چوبی · لاته با فوم مخملی و عصاره تک‌خاستگاه'
                          )
                        }
                        className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 hover:scale-[1.02]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/82 via-black/42 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5 text-right text-[#FAF7F0]">
                        <p className="text-[11px] text-[#D4B982] font-medium mb-1">
                          ساعت‌های روشن صبح
                        </p>
                        <p className="text-xs lg:text-sm leading-relaxed">
                          نور ملایم پنجره بر میز بلوط؛ لاته با بافت شیر ابریشمی و عصاره دابل اسپرسو
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* ================= LEAF 0: FRONT COVER ("کافه") + INSIDE COVER (CREAM LABEL PLATE) ================= */}
              <motion.div
                style={{
                  rotateY: coverAngle,
                  transformOrigin: 'left center',
                  zIndex: leaf0Flipped ? 10 : 40,
                }}
                className="absolute inset-y-[-6px] left-1/2 w-[calc(50%+6px)] preserve-3d will-change-transform"
              >
                {/* OUTSIDE HARDCOVER FRONT */}
                <div
                  dir="rtl"
                  className={`absolute inset-0 backface-hidden rounded-r-[14px] rounded-l-[4px] cover-linen-texture shadow-[0_24px_50px_rgba(18,28,21,0.34)] overflow-hidden p-5 lg:p-7 flex flex-col ${
                    activeStage === 0 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  {/* Hardcover spine crease grooves on left edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/30 via-black/8 to-transparent border-r border-white/10"
                  />
                  {/* Turn shadow overlay */}
                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: coverTurnShadow }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/40 to-transparent z-20"
                  />

                  {/* Fine Warm Cream / Gold Inner Frame Border */}
                  <div className="relative flex-1 rounded-[8px] border border-[#D4B982]/65 p-6 lg:p-8 flex flex-col items-center justify-between text-center">
                    {/* Corner decorative hairline brackets */}
                    <div className="w-full flex flex-col items-center gap-2 pt-2">
                      <span className="text-[11px] lg:text-xs text-[#D4B982] tracking-wide font-medium">
                        برشته‌کاری تخصصی و دم‌آوری دستی
                      </span>
                      <div className="w-12 h-px bg-[#D4B982]/45" />
                    </div>

                    {/* Prominent Centered Brand Name "کافه" */}
                    <div className="my-auto py-4">
                      <h1 className="font-editorial text-6xl lg:text-7xl font-bold text-[#FAF7F0] tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
                        {CAFE_BRAND}
                      </h1>
                      <p className="mt-4 text-xs lg:text-sm text-[#FAF7F0]/80">
                        دفترچه فصلی نوشیدنی، دانه و آیین دم
                      </p>
                    </div>

                    {/* Lower-center circular emblem + subtle bottom subtitle */}
                    <div className="w-full flex flex-col items-center gap-3 pb-1">
                      <div className="w-11 h-11 rounded-full border border-[#D4B982]/65 flex items-center justify-center bg-[#153527]/70">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 36 36"
                          className="w-6 h-6 text-[#D4B982]"
                          fill="none"
                        >
                          <circle
                            cx="18"
                            cy="18"
                            r="14"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                          />
                          <ellipse
                            cx="18"
                            cy="18"
                            rx="5.5"
                            ry="8"
                            transform="rotate(-22 18 18)"
                            stroke="currentColor"
                            strokeWidth="1.4"
                          />
                          <path
                            d="M15.5 11.5 C17.5 15, 18.5 21, 20.5 24.5"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <span className="text-[11px] text-[#D4B982]/90">
                        تهران · خیابان ولیعصر
                      </span>
                    </div>
                  </div>
                </div>

                {/* INSIDE FRONT COVER (Deep Green + Cream Rectangular Label Plate) */}
                <div
                  dir="rtl"
                  style={{ transform: 'rotateY(180deg)' }}
                  className="absolute inset-0 backface-hidden rounded-l-[14px] rounded-r-[4px] cover-linen-texture p-6 lg:p-8 flex items-center justify-center overflow-hidden pointer-events-none"
                >
                  {/* Right hinge shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/35 to-transparent"
                  />

                  {/* Cream rectangular label plate */}
                  <div className="w-full max-w-[280px] bg-[#FAF7F0] text-[#231F1C] rounded-[4px] p-6 lg:p-7 shadow-[0_10px_24px_rgba(0,0,0,0.22)] border border-[#D4B982]/70 text-center">
                    <div className="border border-[#1E4936]/20 p-4 lg:p-5 rounded-[2px]">
                      <span className="text-[11px] text-[#5C5349] block mb-2">
                        دفترچه اختصاصی
                      </span>
                      <p className="font-editorial text-3xl font-bold text-[#1E4936] mb-3">
                        {CAFE_BRAND}
                      </p>
                      <div className="w-10 h-px bg-[#1E4936]/30 mx-auto mb-3" />
                      <p className="text-xs leading-relaxed text-[#4A423A]">
                        هر دانه با احترام به خاستگاه خود برشته می‌شود تا فنجانی آرام و ماندگار بسازد.
                      </p>
                      <p className="mt-4 text-[11px] text-[#5C5349] tabular-nums-fa">
                        نسخه فصلی · ۱۴۰۵
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll invitation at initial closed cover */}
          <motion.div
            style={{ opacity: scrollHintOpacity }}
            className="pointer-events-none absolute bottom-16 inset-x-0 flex flex-col items-center gap-1.5 text-[#3B342E]"
          >
            <span className="text-xs font-medium">برای گشودن کتاب، اسکرول کنید</span>
            <ChevronDown className="w-4 h-4 text-[#1E4936] animate-bounce" />
          </motion.div>

          {/* Interactive Stage Navigator Bar */}
          <div className="mt-8 flex items-center gap-2 sm:gap-5 text-xs">
            {STAGE_STOPS.map((stop, idx) => {
              const isActive = activeStage === stop.id;
              return (
                <div key={stop.id} className="flex items-center gap-2 sm:gap-5">
                  <button
                    type="button"
                    onClick={() => jumpToStage(stop.progress)}
                    className={`py-1.5 px-2 transition-colors duration-150 cursor-pointer whitespace-nowrap border-b-2 ${
                      isActive
                        ? 'border-[#1E4936] text-[#1E4936] font-semibold'
                        : 'border-transparent text-[#5C5349] hover:text-[#231F1C]'
                    }`}
                  >
                    {stop.label}
                  </button>
                  {idx < STAGE_STOPS.length - 1 && (
                    <span aria-hidden="true" className="text-[#5C5349]/40">
                      ·
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= MOBILE TACTILE BOOK DECK (< md) ================= */}
      <div className="md:hidden px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Mobile Stage Tabs */}
          <div
            role="tablist"
            aria-label="بخش‌های کتابچه"
            className="flex items-center justify-between gap-1 p-1 bg-[#E4DDD0] rounded-xl mb-5"
          >
            {STAGE_STOPS.map((stop) => {
              const selected = mobileStage === stop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMobileStage(stop.id)}
                  className={`flex-1 py-2.5 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap min-h-[44px] ${
                    selected
                      ? 'bg-[#1E4936] text-[#FAF7F0] shadow-sm'
                      : 'text-[#3B342E] hover:text-[#1E4936]'
                  }`}
                >
                  {stop.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Tactile Book Card */}
          <motion.div
            key={mobileStage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl overflow-hidden shadow-[0_18px_38px_rgba(24,20,14,0.18)]"
          >
            {mobileStage === 0 && (
              <div className="cover-linen-texture p-5 min-h-[470px] flex flex-col">
                <div className="flex-1 rounded-lg border border-[#D4B982]/65 p-6 flex flex-col items-center justify-between text-center">
                  <div className="space-y-2">
                    <span className="text-xs text-[#D4B982]">
                      برشته‌کاری تخصصی و دم‌آوری دستی
                    </span>
                    <div className="w-10 h-px bg-[#D4B982]/45 mx-auto" />
                  </div>

                  <div className="py-6">
                    <h1 className="font-editorial text-6xl font-bold text-[#FAF7F0]">
                      {CAFE_BRAND}
                    </h1>
                    <p className="mt-3 text-xs text-[#FAF7F0]/80">
                      دفترچه فصلی نوشیدنی، دانه و آیین دم
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMobileStage(1)}
                      className="px-5 py-2.5 min-h-[44px] rounded-full border border-[#D4B982]/70 text-[#FAF7F0] text-xs font-medium hover:bg-[#D4B982]/15 transition-colors"
                    >
                      گشودن کتاب ←
                    </button>
                    <span className="text-[11px] text-[#D4B982]/90">تهران · خیابان ولیعصر</span>
                  </div>
                </div>
              </div>
            )}

            {mobileStage === 1 && (
              <div className="paper-surface p-5 border border-[#D6CEBA] space-y-5">
                {/* Inner Cover Cream Plate */}
                <div className="cover-linen-texture rounded-lg p-4 flex justify-center">
                  <div className="w-full bg-[#FAF7F0] p-4 rounded text-center border border-[#D4B982]/60">
                    <span className="text-[11px] text-[#5C5349] block">دفترچه اختصاصی</span>
                    <p className="font-editorial text-2xl font-bold text-[#1E4936] my-1">
                      {CAFE_BRAND}
                    </p>
                    <p className="text-xs text-[#4A423A]">نسخه فصلی · ۱۴۰۵</p>
                  </div>
                </div>

                {/* Menu List */}
                <div>
                  <div className="flex items-baseline justify-between border-b border-[rgba(35,31,28,0.12)] pb-2.5 mb-2">
                    <h2 className="font-editorial text-2xl font-bold text-[#1E4936]">منو</h2>
                    <span className="text-xs text-[#5C5349]">فهرست برگزیده روز</span>
                  </div>
                  <ul className="divide-y divide-[rgba(35,31,28,0.08)]">
                    {BOOK_MENU_ITEMS.map((item) => (
                      <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-semibold text-[#231F1C]">{item.name}</h3>
                          <p className="text-xs text-[#5C5349] mt-0.5">{item.description}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-semibold text-[#1E4936] tabular-nums-fa">
                            {item.priceText}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddToCart(item)}
                            aria-label={`افزودن ${item.name}`}
                            className="w-9 h-9 rounded-full border border-[#1E4936]/30 text-[#1E4936] flex items-center justify-center"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {mobileStage === 2 && (
              <div className="paper-surface p-4 border border-[#D6CEBA] space-y-5">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                  <ResilientImage
                    src={IMAGES.latteTable}
                    alt="فنجان لاته آرت روی میز چوبی آفتاب‌گیر"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <p className="absolute bottom-3 right-3 left-3 text-xs text-[#FAF7F0] leading-relaxed">
                    نور ملایم پنجره بر میز بلوط؛ لاته با بافت شیر ابریشمی و عصاره دابل اسپرسو
                  </p>
                </div>

                <div className="pt-2 border-t border-[rgba(35,31,28,0.12)] space-y-3">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-editorial text-xl font-bold text-[#1E4936]">
                      دانه‌های تازه برشته‌شده
                    </h3>
                    <span className="font-editorial text-3xl font-bold text-[#1E4936] tabular-nums-fa">
                      ۰۱
                    </span>
                  </div>
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                    <ResilientImage
                      src={IMAGES.roastedBeans}
                      alt="دانه‌های قهوه برشته‌شده در حال ریختن از پاکت کاغذی کرافت"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-[#3B342E]">
                    برشته‌کاری در بچ‌های کوچک هفتگی برای حفظ عطر شکلات تلخ، بادام بو‌داده و میوه‌های هسته‌دار.
                  </p>
                </div>
              </div>
            )}

            {mobileStage === 3 && (
              <div className="paper-surface p-5 border border-[#D6CEBA] space-y-5">
                <div>
                  <h2 className="font-editorial text-2xl font-bold leading-relaxed text-[#231F1C]">
                    قهوه برشته‌شدهٔ{' '}
                    <span className="relative inline-block px-2 text-[#1E4936]">
                      آرام
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 120 56"
                        fill="none"
                        className="pointer-events-none absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)]"
                      >
                        <path
                          d="M14 31 C11 14, 42 5, 76 7 C104 9, 114 23, 108 37 C102 49, 64 52, 34 48 C14 45, 9 34, 17 22"
                          stroke="#1E4936"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    ، برای لحظه‌های مکث
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4A423A]">
                    در «{CAFE_BRAND}» هر فنجان با صبوری برشته می‌شود و با دقت دست دم می‌کشد؛ فضایی دنج برای گفت‌وگو و چشیدن طعم واقعی دانه.
                  </p>
                </div>

                <div className="border-y border-[rgba(35,31,28,0.12)] divide-y divide-[rgba(35,31,28,0.08)] text-xs">
                  <div className="py-2.5 flex justify-between gap-3">
                    <span className="font-semibold text-[#1E4936] shrink-0">باز است</span>
                    <span className="text-[#3B342E] tabular-nums-fa">{CAFE_HOURS}</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <span className="font-semibold text-[#1E4936] shrink-0">نشانی</span>
                    <span className="text-[#3B342E] text-left">{CAFE_ADDRESS}</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <span className="font-semibold text-[#1E4936] shrink-0">
                      روزهای برشته‌کاری
                    </span>
                    <span className="text-[#3B342E] text-left">{CAFE_ROAST_DAYS}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenMenuDrawer}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-full bg-[#1E4936] text-[#FAF7F0] text-xs font-medium"
                  >
                    <span>مشاهده منوی کامل</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenVisitModal}
                    className="flex-1 inline-flex items-center justify-center px-4 py-3 min-h-[44px] rounded-full border border-[#1E4936]/35 text-[#1E4936] text-xs font-medium"
                  >
                    رزرو میز
                  </button>
                </div>

                <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                  <ResilientImage
                    src={IMAGES.copperPourover}
                    alt="دم‌آوری دستی قهوه با کتری گردن‌غاز مسی"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between text-[#FAF7F0]">
                    <p className="text-xs leading-relaxed">
                      ریزش آرام آب با دمای ۹۳ درجه از کتری مسی
                    </p>
                    <span className="px-2 py-0.5 rounded bg-black/50 text-xs tabular-nums-fa">
                      ۱/۳
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
