// Photo paths are relative to frontend/public. Include alt text and face focal point.
const image = (file, alt, focalPoint = '50% 35%', tag = '') => ({
  src: file.startsWith('/') ? file : `/images/${file}`,
  alt,
  focalPoint,
  tag,
});

const portraits = [
  image('traditional/IMG_3297.JPG', 'Anvitha in a blue and pink patterned dress', '50% 28%', '12A'),
  image('traditional/IMG_3299.JPG', 'Anvitha looking toward the camera', '50% 30%', '13A'),
  image('traditional/IMG_3302.JPG', 'Anvitha in a full-length portrait', '50% 30%', '14A'),
  image('traditional/IMG_3305.JPG', 'Anvitha in a blue outfit outdoors', '43% 25%', '15A'),
  image('traditional/IMG_3306.JPG', 'Anvitha in a close portrait', '50% 30%', '16A'),
  image('traditional/IMG_3308.JPG', 'Anvitha in an editorial portrait', '52% 30%', '17A'),
  image('traditional/IMG_3309.JPG', 'Anvitha in an orange patterned dress', '54% 30%', '18A'),
  image('traditional/IMG_3310.JPG', 'Anvitha in a colorful full-length look', '50% 30%', '19A'),
];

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
    heroBackground: '',
    about: image('traditional/IMG_3305.JPG', 'Anvitha in a blue outfit outdoors', '43% 25%'),
    portraits,
    polaroids: portraits,
    western: [],
    traditional: [portraits[3], portraits[6], portraits[7]],
    fullLength: [portraits[2], portraits[7]],
    editorial: [],
    commercial: [],
  },
};

export default anvitha;
