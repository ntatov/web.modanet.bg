export const site = {
  name: "МОДАНЕТ.БГ",
  legalName: "МОДАНЕТ.БГ ЕООД",
  phone: "+359 886 421 896",
  phoneHref: "tel:+359886421896",
  email: "n.tatov@modanet.bg",
  hours: "Пон–Пет, 9:00–17:00",
  city: "гр. София",
  portalUrl: "https://portal.modanet.bg",
} as const;

export const inquiryHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Запитване от modanet.bg",
)}`;

export const nav = [
  { label: "Машини", href: "/machines" },
  { label: "Услуги", href: "/#services" },
  { label: "Галерия", href: "/#gallery" },
  { label: "За нас", href: "/#about" },
  { label: "Портал", href: site.portalUrl, external: true },
  { label: "Контакти", href: "/#contact" },
] as const;

export type Video = { id: string; title: string; label: string };

export const videos: Video[] = [
  { id: "2nUQBJcDWCk", label: "Кроячна система", title: "CNC кроячна система TK23" },
  { id: "WkaQMLywuiA", label: "Референция · Турция", title: "Ипек Мобиля" },
  { id: "IpRnMQN3aaw", label: "Автоматизация", title: "Система за постилане на плат" },
  { id: "vRrYquFaqYI", label: "Шиене", title: "Dürkopp Adler – еднoглава шевна машина" },
];

export const services = [
  {
    title: "Консултации",
    text: "Анализираме нуждите и изискванията на всеки проект, за да изберем точните решения.",
  },
  {
    title: "Проектиране",
    text: "Създаваме оптимални технологии според бизнес целите и модернизацията на производството.",
  },
  {
    title: "Продажба и инсталация",
    text: "Доставяме и инсталираме машини и технологии за гладка интеграция и сигурен процес.",
  },
  {
    title: "Обучение и поддръжка",
    text: "Обучаваме екипа ви и осигуряваме постоянна техническа поддръжка.",
  },
];

export const timeline = [
  { year: "2018", title: "Началото", text: "Стартирахме МОДАНЕТ.БГ с визия за иновации и качество в технологиите." },
  { year: "2019", title: "Разширяване", text: "Разширихме портфолиото и клиентската си база." },
  { year: "2020", title: "Екип", text: "Увеличихме екипа с 30% и запазихме нивото на обслужване." },
  { year: "2022", title: "Качество", text: "Повишихме стандартите на продуктите и услугите си." },
  { year: "2024", title: "Партньорства", text: "Партньорство с АЛТЪН Машина ЛТД, Турция." },
];

export const featured = [
  {
    category: "CNC рязане",
    name: "Golden Cut TK 2516",
    text: "Автоматична машина за рязане на текстил на един слой. Работна площ 250 × 160 см, скорост до 1800 мм/сек.",
    href: "/machines/golden-cut-tk-2516",
    image: "tk-2516.png",
  },
  {
    category: "Разстилане",
    name: "Автоматична машина за разстилане",
    text: "Разстила плат с ширина 160–240 см със скорост до 105 м/мин, с програмируема дължина и брой слоеве.",
    href: "/machines#razstilane",
    image: "spreader.png",
  },
  {
    category: "Софтуер",
    name: "Design CAD",
    text: "Софтуер за кройки и разкрой за конфекция, мебелна и автомобилна промишленост. Около 9% средна икономия на плат по данни на производителя.",
    href: "/machines#design-cad",
    image: "design-cad.png",
  },
  {
    category: "Плотери",
    name: "Плотер Smart и Icon",
    text: "Чертане до 200 м² на час, с автоматично отрязване на хартията и две ролки.",
    href: "/machines#ploteri",
    image: "plotter-smart.png",
  },
];
