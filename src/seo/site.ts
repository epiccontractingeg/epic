// Single source of truth for business facts, services and projects.
// Used by the pages, the <Seo> head manager and the structured data (JSON-LD),
// so Google, AI assistants and Meta all read the same, consistent information.

import projectData from '../data.json';

export const SITE_URL = 'https://epic-egypt.com';

export const BUSINESS = {
  name: 'EPIC Glass & Aluminum',
  alternateNames: ['Epic Glass and Aluminum', 'EPIC Egypt', 'ايبيك للزجاج والألومنيوم', 'إيبك للزجاج والألومنيوم'],
  nameAr: 'ايبيك للزجاج والألومنيوم',
  description:
    'EPIC Glass & Aluminum is a specialist glass and aluminum contractor in New Cairo, Egypt, since 2015: glass facades, curtain walls, aluminum doors and windows, glass handrails, shower cabins, partitions, photocell doors, mirrors, pergolas, louvers and rolling shutters — design, fabrication and installation for commercial, administrative and residential projects.',
  descriptionAr:
    'ايبيك للزجاج والألومنيوم شركة متخصصة في أعمال الزجاج والألومنيوم في التجمع الخامس بالقاهرة الجديدة منذ 2015: واجهات زجاج سيكوريت وسبايدر وجامبو، كرتن وول، أبواب وشبابيك ألومنيوم، درابزين زجاج، كبائن شاور، قواطيع مكاتب، أبواب فوتوسيل، مرايات، برجولات، لوفرات وشيش حصيرة — تصميم وتصنيع وتركيب للمشروعات التجارية والإدارية والسكنية.',
  foundingYear: '2015',
  phone: '+201066776950',
  phoneDisplay: '+20 10 6677 6950',
  phoneLocal: '01066776950',
  // Receives the contact form messages.
  whatsapp: '201515023718',
  email: 'info@epic-egypt.com',
  address: {
    street: 'Building 19, El Narges Buildings, 4th floor, Fifth Settlement',
    streetAr: 'عمارة 19، عمارات النرجس، الدور الرابع، التجمع الخامس',
    locality: 'New Cairo',
    localityAr: 'القاهرة الجديدة',
    region: 'Cairo Governorate',
    country: 'EG',
  },
  geo: { lat: 30.00175, lng: 31.4607778 },
  hours: { days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '17:00', label: 'Sun - Thu: 9am - 5pm' },
  areaServed: ['New Cairo', 'Fifth Settlement', 'Cairo', 'Giza', 'Sheikh Zayed', '6th of October', 'Heliopolis', 'El Rehab', 'Mokattam', 'New Administrative Capital', 'Egypt'],
  social: {
    facebook: 'https://www.facebook.com/epic.glass.aluminum/',
    instagram: 'https://www.instagram.com/epic.glassandaluminum',
    tiktok: 'https://www.tiktok.com/@epic.glass.aluminum',
    linkedin: 'https://www.linkedin.com/company/epicglassandaluminum/',
  },
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=30.00175,31.4607778',
};

