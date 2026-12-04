export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceText: string;
  priceNum: number;
  category: 'espresso' | 'filter' | 'pastry' | 'beans';
  origin?: string;
}

export interface BrewMethod {
  id: string;
  name: string;
  ratio: string;
  temp: string;
  duration: string;
  grind: string;
  notes: string;
}

export const CAFE_BRAND = 'کافه';
export const CAFE_ADDRESS = 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، کوچه یاس، پلاک ۱۴';
export const CAFE_HOURS = 'هر روز از ۸:۰۰ صبح تا ۲۲:۰۰ شب';
export const CAFE_ROAST_DAYS = 'شنبه‌ها و سه‌شنبه‌ها · برشته‌کاری کارگاهی';
export const CAFE_PHONE = '۰۲۱-۸۸۷۷۴۳۱۲';

export const IMAGES = {
  latteTable: `${import.meta.env.BASE_URL}src/assets/images/latte_art_table_1796364499756.jpg`,
  roastedBeans: `${import.meta.env.BASE_URL}src/assets/images/roasted_beans_bag_1796364499007.jpg`,
  copperPourover: `${import.meta.env.BASE_URL}src/assets/images/copper_kettle_pourover_1796364500104.jpg`,
  latteOverhead: `${import.meta.env.BASE_URL}src/assets/images/latte_overhead_details_1796364500079.jpg`,
} as const;

export const BOOK_MENU_ITEMS: MenuItem[] = [
  {
    id: 'espresso-single',
    name: 'اسپرسو تک‌خاستگاه',
    description: 'عصاره‌گیری متعادل با نت‌های شکلات تلخ و فندق برشته',
    priceText: '۹۵,۰۰۰ تومان',
    priceNum: 95000,
    category: 'espresso',
    origin: 'کلمبیا · اویلا',
  },
  {
    id: 'cortado',
    name: 'کورتادو',
    description: 'دبل اسپرسو همراه با شیر بخاردهی‌شده با بافت ابریشمی',
    priceText: '۱۳۰,۰۰۰ تومان',
    priceNum: 130000,
    category: 'espresso',
  },
  {
    id: 'latte-signature',
    name: 'لاته ویژه کافه',
    description: 'عطر کارامل ملایم، فوم مخملی و تعادل دلپذیر شیر تازه',
    priceText: '۱۴۵,۰۰۰ تومان',
    priceNum: 145000,
    category: 'espresso',
  },
  {
    id: 'v60-ethiopia',
    name: 'دم‌آوری دستی وی‌۶۰',
    description: 'طعم‌یاد گل یاس، هلو رسیده و اسیدیته شفاف و درخشان',
    priceText: '۱۶۵,۰۰۰ تومان',
    priceNum: 165000,
    category: 'filter',
    origin: 'اتیوپی · یرگاچف',
  },
  {
    id: 'chemex-share',
    name: 'کمکس دونفره',
    description: 'دم‌آوری شفاف و تمیز با شیرینی طبیعی و پایان طولانی',
    priceText: '۲۶۰,۰۰۰ تومان',
    priceNum: 260000,
    category: 'filter',
    origin: 'کنیا · نیری',
  },
  {
    id: 'cardamom-croissant',
    name: 'کروسان هل و بادام',
    description: 'پخت تازه صبحگاهی با کره محلی و عطر ملایم هل سبز',
    priceText: '۱۲۵,۰۰۰ تومان',
    priceNum: 125000,
    category: 'pastry',
  },
];

export const FULL_MENU_ITEMS: MenuItem[] = [
  ...BOOK_MENU_ITEMS,
  {
    id: 'flat-white',
    name: 'فلت وایت',
    description: 'ریسترتو دبل با لایه نازک و متراکم فوم گرم شیر',
    priceText: '۱۳۸,۰۰۰ تومان',
    priceNum: 138000,
    category: 'espresso',
  },
  {
    id: 'cold-brew',
    name: 'دم سرد ۱۸ ساعته',
    description: 'عصاره‌گیری آهسته در دمای پایین با بدنه مخملی و شیرین',
    priceText: '۱۵۰,۰۰۰ تومان',
    priceNum: 150000,
    category: 'filter',
    origin: 'گواتمالا · آنتیگوا',
  },
  {
    id: 'saffron-brioche',
    name: 'نان بریوش زعفرانی',
    description: 'بافت نرم و لایه‌لایه مناسب همراهی با قهوه‌های دمی',
    priceText: '۱۱۰,۰۰۰ تومان',
    priceNum: 110000,
    category: 'pastry',
  },
  {
    id: 'beans-house-250',
    name: 'دانه برشته‌شده ویژه کافه (۲۵۰ گرم)',
    description: 'برشت مدیوم آرام مناسب اسپرسو و موکاپات با عطر بادام و کاکائو',
    priceText: '۴۸۰,۰۰۰ تومان',
    priceNum: 480000,
    category: 'beans',
    origin: 'برزیل و کلمبیا',
  },
  {
    id: 'beans-filter-250',
    name: 'دانه تک‌خاستگاه اتیوپی (۲۵۰ گرم)',
    description: 'برشت روشن ویژه دم‌آوری دستی با طعم‌یاد مرکبات و شکوفه بهارنارنج',
    priceText: '۵۶۰,۰۰۰ تومان',
    priceNum: 560000,
    category: 'beans',
    origin: 'اتیوپی · گوجی',
  },
];

export const BREW_METHODS: BrewMethod[] = [
  {
    id: 'v60',
    name: 'وی‌۶۰ شیشه‌ای',
    ratio: '۱ به ۱۶',
    temp: '۹۳ درجه',
    duration: '۲ دقیقه و ۴۵ ثانیه',
    grind: 'متوسط رو به ریز',
    notes: 'ریزش دوار و آرام با کتری گردن‌غاز مسی برای شفاف‌ترین عطر میوه‌ای و گلی دانه.',
  },
  {
    id: 'chemex',
    name: 'کمکس کلاسیک',
    ratio: '۱ به ۱۵',
    temp: '۹۴ درجه',
    duration: '۴ دقیقه',
    grind: 'متوسط رو به درشت',
    notes: 'فیلتر کاغذی ضخیم روغن‌های اضافه را می‌گیرد و فنجانی سبک، شیرین و بسیار زلال می‌سازد.',
  },
  {
    id: 'syphon',
    name: 'دم‌آوری سایفون',
    ratio: '۱ به ۱۴',
    temp: '۹۱ درجه',
    duration: '۳ دقیقه و ۱۵ ثانیه',
    grind: 'متوسط',
    notes: 'ترکیب فشار بخار و دم‌آوری غوطه‌وری که بافتی مخملی همراه با رایحه‌ای عمیق ایجاد می‌کند.',
  },
];

export const ROAST_BAG_OPTIONS = [
  { id: '250', label: 'بسته ۲۵۰ گرمی', priceNum: 480000, priceText: '۴۸۰,۰۰۰ تومان' },
  { id: '500', label: 'بسته ۵۰۰ گرمی', priceNum: 910000, priceText: '۹۱۰,۰۰۰ تومان' },
] as const;

export const GRIND_OPTIONS = [
  { id: 'whole', label: 'دانه کامل' },
  { id: 'filter', label: 'آسیاب دمی' },
  { id: 'espresso', label: 'آسیاب اسپرسو' },
] as const;

export const toPersianDigits = (input: string | number): string => {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
};

export const formatPriceFa = (amount: number): string => {
  const formatted = amount.toLocaleString('en-US');
  return `${toPersianDigits(formatted)} تومان`;
};
