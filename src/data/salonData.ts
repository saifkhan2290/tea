export type PageId = 'home' | 'about' | 'events' | 'contact' | 'location';

export const SALON_IMAGES = {
  logo: '/assets/aistudio/image_55f76372.png',
  heroSlide1: '/src/assets/images/hero_pour_slide_1_1797492654214.jpg',
  heroSlide2: '/src/assets/images/hero_afternoon_slide_2_1797492654806.jpg',
  heroSlide3: '/src/assets/images/private_conservatory_1797491339587.jpg',
  teaBlack: '/src/assets/images/tea_black_card_1797492655075.jpg',
  teaGreen: '/src/assets/images/tea_green_card_1797492655063.jpg',
  teaHerbal: '/src/assets/images/tea_herbal_card_1797492655683.jpg',
  teaWhite: '/src/assets/images/tea_white_card_1797492656061.jpg',
  teaSalonTable: '/src/assets/images/hero_tea_salon_1797491337462.jpg',
  salonInterior: '/src/assets/images/salon_interior_1797491339152.jpg',
  looseLeafRitual: '/src/assets/images/loose_leaf_ritual_1797491338262.jpg',
  patisserieScones: '/src/assets/images/patisserie_scones_1797491337466.jpg',
  southernPorch: '/src/assets/images/southern_porch_hospitality_1797491341150.jpg',
} as const;

export const SALON_SCHEDULE = [
  {
    title: 'Afternoon Tea',
    days: 'Tuesday–Friday',
    hours: '1:00 PM–4:00 PM',
    note: 'Traditional multi-course afternoon tea ritual served on fine china.',
  },
  {
    title: 'Lunch',
    days: 'Wednesday–Friday',
    hours: '11:00 AM–2:00 PM',
    note: 'Midday parlor plates accompanied by freshly brewed pots of tea.',
  },
  {
    title: 'Friday Happy Hours',
    days: 'Friday',
    hours: '5:00 PM–8:00 PM',
    note: 'Early evening parlor hospitality and seasonal refreshments.',
  },
  {
    title: 'Saturday–Sunday',
    days: 'Saturday–Sunday',
    hours: 'Special Arrangements Only',
    note: 'Reserved exclusively for private tea parties and bespoke gatherings.',
  },
] as const;

export const SALON_CONTACT = {
  businessName: "Ms. Ruby's Cafe & Tea Salon",
  shortName: "Ms. Ruby's",
  established: 'EST. 2026',
  location: 'Zachary, Louisiana, USA',
  phonePlaceholder: '(225) 000-0000 [Editable Placeholder]',
  emailPlaceholder: 'concierge@msrubys.example [Editable Placeholder]',
  addressPlaceholder: 'Zachary, Louisiana, USA [Street Address Placeholder]',
} as const;

export interface HeroSlide {
  id: string;
  label: string;
  titleTop: string;
  titleItalic: string;
  description: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    label: 'ZACHARY, LOUISIANA • EST. 2026',
    titleTop: 'The Timeless',
    titleItalic: 'Art of Tea',
    description:
      'Discover the elegance of traditional afternoon tea, exceptional flavors, and the warmth of genuine Southern hospitality.',
    image: SALON_IMAGES.heroSlide1,
    alt: 'Antique gold-filigree porcelain teapot pouring amber tea into a fine bone china teacup surrounded by blush garden roses',
  },
  {
    id: 'slide-2',
    label: 'ZACHARY, LOUISIANA • EST. 2026',
    titleTop: 'A Beautiful',
    titleItalic: 'Afternoon Awaits',
    description:
      'Unhurried Tuesday through Friday afternoon tea service framed by sunlight, heirloom china, and fresh botanical blooms.',
    image: SALON_IMAGES.heroSlide2,
    alt: 'Sunlit Victorian tea salon table dressed in champagne linen with a three-tier silver afternoon tea stand and blush roses',
  },
  {
    id: 'slide-3',
    label: 'ZACHARY, LOUISIANA • EST. 2026',
    titleTop: 'Gatherings',
    titleItalic: 'to Remember',
    description:
      'Intimate private tea parties, milestone celebrations, and bespoke weekend arrangements crafted with Southern grace.',
    image: SALON_IMAGES.heroSlide3,
    alt: 'Private afternoon tea gathering table adorned with garden roses, porcelain teacups, and tiered stands',
  },
];

export interface TeaCategory {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  image: string;
  alt: string;
  tastingProfile: string;
  aroma: string;
  liquorHue: string;
  steepNote: string;
  sampleSelections: string[];
}

