import MenuItem from '../models/MenuItem.js';
import Testimonial from '../models/Testimonial.js';

export const MENU_SEED_ITEMS = [
  // Chai
  {
    name: 'Kadak Masala Chai',
    slug: 'kadak-masala-chai',
    category: 'chai',
    price: 30,
    description:
      'Strong Assam tea brewed with freshly pounded ginger, green cardamom, cloves, and whole black peppercorns.',
    shortDescription:
      'Crushed ginger, green cardamom, cloves and strong Assam leaf simmered with full-cream buffalo milk.',
    badge: 'Most ordered',
    isFeatured: true,
    featuredOrder: 1,
    sortOrder: 1,
    available: true,
  },
  {
    name: 'Elaichi Chai',
    slug: 'elaichi-chai',
    category: 'chai',
    price: 30,
    description:
      'Fragrant green cardamom pods boiled gently with sweet whole milk and dust-leaf Assam.',
    shortDescription:
      'Fragrant green cardamom pods boiled gently with sweet whole milk and dust-leaf Assam.',
    badge: '',
    isFeatured: false,
    sortOrder: 2,
    available: true,
  },
  {
    name: 'Adrak Chai',
    slug: 'adrak-chai',
    category: 'chai',
    price: 30,
    description:
      'Spicy, warming cup with double-crushed winter ginger juice and caramelized sugar.',
    shortDescription:
      'Spicy, warming cup with double-crushed winter ginger juice and caramelized sugar.',
    badge: '',
    isFeatured: false,
    sortOrder: 3,
    available: true,
  },
  {
    name: 'Kulhad Chai',
    slug: 'kulhad-chai',
    category: 'chai',
    price: 40,
    description:
      'Served in traditional terracotta cups imparting a rich earthy petrichor note to every sip.',
    shortDescription:
      'Poured steaming hot into porous terracotta cups that add an unmistakable earthy aroma.',
    badge: 'Tapri Special',
    isFeatured: true,
    featuredOrder: 2,
    sortOrder: 4,
    available: true,
  },
  {
    name: 'Saffron Doodh Chai',
    slug: 'saffron-doodh-chai',
    category: 'chai',
    price: 60,
    description:
      'Luxurious slow-simmered milk infused with Kashmiri saffron strands and crushed almonds.',
    shortDescription:
      'Luxurious slow-simmered milk infused with Kashmiri saffron strands and crushed almonds.',
    badge: '',
    isFeatured: false,
    sortOrder: 5,
    available: true,
  },

  // Cold Drinks
  {
    name: 'Iced Lemon Tea',
    slug: 'iced-lemon-tea',
    category: 'cold',
    price: 50,
    description:
      'Freshly brewed Assam black tea chilled with fresh squeezed nimbu and mint leaves.',
    shortDescription:
      'Freshly brewed Assam black tea chilled with fresh squeezed nimbu and mint leaves.',
    badge: '',
    isFeatured: false,
    sortOrder: 6,
    available: true,
  },
  {
    name: 'Mint Cooler',
    slug: 'mint-cooler',
    category: 'cold',
    price: 50,
    description:
      'Crushed garden mint, roasted cumin, rock salt, and sparkling soda.',
    shortDescription:
      'Crushed garden mint, roasted cumin, rock salt, and sparkling soda.',
    badge: '',
    isFeatured: false,
    sortOrder: 7,
    available: true,
  },
  {
    name: 'Peach Iced Tea',
    slug: 'peach-iced-tea',
    category: 'cold',
    price: 60,
    description:
      'Slow-brewed amber black tea sweetened with ripe peach compote.',
    shortDescription:
      'Slow-brewed amber black tea sweetened with ripe peach compote.',
    badge: '',
    isFeatured: false,
    sortOrder: 8,
    available: true,
  },
  {
    name: 'Nimbu Soda',
    slug: 'nimbu-soda',
    category: 'cold',
    price: 40,
    description:
      'Fresh pressed lime juice with sweet and salty spiced sparkling water.',
    shortDescription:
      'Fresh pressed lime juice with sweet and salty spiced sparkling water.',
    badge: '',
    isFeatured: false,
    sortOrder: 9,
    available: true,
  },

  // Snacks
  {
    name: 'Bun Maska',
    slug: 'bun-maska',
    category: 'snacks',
    price: 45,
    description:
      'Pillowy warm bun split and slathered with cold salted Amul butter.',
    shortDescription:
      'Fresh soft bakery bun toasted lightly and smeared generously with salted butter.',
    badge: 'Chai Pair',
    isFeatured: true,
    featuredOrder: 3,
    sortOrder: 10,
    available: true,
  },
  {
    name: 'Bread Pakora',
    slug: 'bread-pakora',
    category: 'snacks',
    price: 35,
    description:
      'Spiced mashed potato sandwich dipped in ajwain-gram flour batter and fried golden crisp.',
    shortDescription:
      'Spiced mashed potato sandwich dipped in ajwain-gram flour batter and fried golden crisp.',
    badge: '',
    isFeatured: false,
    sortOrder: 11,
    available: true,
  },
  {
    name: 'Samosa (2 pieces)',
    slug: 'samosa-2-pieces',
    category: 'snacks',
    price: 40,
    description:
      'Flaky, crisp pastry cones stuffed with cumin-tempered potatoes and green peas, served with imli chutney.',
    shortDescription:
      'Flaky, crisp pastry cones stuffed with cumin-tempered potatoes and green peas, served with imli chutney.',
    badge: '',
    isFeatured: false,
    sortOrder: 12,
    available: true,
  },
  {
    name: 'Veg Grilled Sandwich',
    slug: 'veg-grilled-sandwich',
    category: 'snacks',
    price: 70,
    description:
      'Layered with sliced cucumber, tomato, boiled potato, beetroot, and house mint chutney.',
    shortDescription:
      'Layered with sliced cucumber, tomato, boiled potato, beetroot, and house mint chutney.',
    badge: '',
    isFeatured: false,
    sortOrder: 13,
    available: true,
  },
];

