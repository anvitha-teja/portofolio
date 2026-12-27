// Photo paths are relative to frontend/public. Include alt text and face focal point.
const image = (file, alt, focalPoint = '50% 35%', tag = '') => ({
  src: file.startsWith('/') ? file : `/images/${file}`,
  alt,
  focalPoint,
  tag,
});

const western = [
  image('western/DSC08259.JPG.jpeg', 'Anvitha in a soft ivory look outdoors', '50% 36%', '01'),
  image('western/DSC08506.JPG', 'Anvitha in a flowing yellow dress by the shore', '50% 34%', '02'),
  image('western/IMG-20260423-WA0247.jpg', 'Anvitha in a black modern dress', '50% 28%', '03'),
  image('western/IMG_0338.JPG', 'Anvitha in a light, flowing patterned outfit', '50% 35%', '04'),
  image('western/IMG_0696.JPG', 'Anvitha in a white top and pink skirt', '50% 28%', '05'),
  image('western/IMG_0707.JPG.jpeg', 'Anvitha in a white and pink modern look', '50% 30%', '06'),
  image('western/RSP06272.jpg.jpeg', 'Anvitha in a relaxed white top and jeans', '50% 30%', '07'),
  image('western/Snapchat-1304293919.jpg.jpeg', 'Anvitha in a black embroidered outfit', '50% 30%', '08'),
];

const traditional = [
  image('traditional/Ani12.jpg.jpeg', 'Anvitha in a black and gold saree', '50% 30%', '09'),
  image('traditional/IMG-20260605-WA0039.jpg.jpeg', 'Anvitha in a blue and pink saree', '50% 30%', '10'),
  image('traditional/IMG_1142.jpg.jpeg', 'Anvitha in an ivory saree at sunset', '50% 32%', '11'),
  image('traditional/IMG_20260110_144740728.jpg.jpeg', 'Anvitha in a deep teal and red saree', '50% 30%', '12'),
  image('traditional/IMG_3302.JPG', 'Anvitha in a pink and green traditional outfit', '50% 30%', '13'),
  image('traditional/IMG_6844.JPG.jpeg', 'Anvitha in a purple traditional outfit', '50% 30%', '14'),
  image('traditional/Screenshot_20261227-173151.png', 'A close beauty portrait of Anvitha', '50% 50%', '15'),
  image('traditional/SP_07281.JPG.jpeg', 'Anvitha in an ivory embroidered traditional outfit', '50% 30%', '16'),
  image('traditional/IMG_0338.JPG.jpeg', 'Anvitha in a light, flowing traditional look', '50% 35%', '17'),
];

const portraits = [...western, ...traditional];

// Edit this file when you receive a model's intake details.
// Copy it as a new file under src/models/ for each additional model.
const anvitha = {
  siteCredit: {
    name: 'PLV Prasad',
    // Enter a handle (with or without @) or full Instagram profile URL here.
    instagram: '',
  },
  // Basic details from the intake message.
  fullName: 'Anvitha',
  stageName: 'Anvitha',
  city: 'Visakhapatnam',
  state: '',
  country: 'India',
  age: '',
  gender: '',
  languages: [],
  roles: ['Model', 'Actress', 'Influencer'],
  tagline: 'Dream. Pose. Inspire.',
  bio: 'A blend of elegance, confidence and timeless beauty.',
  about: 'Hi, I’m Anvitha — a model, actress and dreamer. I love exploring beauty through fashion, style and grace, and bringing stories to life with every frame.',
  // Optional measurements can stay as empty strings; empty values don't render.
  measurements: {
    Height: '5’6”',
    Chest: '',
    Waist: '32',
    Hip: '',
    'Shoe Size': '',
    'Eye Colour': '',
    'Hair Colour': '',
  },
  // Modelling details and preferences.
  experience: '',
  categories: [],
  interests: [],
  available: '',
  availableLocations: [],
  achievements: [
    { icon: 'crown', title: 'Miss Vizag 2024', detail: 'Winner · City Pageant' },
    { icon: 'film', title: 'Acted in Web Series', detail: '“Nuvve” · 2024' },
    { icon: 'star', title: 'Featured Model', detail: 'South India Fashion Week' },
    { icon: 'trophy', title: 'Jury Member', detail: 'Vogue Fashion Runway · 2025' },
  ],
  // Leave optional contact fields blank until the model approves what to publish.
  contact: {
    instagram: '',
    email: '',
    phone: '',
    // Optional: leave blank to use the digits from phone automatically.
    phoneDial: '',
    // WhatsApp international number, digits only, with country code.
    whatsapp: '',
  },
  // Website preferences from the intake message.
  website: { preferredName: '', preferredUrl: '', theme: 'light', reference: '' },
  allowDownload: true,
  photos: {
    // Add a public image path here when the hero background is ready.
    heroBackground: '/images/hero%20bg.PNG',
    about: image('traditional/IMG-20260605-WA0039.jpg.jpeg', 'Anvitha in a blue and pink saree', '50% 30%'),
    portraits,
    polaroids: portraits,
    western,
    traditional,
    fullLength: [western[0], traditional[2]],
    editorial: [],
    commercial: [],
  },
};

export default anvitha;