export type Service = {
  slug: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  features: string[];
  keywords: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'glass-facades',
    title: 'Glass Facades',
    titleAr: 'واجهات الزجاج',
    description:
      'Our glass facade systems provide modern, frameless solutions including Jumbo systems and Spider fixings. These innovative installations create stunning architectural designs with maximum transparency and minimal structural interruption.',
    descriptionAr:
      'نصمم ونصنع ونركب واجهات زجاج سيكوريت فريم ليس وأنظمة جامبو وسبايدر للمحلات والمطاعم والمباني الإدارية والفيلات، بأقصى شفافية وأقل فواصل إنشائية.',
    features: ['Frameless Glass Systems', 'Jumbo Glass Panels', 'Spider Fixings', 'Structural Glazing', 'Energy-Efficient Glass', 'Custom Shapes & Designs'],
    keywords: ['glass facade Egypt', 'frameless glass facade Cairo', 'spider glass facade', 'shopfront glass', 'واجهات زجاج', 'واجهات زجاج سيكوريت', 'واجهات سبايدر', 'واجهات محلات زجاج'],
  },
  {
    slug: 'curtain-walls',
    title: 'Curtain Walls',
    titleAr: 'كرتن وول (حوائط ستائرية)',
    description:
      'High-quality curtain wall systems designed for commercial and residential buildings. Our curtain walls combine structural integrity with aesthetic appeal, providing excellent thermal performance and natural lighting.',
    descriptionAr:
      'تنفيذ واجهات كرتن وول للمباني التجارية والإدارية والسكنية: ستيك وسيمي يونيتايزد ويونيتايزد، مع دراسة إنشائية ورسومات تنفيذية وعزل حراري وإضاءة طبيعية.',
    features: ['Stick Curtain Walls', 'Unitized Systems', 'Semi-Unitized Walls', 'Blast Resistant Glass', 'Thermal Break Systems', 'Custom Finishes'],
    keywords: ['curtain wall contractor Egypt', 'curtain wall Cairo', 'unitized curtain wall', 'كرتن وول', 'حوائط ستائرية', 'شركة كرتن وول', 'واجهات كرتن وول'],
  },
  {
    slug: 'aluminum-systems',
    title: 'Aluminum Systems',
    titleAr: 'أنظمة الألومنيوم',
    description:
      'Comprehensive aluminum solutions including sliding, hinged, and folding doors, windows, and slim partitions. Our aluminum systems are designed for durability, energy efficiency, and modern aesthetics.',
    descriptionAr:
      'أنظمة ألومنيوم متكاملة: أبواب وشبابيك سحاب ومفصلي وفولدينج وقواطيع سليم، بقطاعات عالية الجودة تتحمل وتوفر الطاقة بتصميم عصري.',
    features: ['Sliding Doors', 'Hinged Doors', 'Folding Doors', 'Sliding Windows', 'Casement Windows', 'Slim Partitions'],
    keywords: ['aluminum systems Egypt', 'aluminium sliding doors Cairo', 'folding doors', 'ألوميتال', 'أنظمة ألومنيوم', 'أبواب فولدينج', 'شبابيك سحاب ألومنيوم'],
  },
  {
    slug: 'glass-handrails',
    title: 'Glass Handrails',
    titleAr: 'درابزين الزجاج',
    description:
      'Durable glass handrail systems that combine safety with contemporary design. Our glass handrails provide unobstructed views while meeting all safety standards and building codes.',
    descriptionAr:
      'درابزين زجاج سيكوريت ولامينيتد للسلالم والبلكونات والأسطح، بإكسسوارات ستانلس ستيل، يجمع بين الأمان والرؤية المفتوحة والتصميم العصري.',
    features: ['Frameless Glass Rails', 'Laminated Safety Glass', 'Stainless Steel Supports', 'Custom Heights', 'Corner Solutions', 'Indoor & Outdoor Use'],
    keywords: ['glass handrail Egypt', 'glass balustrade Cairo', 'glass railing', 'درابزين زجاج', 'درابزين سلم زجاج', 'درابزين بلكونة زجاج'],
  },
  {
    slug: 'shower-cabinets',
    title: 'Shower Cabinets',
    titleAr: 'كبائن الشاور',
    description:
      'Premium shower enclosure solutions that combine elegant design with superior functionality. Our shower cabinets feature high-quality glass and aluminum construction for long-lasting performance.',
    descriptionAr:
      'كبائن شاور زجاج سيكوريت فريم ليس وسحاب ومفصلي وكورنر وواك إن، بمقاسات حسب الطلب وإكسسوارات عالية الجودة.',
    features: ['Frameless Designs', 'Sliding Doors', 'Hinged Doors', 'Corner Solutions', 'Walk-in Enclosures', 'Custom Hardware'],
    keywords: ['shower cabin Egypt', 'glass shower enclosure Cairo', 'frameless shower', 'كابينة شاور', 'كبائن شاور زجاج', 'كابينة شاور سيكوريت'],
  },
  {
    slug: 'partitions',
    title: 'Partitions',
    titleAr: 'القواطيع',
    description:
      'Durable aluminum partition systems designed for both residential and commercial spaces. Our partitions provide flexible space division with excellent acoustic and thermal properties.',
    descriptionAr:
      'قواطيع زجاج وألومنيوم للمكاتب والمساحات التجارية والسكنية: ثابتة وسحاب وفولدينج، بعزل صوتي وحراري ممتاز.',
    features: ['Office Partitions', 'Room Dividers', 'Sliding Partitions', 'Folding Systems', 'Glass & Aluminum', 'Acoustic Solutions'],
    keywords: ['office glass partitions Egypt', 'aluminum partitions Cairo', 'قواطيع زجاج', 'قواطيع مكاتب', 'بارتيشن زجاج'],
  },
  {
    slug: 'photocell-doors',
    title: 'Photocell Doors',
    titleAr: 'أبواب الفوتوسيل',
    description:
      'Modern automatic door systems with photocell technology for enhanced safety and convenience. Our photocell doors combine sleek design with reliable automated operation.',
    descriptionAr:
      'أبواب فوتوسيل أوتوماتيك زجاج للمحلات والبنوك والمستشفيات والمباني الإدارية، بحساسات أمان وتشغيل موثوق.',
    features: ['Automatic Operation', 'Safety Sensors', 'Energy Efficiency', 'Weather Resistance', 'Custom Programming', 'Maintenance Access'],
    keywords: ['automatic sliding doors Egypt', 'photocell doors Cairo', 'باب فوتوسيل', 'أبواب أوتوماتيك', 'أبواب فوتوسيل زجاج'],
  },
  {
    slug: 'mirror-works',
    title: 'Mirror Works',
    titleAr: 'أعمال المرايات',
    description:
      'Custom designed mirror installations that enhance any space with modern style and functionality. Our mirror works include decorative elements, bathroom mirrors, and architectural features.',
    descriptionAr:
      'مرايات حسب الطلب: ديكورية وحمامات ومضاءة (باك لايت) وأشكال خاصة لتشطيب الفيلات والمحلات والجيمات.',
    features: ['Decorative Mirrors', 'Bathroom Mirrors', 'Architectural Features', 'Backlit Mirrors', 'Custom Shapes', 'Safety Glass Options'],
    keywords: ['mirror works Egypt', 'backlit mirrors Cairo', 'مرايات', 'مرايات حمام', 'مرايات ديكور'],
  },
  {
    slug: 'pergolas',
    title: 'Pergolas',
    titleAr: 'البرجولات',
    description:
      'Customized pergola systems that provide outdoor shade and architectural interest. Our pergolas combine aluminum construction with glass elements for modern outdoor living spaces.',
    descriptionAr:
      'برجولات ألومنيوم وزجاج للحدائق والروف والتراسات، ثابتة ومتحركة، مع حماية من الشمس والمطر وإمكانية دمج الإضاءة.',
    features: ['Aluminum Frames', 'Glass Roofs', 'Retractable Systems', 'Custom Designs', 'Weather Protection', 'Lighting Integration'],
    keywords: ['aluminum pergola Egypt', 'glass pergola Cairo', 'برجولات ألومنيوم', 'برجولة زجاج', 'مظلات ألومنيوم'],
  },
  {
    slug: 'windows-doors',
    title: 'Windows & Doors',
    titleAr: 'الأبواب والشبابيك',
    description:
      'Premium window and door solutions combining style with superior functionality. Our systems offer excellent thermal performance, security, and contemporary design.',
    descriptionAr:
      'أبواب وشبابيك ألومنيوم مفصلي وسحاب وفرنساوي وفولدينج للفيلات والشقق والمباني، بعزل حراري وأمان وتصميم عصري.',
    features: ['Casement Windows', 'Sliding Windows', 'French Doors', 'Bi-fold Doors', 'Security Features', 'Energy Efficiency'],
    keywords: ['aluminum windows Egypt', 'aluminium doors Cairo', 'شبابيك ألومنيوم', 'أبواب ألومنيوم', 'شبابيك ألوميتال'],
  },
  {
    slug: 'louvers',
    title: 'Louvers',
    titleAr: 'اللوفرات وكاسرات الشمس',
    description:
      'Aluminum and metal louver systems in all profile types for ventilation and light control. Our louvers provide excellent air flow while offering protection from sun and rain.',
    descriptionAr:
      'لوفرات ألومنيوم ومعدن بكل أنواع القطاعات للتهوية والتحكم في الإضاءة، ثابتة ومتحركة وموتور، مع حماية من الشمس والمطر.',
    features: ['Fixed Louvers', 'Adjustable Blades', 'Motorized Systems', 'Custom Profiles', 'Weather Protection', 'Insect Screens'],
    keywords: ['aluminum louvers Egypt', 'sun breakers Cairo', 'لوفر ألومنيوم', 'كاسرات شمس', 'صن بريكر'],
  },
  {
    slug: 'rolling-shutters',
    title: 'Rolling Shutters',
    titleAr: 'الرولينج شتر (شيش حصيرة)',
    description:
      'Premium quality aluminum rolling shutter systems designed for maximum safety and security. Our rolling shutters combine durability with sleek design for residential and commercial applications.',
    descriptionAr:
      'شيش حصيرة ورولينج شتر ألومنيوم يدوي وموتور بريموت للفيلات والمحلات، معزول وبألوان حسب الطلب لأعلى أمان.',
    features: ['Manual Operation', 'Motorized Systems', 'Security Grilles', 'Insulated Options', 'Custom Colors', 'Remote Control'],
    keywords: ['rolling shutters Egypt', 'aluminum roller shutters Cairo', 'شيش حصيرة', 'رولينج شتر', 'شيش حصيرة موتور'],
  },
];