export const TESTIMONIAL_SEED_ITEMS = [
  {
    authorName: 'Rohan Sharma',
    authorRole: 'Neighborhood regular',
    quote:
      'The kadak masala chai on a rainy morning hits different. Reminds me of home in Jabalpur.',
    rating: 5,
    sortOrder: 1,
  },
  {
    authorName: 'Priya Nambiar',
    authorRole: 'Architecture student',
    quote:
      'Proper kulhad chai with authentic earthy scent. Bun maska is fresh and warm every time.',
    rating: 5,
    sortOrder: 2,
  },
  {
    authorName: 'Ananya Sen',
    authorRole: 'Design Lead, Station Rd',
    quote:
      'Our office orders a 5-litre flask every Friday afternoon. The whole floor looks forward to it.',
    rating: 5,
    sortOrder: 3,
  },
];

export async function seedDatabase({ forceReset = false } = {}) {
  if (forceReset) {
    await MenuItem.deleteMany({});
    await Testimonial.deleteMany({});
  }

  for (const item of MENU_SEED_ITEMS) {
    await MenuItem.updateOne(
      { slug: item.slug },
      { $set: item },
      { upsert: true }
    );
  }

  const existingTestimonials = await Testimonial.countDocuments();
  if (existingTestimonials === 0 || forceReset) {
    if (existingTestimonials > 0) {
      await Testimonial.deleteMany({});
    }
    await Testimonial.insertMany(TESTIMONIAL_SEED_ITEMS);
  }

  return {
    menuCount: await MenuItem.countDocuments(),
    testimonialCount: await Testimonial.countDocuments(),
  };
}

export async function seedDatabaseIfEmpty() {
  const menuCount = await MenuItem.countDocuments();
  const testimonialCount = await Testimonial.countDocuments();

  if (menuCount === 0 || testimonialCount === 0) {
    const result = await seedDatabase({ forceReset: false });
    return { seeded: true, ...result };
  }

  return { seeded: false, menuCount, testimonialCount };
}