export const TEA_CATEGORIES: TeaCategory[] = [
  {
    id: 'black-tea',
    number: '01',
    name: 'Black Tea',
    subtitle: 'Full-Bodied & Velvety Classics',
    shortDescription:
      'Rich malty estates, citrus-kissed bergamot, and rose-scented heritage blends steeped to luminous mahogany depth.',
    image: SALON_IMAGES.teaBlack,
    alt: 'Brass scoop of dark loose-leaf black tea beside a gold-rimmed porcelain teacup and dried rosebuds',
    tastingProfile:
      'Structured briskness softened by notes of warm cocoa, orchard stone fruit, and lingering floral honey.',
    aroma: 'Toasted malt, cold-pressed bergamot, and Damascus rose petals',
    liquorHue: 'Deep Mahogany Amber',
    steepNote: 'Steeped just off the boil to coax rich warmth without astringency.',
    sampleSelections: [
      'Traditional English Breakfast Reserve',
      'Bergamot & Botanical Petal Earl Grey',
      'Rosebud & Honeyed Leaf Congou',
      'High-Elevation First Flush Darjeeling',
    ],
  },
  {
    id: 'green-tea',
    number: '02',
    name: 'Green Tea',
    subtitle: 'Vibrant & Spring-Harvested',
    shortDescription:
      'Luminous emerald leaves pan-fired and gently steamed for crisp meadow sweetness and delicate jasmine perfume.',
    image: SALON_IMAGES.teaGreen,
    alt: 'Hand-rolled emerald green tea leaves beside a bone china cup of pale jade infusion and fresh camellia sprigs',
    tastingProfile:
      'Silky and refreshing with sweet young-leaf clarity, steamed chestnut nuance, and clean floral finish.',
    aroma: 'Spring garden dew, toasted sweet pea, and night-blooming jasmine',
    liquorHue: 'Luminous Pale Jade',
    steepNote: 'Gently infused at cooler spring water temperatures to protect tender leaf sweetness.',
    sampleSelections: [
      'Hand-Pan-Fired Dragonwell Reserve',
      'Orchard Peach & Garden Mint Green',
      'Night-Scented Jasmine Pearl',
      'Ceremonial Spring Leaf Infusion',
    ],
  },
  {
    id: 'herbal-infusions',
    number: '03',
    name: 'Herbal Infusions',
    subtitle: 'Caffeine-Free Botanical Tisanes',
    shortDescription:
      'Whole golden chamomile blossoms, crimson hibiscus, orchard berries, and lavender crafted for peaceful afternoon sipping.',
    image: SALON_IMAGES.teaHerbal,
    alt: 'Whole chamomile blossoms, crimson hibiscus petals, lavender sprigs, and pink rosebuds beside a porcelain teacup',
    tastingProfile:
      'Naturally comforting and caffeine-free, ranging from velvet meadow honey to jewel-toned tart hibiscus.',
    aroma: 'Sun-dried chamomile, French lavender, hibiscus blossom, and lemon verbena',
    liquorHue: 'Burnished Gold to Ruby Crimson',
    steepNote: 'Covered during steeping to capture delicate aromatic essential oils in every cup.',
    sampleSelections: [
      'Whole-Blossom Chamomile & Lavender',
      'Crimson Hibiscus & Orchard Berry',
      'Crisp Garden Peppermint & Verbena',
      'Spiced Rosehip & Citrus Peel',
    ],
  },
  {
    id: 'white-tea',
    number: '04',
    name: 'White Tea',
    subtitle: 'Gossamer & Sun-Dried Buds',
    shortDescription:
      'Minimally oxidized silver-downy spring buds yielding champagne clarity, white peony softness, and honeyed grace.',
    image: SALON_IMAGES.teaWhite,
    alt: 'Silver-needle white tea buds on an heirloom silver tray beside a luminous champagne-toned porcelain teacup',
    tastingProfile:
      'Feather-light on the palate with gossamer nectar sweetness, white peach nuance, and zero bitterness.',
    aroma: 'White peony blossom, fresh linen, and sun-warmed pear',
    liquorHue: 'Pale Champagne Gold',
    steepNote: 'Unrushed four-minute steep allowing delicate silvery buds to unfurl gently.',
    sampleSelections: [
      'Imperial Silver Needle Spring Buds',
      'White Peony & Blush Rose Petal',
      'Honeyed White Peach Blossom',
      'Moonlit Jasmine Silver Tip',
    ],
  },
];

