const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Artwork = require('../models/Artwork');
const Commission = require('../models/Commission');
const Order = require('../models/Order');

const sampleArtworks = [
  {
    title: 'Silent Reverie in 4B',
    description:
      'An intimate study of quiet contemplation, rendered with layered Staedtler Mars Lumograph pencils (2H to 8B) on cold-pressed cotton paper. Subtle erased highlights capture the softness of window light across the cheekbone.',
    medium: 'Graphite',
    category: 'Portrait',
    dimensions: '42 × 59.4 cm (A2)',
    paperType: '300gsm Arches Hot-Pressed Cotton',
    price: 48500,
    isOriginal: true,
    inStock: true,
    featured: true,
    images: ['/images/art-portrait-graphite.svg'],
  },
  {
    title: 'Venetian Archway at Dusk',
    description:
      'Architectural study of weathered limestone colonnades and canal reflections. Drawn en plein air with willow charcoal and compressed stick, balancing crisp perspective with atmospheric shadow.',
    medium: 'Charcoal',
    category: 'Architecture',
    dimensions: '29.7 × 42 cm (A3)',
    paperType: '250gsm Fabriano Artistico',
    price: 39000,
    isOriginal: true,
    inStock: true,
    featured: true,
    images: ['/images/art-architecture-charcoal.jpg'],
  },
  {
    title: 'Botanical Study IV: Wild Olive',
    description:
      'Fine-line archival ink study of Mediterranean olive branches, exploring stippling and cross-hatching to render silver-green leaf undersides and gnarled bark.',
    medium: 'Ink',
    category: 'Nature',
    dimensions: '21 × 29.7 cm (A4)',
    paperType: '220gsm Hahnemühle Nostalgie',
    price: 14500,
    isOriginal: false,
    inStock: true,
    featured: true,
    images: ['/images/art-nature-ink.jpg'],
  },
  {
    title: 'Nocturne in Charcoal & Crimson',
    description:
      'An expressive figurative-abstract composition where raw vine charcoal meets warm mineral pastel chalk, evoking movement and stillness simultaneously.',
    medium: 'Charcoal',
    category: 'Abstract',
    dimensions: '50 × 70 cm',
    paperType: '300gsm Saunders Waterford',
    price: 58000,
    isOriginal: true,
    inStock: true,
    featured: false,
    images: ['/images/art-abstract-charcoal.jpg'],
  },
  {
    title: 'The Cellist’s Hands',
    description:
      'Focused graphite portrait study of a classical musician’s hands poised over spruce wood and gut strings. Every tendon and rosin highlight is built through 40+ hours of tonal glazing.',
    medium: 'Graphite',
    category: 'Portrait',
    dimensions: '29.7 × 42 cm (A3)',
    paperType: '300gsm Arches Hot-Pressed Cotton',
    price: 35000,
    isOriginal: true,
    inStock: false,
    featured: false,
    images: ['/images/art-hands-graphite.svg'],
  },
  {
    title: 'Autumn Ginkgo Study',
    description:
      'Delicate coloured pencil botanical plate using Polychromos pigments on warm ivory paper, celebrating golden-ochre veining and crisp architectural stems.',
    medium: 'Colored Pencil',
    category: 'Nature',
    dimensions: '21 × 29.7 cm (A4)',
    paperType: '250gsm Stonehenge Warm White',
    price: 11500,
    isOriginal: false,
    inStock: true,
    featured: false,
    images: ['/images/art-ginkgo-colored.jpg'],
  },
];

async function seed() {
  await connectDB();

  console.log('Clearing existing collections...');
  await Promise.all([
    User.deleteMany({}),
    Artwork.deleteMany({}),
    Commission.deleteMany({}),
    Order.deleteMany({}),
  ]);

  const adminHash = await bcrypt.hash('Open704940axis', 12);
  const customerHash = await bcrypt.hash('Collector2026!', 12);

  await User.create([
    {
      name: 'cosmecion Admin',
      username: 'cosmic_admin',
      email: 'cosmic_admin@cosmecion.in',
      passwordHash: adminHash,
      role: 'admin',
    },
    {
      name: 'Aarav Mehta',
      email: 'aarav@collector.in',
      passwordHash: customerHash,
      role: 'customer',
    },
  ]);

  const insertedArtworks = await Artwork.insertMany(sampleArtworks);

  await Commission.create([
    {
      clientName: 'Vikramaditya Rao',
      clientEmail: 'vikram.rao@example.in',
      style: 'Realistic Graphite',
      size: 'A3',
      subjectCount: 2,
      referenceImageUrl: '/images/art-portrait-graphite.svg',
      framingOption: 'Gallery oak frame',
      notes: 'Anniversary portrait of my parents, soft minimal background.',
      estimatedPrice: 21575,
      turnaroundDays: 15,
      status: 'Sketching',
      trackingCode: 'COM-A1B2C3',
    },
    {
      clientName: 'Meera Nair',
      clientEmail: 'meera.nair@example.in',
      style: 'Fine Line Ink',
      size: 'A4',
      subjectCount: 1,
      referenceImageUrl: '/images/art-architecture-charcoal.jpg',
      framingOption: 'Classic black frame',
      notes: 'Our heritage courtyard home in Fort Kochi.',
      estimatedPrice: 12000,
      turnaroundDays: 10,
      status: 'Pending',
      trackingCode: 'COM-D4E5F6',
    },
  ]);

  const soldPiece = insertedArtworks.find((a) => !a.inStock) || insertedArtworks[0];
  await Order.create({
    customerInfo: {
      name: 'Aarav Mehta',
      email: 'aarav@collector.in',
      phone: '+91 98200 12345',
      address: '14, Kala Ghoda, Fort',
      city: 'Mumbai',
      postalCode: '400001',
      country: 'India',
    },
    items: [
      {
        artwork: soldPiece._id,
        title: soldPiece.title,
        price: soldPiece.price,
        quantity: 1,
        image: soldPiece.images[0],
        isOriginal: soldPiece.isOriginal,
      },
    ],
    totalAmount: soldPiece.price,
    paymentStatus: 'paid',
    orderStatus: 'Shipped',
    paymentIntentId: 'demo_pi_seeded_001',
    orderNumber: 'ORD-9012AB',
  });

  console.log('Seed complete!');
  console.log('Admin login: cosmic_admin / Open704940axis');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