export const getService = (slug?: string) => SERVICES.find((s) => s.slug === slug);

// ---------- Projects ----------

export type Project = {
  key: string; // original key in data.json
  category: string; // administrative | commercial | residential
  categoryLabel: string;
  slug: string;
  legacyId: string; // old id used in #/ links, kept so old shared links still open
  name: string;
  thumbnail: string;
  images: string[];
};

// Proper brand spellings for project names (people search the real brand names).
const NAME_FIXES: Record<string, string> = {
  'krespe kreme': 'Krispy Kreme',
  'buffalo burger': 'Buffalo Burger',
  'starbucks': 'Starbucks',
  'under armour': 'Under Armour',
  'colins': "Colin's",
  "colin's": "Colin's",
  'second cup': 'Second Cup',
  'desoky and soda': 'Desoky & Soda',
  'roma pizza': 'Roma Pizza',
  'paolo': 'Paolo',
  'vasko': 'Vasko',
  'seraj salon': 'Seraj Salon',
  'social speciality coffee': 'Social Specialty Coffee',
  'activ': 'Activ',
  'laser gallery': 'Laser Gallery',
  'izmir': 'Izmir',
  'gas cool': 'Gas Cool',
  'geidia': 'Geidea',
  'lazorde': "L'azurde",
  'u venus sales office': 'U Venus Sales Office',
};

