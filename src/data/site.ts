export type Language = 'en' | 'ar';

export interface SiteConfig {
  nameEn: string;
  nameAr: string;
  taglineEn: string;
  taglineAr: string;
  crNumber: string;
  phonePrimary: string;
  phoneDisplay: string;
  phoneSecondary: string;
  landline: string;
  whatsappNumber: string;
  addressEn: string;
  addressAr: string;
  plusCode: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  googleReviewsUrl: string;
  instagramUrl: string;
  hoursEn: string;
  hoursAr: string;
  servicesEn: string[];
  servicesAr: string[];
  goodToKnowEn: string[];
  goodToKnowAr: string[];
  offers: {
    id: string;
    eyebrowEn: string;
    eyebrowAr: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
    categoryFilter?: string;
  }[];
  reviews: {
    id: string;
    quote: string;
    author: string;
    source: string;
  }[];
  photos: {
    interior: string;
    breakfastGuests: string;
    teamFront: string;
  };
}

export const SITE_DATA: SiteConfig = {
  nameEn: 'Irfan Pakistani Restaurant',
  nameAr: 'مطعم عرفان باكستاني',
  taglineEn: 'Authentic Pakistani Kitchen · Riffa East',
  taglineAr: 'مطبخ باكستاني أصيل · الرفاع الشرقي',
  crNumber: '144658-1',
  phonePrimary: '+97333891776',
  phoneDisplay: '3389 1776',
  phoneSecondary: '3621 6561',
  landline: '7708 4566',
  whatsappNumber: '97333891776',
  addressEn: 'Bldg 423, Road 83, Block 907, Riffa East, Bahrain',
  addressAr: 'مبنى 423، طريق 83، مجمع 907، الرفاع الشرقي، البحرين',
  plusCode: '4H8F+CJ Riffa',
  googleMapsUrl: 'https://maps.app.goo.gl/28Ltw7LvfMnN5VJo6?g_st=iw',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Irfan+Pakistani+Restaurant,+Bldg+423,+Road+83,+Block907+Riffa+East+riffa,+907&ftid=0x3e49adba68f204f9:0x4ee376aabe801059&output=embed',
  googleReviewsUrl: 'https://maps.app.goo.gl/28Ltw7LvfMnN5VJo6?g_st=iw',
  instagramUrl: 'https://www.instagram.com/',
  hoursEn: 'Open daily · 6:00 AM – 11:50 PM',
  hoursAr: 'مفتوح يومياً · 6:00 صباحاً – 11:50 مساءً',
  servicesEn: [
    'Dine-in',
    'Drive-through',
    'Takeaway',
    'Delivery',
    'No-contact delivery',
    'Catering',
    'Outdoor seating',
  ],
  servicesAr: [
    'تناول الطعام في المطعم',
    'خدمة السيارات',
    'سفري',
    'توصيل',
    'توصيل بدون تلامس',
    'تموين الحفلات',
    'جلسات خارجية',
  ],
  goodToKnowEn: [
    '100% Halal',
    'Family friendly',
    "Kids' menu",
    'Free parking',
    'Wi-Fi',
    'Wheelchair accessible',
    'Cards & NFC payments accepted',
  ],
  goodToKnowAr: [
    'حلال 100%',
    'مناسب للعائلات',
    'قائمة للأطفال',
    'موقف سيارات مجاني',
    'واي فاي مجاني',
    'مجهز للكراسي المتحركة',
    'قبول البطاقات والدفع اللاتلامسي',
  ],
  offers: [
    {
      id: 'weekly-special',
      eyebrowEn: 'SPECIAL OFFER THIS WEEK',
      eyebrowAr: 'عرض خاص هذا الأسبوع',
      titleEn: 'CHICKEN KARAHI 1 KG — BHD 5.000',
      titleAr: 'دجاج كراهي 1 كجم — 5.000 د.ب',
      descEn: 'Cooked fresh in our iron karahi with ginger, green chilli and crushed coriander. Ideal for sharing.',
      descAr: 'يُطهى طازجاً في الكراهي الحديدي مع الزنجبيل والفلفل الأخضر والكزبرة المطحونة.',
      categoryFilter: 'chicken',
    },
    {
      id: 'daily-breakfast',
      eyebrowEn: 'MORNING FAVORITES',
      eyebrowAr: 'فطور الصباح اليومي',
      titleEn: 'BREAKFAST EVERY DAY: HALWA PURI, PARATHA, PAYA & CHANA',
      titleAr: 'فطور كل يوم: حلوى بوري، باراثا، بايا وشانا',
      descEn: 'Served hot from 6:00 AM with flaky ghee parathas, slow-cooked paya and sweet semolina halwa.',
      descAr: 'يُقدم ساخناً من الساعة 6:00 صباحاً مع الباراثا المقرمشة والبايا المطبوخة ببطء.',
      categoryFilter: 'breakfast',
    },
    {
      id: 'family-biryani',
      eyebrowEn: 'FAMILY DEAL',
      eyebrowAr: 'عرض العائلة',
      titleEn: 'LARGE CHICKEN BIRYANI SERVES 4 — BHD 6.500',
      titleAr: 'برياني دجاج كبير يكفي 4 أشخاص — 6.500 د.ب',
      descEn: 'Fragrant saffron basmati rice layered with tender spiced chicken and caramelised onions.',
      descAr: 'أرز بسمتي بالزعفران مع الدجاج المتبل والبصل المكرمل يكفي 4 أشخاص.',
      categoryFilter: 'rice',
    },
    {
      id: 'monthly-mess',
      eyebrowEn: 'MONTHLY MEAL PLAN',
      eyebrowAr: 'الاشتراكات الشهرية',
      titleEn: 'MONTHLY MESS / MEAL PLAN — ASK US ON WHATSAPP',
      titleAr: 'اشتراك الوجبات الشهرية — تواصل معنا عبر واتساب',
      descEn: 'Fresh home-style Pakistani lunch and dinner tiffin plans tailored for individuals and teams in Riffa.',
      descAr: 'باقات غداء وعشاء باكستانية طازجة يومياً للأفراد والمجموعات في الرفاع.',
    },
    {
      id: 'catering',
      eyebrowEn: 'EVENTS & GATHERINGS',
      eyebrowAr: 'تموين المناسبات',
      titleEn: 'CATERING FOR EVENTS AND GATHERINGS',
      titleAr: 'تجهيز البوفيهات للمناسبات والتجمعات',
      descEn: 'From family majlis dinners to corporate lunches — full karahi pots, biryani trays and live BBQ.',
      descAr: 'من العزائم العائلية إلى ولائم الشركات — قدور كراهي، صواني برياني وشواء طازج.',
    },
  ],
  reviews: [
    {
      id: 'r1',
      quote: 'Excellent service, delicious food. Their paratha is a must try.',
      author: 'Omer F.',
      source: 'Google review',
    },
    {
      id: 'r2',
      quote: 'Tandoori tikka leg spicy and falooda were excellent.',
      author: 'Manish B.',
      source: 'Google review',
    },
    {
      id: 'r3',
      quote: 'The food is like my home, very tasty. Staff is friendly.',
      author: 'Haroon Z.',
      source: 'Google review',
    },
    {
      id: 'r4',
      quote: "Very good food quality and service. I ordered chicken qorma, it's really delicious.",
      author: 'Naseem B.',
      source: 'Google review',
    },
    {
      id: 'r5',
      quote: 'Really very good food, biryani was delicious.',
      author: 'Qadar M.',
      source: 'Google review',
    },
    {
      id: 'r6',
      quote: 'A very budget-friendly restaurant, ideal for breakfast.',
      author: 'Banaras B.',
      source: 'Google review',
    },
    {
      id: 'r7',
      quote: 'Always best taste, good conversation and on-time delivery.',
      author: 'Abdul Z.',
      source: 'Google review',
    },
  ],
  photos: {
    interior: '/images/interior-dining-hall.jpg',
    breakfastGuests: '/images/breakfast-guests-dining.jpg',
    teamFront: '/images/restaurant-front-team.jpg',
  },
};