export interface RitualStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const RITUAL_STEPS: RitualStep[] = [
  {
    number: '01',
    title: 'The Selection',
    subtitle: 'Whole Leaves & Botanical Treasures',
    description:
      'Every afternoon begins with an unhurried invitation to choose by fragrance and mood—from brisk heritage black teas to delicate white buds and caffeine-free botanical blossoms.',
    image: SALON_IMAGES.looseLeafRitual,
    alt: 'Heirloom silver tea caddy and brass scoop filled with whole-leaf tea and rosebuds',
  },
  {
    number: '02',
    title: 'The Preparation',
    subtitle: 'Temperature, Time & Warmed Porcelain',
    description:
      'Pre-warmed bone china teapots receive filtered water heated to the exact degree suited for each harvest, allowing whole leaves room to unfurl gracefully.',
    image: SALON_IMAGES.teaGreen,
    alt: 'Tender whole green tea leaves beside a pre-warmed porcelain teacup',
  },
  {
    number: '03',
    title: 'The Pour',
    subtitle: 'Amber Clarity in Gold-Rimmed China',
    description:
      'As shimmering amber tea arcs from spout to saucer, steam carries cardamom, bergamot, and garden rose across crisp ivory linen.',
    image: SALON_IMAGES.heroSlide1,
    alt: 'Ornate gold-filigree porcelain teapot pouring shimmering amber tea into a fine teacup',
  },
  {
    number: '04',
    title: 'The Experience',
    subtitle: 'Conversation at Porch Pace',
    description:
      'Paired with savories, warm scones, and sweet patisserie—and always a touch of Southern lagniappe—hours unfold in quiet joy and genuine hospitality.',
    image: SALON_IMAGES.southernPorch,
    alt: 'Heirloom silver tray with porcelain teacups and iced refreshments on the sunlit veranda',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  spanClass: string;
  aspectClass: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: SALON_IMAGES.heroSlide1,
    alt: 'Porcelain teapot pouring amber tea surrounded by garden roses',
    caption: 'The Afternoon Pour — gold-filigree bone china and fresh blush roses',
    category: 'Tea Service',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    src: SALON_IMAGES.teaSalonTable,
    alt: 'Three-tier silver afternoon tea stand in a sunlit Louisiana parlor',
    caption: 'Three-Tier Presentation — savory tea sandwiches, scones, and miniature tarts',
    category: 'Afternoon Tea',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-3',
    src: SALON_IMAGES.patisserieScones,
    alt: 'Warm scones served with clotted cream, berry preserves, and French macarons',
    caption: 'Warm Scones & Preserves — served alongside sweet patisserie',
    category: 'Accompaniments',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    src: SALON_IMAGES.salonInterior,
    alt: 'Sunlit interior of the tea salon with deep forest green wainscoting and linen tables',
    caption: 'The Salon Room — deep botanical wainscoting and sunlit shutters',
    category: 'The Parlor',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    src: SALON_IMAGES.looseLeafRitual,
    alt: 'Silver tea caddy and brass scoop of rose-petal black tea leaves',
    caption: 'Curated Loose-Leaf Pantry — small-lot harvests and dried florals',
    category: 'Leaf & Blossom',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    src: SALON_IMAGES.southernPorch,
    alt: 'Heirloom silver serving tray with tea service in dappled veranda sunlight',
    caption: 'Southern Veranda Hospitality — unhurried afternoons in Zachary',
    category: 'Hospitality',
    spanClass: 'md:col-span-12',
    aspectClass: 'aspect-[21/9]',
  },
];

export const LOCATION_FAQS = [
  {
    question: 'When is Afternoon Tea served?',
    answer:
      'Afternoon Tea is warmly served Tuesday through Friday from 1:00 PM to 4:00 PM. We kindly encourage reservations so every table and porcelain setting is prepared prior to your arrival.',
  },
  {
    question: 'Do you offer Lunch and Friday evening gatherings?',
    answer:
      'Yes. Lunch is served Wednesday through Friday from 11:00 AM to 2:00 PM, and Friday Happy Hours welcome guests on Fridays from 5:00 PM to 8:00 PM.',
  },
  {
    question: 'Are Saturday and Sunday hours available?',
    answer:
      'Saturdays and Sundays are reserved for Special Arrangements Only, making weekends ideal for private bridal teas, milestone celebrations, and bespoke group gatherings.',
  },
  {
    question: 'What attire is appropriate for the tea salon?',
    answer:
      'Smart casual, Sunday finest, or garden parlor attire is warmly welcomed. Sun hats and tea fascinators are always a delight to see in the parlor.',
  },
  {
    question: 'May we inquire about dietary preferences?',
    answer:
      'Certainly. When submitting a reservation or private event inquiry, please share any dietary notes so our tea kitchen can prepare thoughtful accommodations.',
  },
] as const;