const titleCase = (s: string) =>
  s
    .split(' ')
    .map((w) => (w.length <= 3 && w === w.toUpperCase() ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');

const prettyName = (key: string) => {
  const parts = key.split(' - ');
  const lower = parts[0].trim().toLowerCase();
  let brand = parts[0].trim();
  const fix = Object.keys(NAME_FIXES).find((k) => lower === k || lower.startsWith(k + ' '));
  if (fix) brand = NAME_FIXES[fix] + titleCase(parts[0].trim().slice(fix.length));
  else brand = titleCase(brand);
  const place = parts
    .slice(1)
    .join(' - ')
    .trim()
    .replace(/^elsheikh zayed$/i, 'Sheikh Zayed');
  return place ? `${brand} – ${titleCase(place)}` : brand;
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Project photos live in public/photos. Meta tags and JSON-LD need the full URL.
export const absoluteUrl = (src: string) => (src.startsWith('/') ? `${SITE_URL}${src}` : src);

export const PROJECTS: Project[] = Object.entries(projectData as Record<string, Record<string, any>>).flatMap(
  ([category, items]) =>
    Object.entries(items).map(([key, data]) => ({
      key,
      category,
      categoryLabel: category.charAt(0).toUpperCase() + category.slice(1),
      slug: slugify(key),
      legacyId: `${category}-${key.replace(/\s+/g, '-').toLowerCase()}`,
      name: prettyName(key),
      thumbnail: data.thumbnail,
      images: data.images || [],
    }))
);

export const projectPath = (p: Project) => `/projects/${p.category}/${p.slug}`;

export const findProject = (category?: string, id?: string) =>
  PROJECTS.find((p) => p.category === (category || '').toLowerCase() && (p.slug === id || p.legacyId === id));

// ---------- Structured data (schema.org JSON-LD) ----------

export const businessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS.name,
  alternateName: BUSINESS.alternateNames,
  description: BUSINESS.description,
  url: `${SITE_URL}/`,
  logo: BUSINESS.logo,
  image: [BUSINESS.image, BUSINESS.logo],
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  foundingDate: BUSINESS.foundingYear,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
  hasMap: BUSINESS.mapsUrl,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: BUSINESS.hours.days,
      opens: BUSINESS.hours.opens,
      closes: BUSINESS.hours.closes,
    },
  ],
  areaServed: BUSINESS.areaServed.map((name) => ({ '@type': 'Place', name })),
  sameAs: Object.values(BUSINESS.social),
  knowsLanguage: ['en', 'ar'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Glass & Aluminum Services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, alternateName: s.titleAr, url: `${SITE_URL}/services/${s.slug}/` },
    })),
  },
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: BUSINESS.name,
  alternateName: BUSINESS.alternateNames,
  inLanguage: ['en', 'ar'],
  publisher: { '@id': `${SITE_URL}/#business` },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path === '/' ? '/' : it.path + '/'}`,
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const GENERAL_FAQS = [
  {
    q: 'What does EPIC Glass & Aluminum do?',
    a: 'EPIC is a glass and aluminum contractor in New Cairo, Egypt. We design, fabricate and install glass facades, curtain walls, aluminum doors and windows, glass handrails, shower cabins, partitions, photocell doors, mirrors, pergolas, louvers and rolling shutters.',
  },
  {
    q: 'Where is EPIC located?',
    a: 'Our office is at Building 19, El Narges Buildings, 4th floor, Fifth Settlement, New Cairo, Egypt. We have delivered projects across Greater Cairo, including New Cairo, Sheikh Zayed, Heliopolis, El Rehab and Mokattam.',
  },
  {
    q: 'How can I get a quotation?',
    a: `Call ${BUSINESS.phoneLocal} or email ${BUSINESS.email}. We offer free site inspections so we can measure accurately and send a precise quotation.`,
  },
  {
    q: 'ما هي خدمات شركة ايبيك للزجاج والألومنيوم؟',
    a: 'ايبيك شركة مقاولات زجاج وألومنيوم في التجمع الخامس: واجهات زجاج سيكوريت وسبايدر، كرتن وول، أبواب وشبابيك ألومنيوم، درابزين زجاج، كبائن شاور، قواطيع، أبواب فوتوسيل، مرايات، برجولات، لوفرات وشيش حصيرة.',
  },
  {
    q: 'إزاي أطلب عرض سعر من ايبيك؟',
    a: `اتصل على ${BUSINESS.phoneLocal} أو ابعت إيميل على ${BUSINESS.email}، ونحدد معاد معاينة مجانية للموقع وبعدها نبعت عرض السعر.`,
  },
];
