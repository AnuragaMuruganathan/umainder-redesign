import type { ImgName } from './images';

export const EMAIL = 'uma@umainder.com';

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'offerings', label: 'Offerings' },
  { id: 'press', label: 'Press' },
  { id: 'testimony', label: 'Testimony' },
  { id: 'media', label: 'Media' },
] as const;

export const HERO_SLIDES: { img: ImgName; alt: string; pos: string }[] = [
  { img: 'hero-meditation', alt: 'Uma Inder seated in meditation in a stone garden', pos: '50% 30%' },
  { img: 'hero-prayer', alt: 'Uma Inder with hands in prayer among the trees', pos: '50% 30%' },
  { img: 'hero-light', alt: 'Uma Inder in a doorway filled with morning light', pos: '50% 40%' },
];

export const CREDENTIALS = [
  'Over 30 years teaching traditional Laya Yoga and Kundalini Tantra Yoga',
  'Ayurvedic Practitioner (D.A.Sc., USA) and certified Panchakarma Specialist, India',
  'Co-founder of KUSH, the Ayurvedic Center for Rejuvenation at The Yoga Barn, Bali',
  'Founder of Aranya Ayurvedics and the “Going With Nature” movement',
];

export type Offering = { id: string; title: string; img: ImgName; alt: string; text: string };

export const OFFERINGS: Offering[] = [
  {
    id: 'ayurveda',
    title: 'Ayurveda Consultations',
    img: 'off-ayurveda',
    alt: 'A brass oil lamp burning on a dark leaf',
    text: 'Know Thyself, Heal Thyself. A constitutional assessment and a personal path back to your true nature.',
  },
  {
    id: 'kundalini',
    title: 'Kundalini Counsel',
    img: 'off-kundalini',
    alt: 'Light falling into a turquoise cave',
    text: 'One-to-one guidance rooted in traditional Laya Yoga and Kundalini Tantra Yoga.',
  },
  {
    id: 'immersions',
    title: 'Immersions',
    img: 'off-immersions',
    alt: 'An ancient temple tower among boulders in Hampi, India',
    text: 'Retreats and in-depth immersions with Uma in places of living tradition.',
  },
  {
    id: 'satya',
    title: 'SATYA Training',
    img: 'off-satya',
    alt: 'Uma standing in a jungle river',
    text: 'Education in the Synergistic Alignment of Tantra, Yoga & Ayurveda, with monthly live SATYA Talks.',
  },
  {
    id: 'cleanse',
    title: 'Integral Cleanse',
    img: 'off-cleanse',
    alt: 'A row of bronze temple bells',
    text: 'Ayurvedic detox and rejuvenation programs that move with nature, not against it.',
  },
  {
    id: 'panchakarma',
    title: 'Guided Panchakarma',
    img: 'off-panchakarma',
    alt: 'Uma seated on a rock at dawn beside a red flag',
    text: 'Classical Panchakarma in India for a small group. Full service: inside out, bottom to top.',
  },
];

export const PRESS_FEATURE = {
  img: 'press-death' as ImgName,
  title: 'Death is a Teacher',
  source: 'Huffington Post, USA',
  quote:
    'Every moment counts and all things, whether apparently right or wrong, have a key place when we piece the puzzle.',
};

export const PRESS: { img: ImgName; title: string; source: string }[] = [
  { img: 'press-mylife', title: 'My Life in Yoga', source: 'Yoga and Health Magazine, UK' },
  { img: 'press-heart', title: 'Heart of Brightness', source: 'Spirituality & Health, USA' },
  { img: 'press-wild', title: 'In the Wild', source: 'The Jakarta Post, Indonesia' },
  { img: 'press-yogabali', title: 'Yoga in Bali', source: 'Yoga Magazine, UK' },
  { img: 'press-healer', title: 'The Beautiful Healer Umaa', source: 'Divine Living Magazine, UK' },
  { img: 'press-elnorte', title: 'Aprenden de guru del Yoga', source: 'El Norte, Mexico' },
  { img: 'press-players', title: 'Umaa Inder en Monterrey', source: 'Players, Mexico' },
];

export const TESTIMONIES = [
  {
    quote:
      'She was this fascinating combination of the strongest force of nature, yet the purest love. Now I actually feel like I too am that combination.',
    name: 'Susanna',
    role: 'Mental Health Facilitator, author of Tänk Dig Fri',
  },
  {
    quote:
      'My mind is clearer, calmer, less distracted than ever before. I am beginning to feel the freedom of being fully human and following a path that is going with nature.',
    name: 'Luca',
    role: 'Stone Mason, Australia / Bali',
  },
  {
    quote:
      'I learned simply to feel, to recognize myself as a being in constant change and movement. I learned that if you are with Ayurveda you are never alone.',
    name: 'Claudia',
    role: 'Yoga School Director, México',
  },
  {
    quote: 'Uma is beyond conceptual supermarket fast-food spirituality.',
    name: 'Buster',
    role: 'Psychotherapist specialising in Trauma and Addictions, Sweden',
  },
  {
    quote:
      'Slowly, with ups and downs, I have established a rhythm in my life. It brings a calmness that lets me make more conscious choices in the moment.',
    name: 'Cecile',
    role: 'Former Children’s Rights Activist, France',
  },
  {
    quote:
      'Uma’s Tantra class at Bali Spirit Festival shook me to the core. Uma is bold, daring and powerful.',
    name: 'Carrie Stiles',
    role: 'USA',
  },
  {
    quote:
      'Uma makes us go deep down to our roots. She doesn’t walk away from the dark and painful things we come across; she guides us to overcome them.',
    name: 'Annet, M.D., Ph.D.',
    role: 'Obstetrics, Gynecology and Neuroscience, Netherlands',
  },
  {
    quote: 'In savasana, I felt myself as a wave of energy, completely conscious and fully present.',
    name: 'Charmaine',
    role: 'Australia',
  },
];

export const VIDEOS = {
  main: { id: 'uvwAJ2ZzA_U', img: 'video-aims' as ImgName, title: 'The Four Aims of Life', note: 'Interview at BaliSpirit Festival' },
  side: { id: 'auU1I59oacA', img: 'video-monterrey' as ImgName, title: 'Umaa Inder in Monterrey', note: 'Workshops at Casa Shakti, Mexico' },
};

export const POSTS = [
  {
    img: 'blog-grace' as ImgName,
    title: 'On the Darkest of the Year’s Moonless Nights, Grace Arising',
    date: 'November 2022',
    iso: '2022-11',
    text: 'Home, as temple, winking with golden lights. Flames full bright from the purified butter that feeds them.',
  },
  {
    title: 'True Measure of Worth',
    date: 'May 2023',
    iso: '2023-05',
    text: 'As in the body, so in the cosmos. As in the cosmos, so in the body. Every atom, a universe.',
  },
];

export const GRATITUDE = [
  { lead: 'Eternally', name: 'Sri Shunyata' },
  { lead: 'Unforgettably', name: 'Shani Dev' },
  { lead: 'Undyingly', name: 'Pasupati Pan' },
];
