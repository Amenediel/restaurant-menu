export const menuCategories = [
  {
    id: 'breakfast',
    name: 'Breakfast',
    subtitle: 'To Begin',
    items: [
      {
        id: 1,
        name: 'Fasting Firfir/የጾም ፍርፍር',
        description: 'Pieces of injera sautéed with berbere, garlic, and topped with fresh herbs',
        price: 608.69,
        tags: ['vegan', 'seasonal'],
      },
      {
        id: 2,
        name: 'Tuna Firfir/የቱና ፍርፍር',
        description: 'Silky duck liver, port wine jelly, toasted brioche, cornichons, house-pickled shallots',
        price: 22,
        tags: [],
      },
      {
        id: 3,
        name: 'Scrambled Eggs/እንቁላል ፍርፍር',
        description: 'Hand-dived scallops, cauliflower velouté, crispy pancetta, hazelnut butter, micro herbs',
        price: 26,
        tags: ['chef\'s choice'],
      },
      {
        id: 4,
        name: 'Special Omelette/ስፔሻል ኦምሌት',
        description: 'Forager\'s blend of wild mushrooms, truffle cream, chive oil, toasted sourdough croutons',
        price: 16,
        tags: ['vegetarian'],
      },
      {
        id: 5,
        name: 'Avocado Toast/አቮካዶ ቶስት',
        description: 'Sourdough toast, smashed avocado, pickled red onions, radish, microgreens, lemon vinaigrette',
        price: 14,
        tags: ['vegan', 'seasonal'],
      }
    ],
  },
  {
    id: 'mains',
    name: 'Mains',
    subtitle: 'The Heart',
    items: [
      {
        id: 5,
        name: 'Aged Côte de Boeuf',
        description: '45-day dry-aged prime rib, bone marrow butter, hand-cut triple-cooked chips, watercress, béarnaise',
        price: 68,
        tags: ['chef\'s choice', 'to share'],
      },
      {
        id: 6,
        name: 'Whole Roasted Turbot',
        description: 'Line-caught turbot, brown butter, coastal herbs, sea vegetables, samphire, lemon beurre blanc',
        price: 52,
        tags: ['seasonal'],
      },
      {
        id: 7,
        name: 'Rack of Lamb',
        description: 'Herb-crusted lamb, Puy lentil cassoulet, roasted garlic purée, salsa verde, red wine jus',
        price: 46,
        tags: [],
      },
      {
        id: 8,
        name: 'Roasted Celeriac Royale',
        description: 'Whole-roasted celeriac, walnut cream, pickled grapes, candied walnuts, aged balsamic, truffle',
        price: 36,
        tags: ['vegan', 'chef\'s choice'],
      },
      {
        id: 9,
        name: 'Pan-Roasted Duck Breast',
        description: 'Gressingham duck, cherry and port reduction, duck fat fondant potato, braised red cabbage, kale',
        price: 42,
        tags: [],
      },
    ],
  },
  {
    id: 'sides',
    name: 'Sides',
    subtitle: 'To Accompany',
    items: [
      {
        id: 10,
        name: 'Triple-Cooked Chips',
        description: 'Duck fat, sea salt, rosemary',
        price: 8,
        tags: [],
      },
      {
        id: 11,
        name: 'Seasonal Greens',
        description: 'Charred with garlic butter & lemon',
        price: 7,
        tags: ['vegetarian'],
      },
      {
        id: 12,
        name: 'Truffle Mac & Gruyère',
        description: 'Black truffle, aged Gruyère, toasted breadcrumb',
        price: 12,
        tags: [],
      },
      {
        id: 13,
        name: 'Heritage Beets',
        description: 'Roasted, pickled, with goat\'s cheese & dill',
        price: 9,
        tags: ['vegetarian'],
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    subtitle: 'A Sweet Finish',
    items: [
      {
        id: 14,
        name: 'Valrhona Chocolate Délice',
        description: 'Dark chocolate, salted caramel, praline feuilletine, vanilla Chantilly, gold leaf',
        price: 16,
        tags: ['chef\'s choice'],
      },
      {
        id: 15,
        name: 'Cheese Trolley Selection',
        description: 'Three artisan cheeses, house chutney, quince paste, crackers, sourdough, walnut bread',
        price: 20,
        tags: ['vegetarian'],
      },
      {
        id: 16,
        name: 'Pear & Almond Tart',
        description: 'Poached Williams pear, frangipane, almond brittle, crème fraîche sorbet',
        price: 14,
        tags: ['seasonal'],
      },
      {
        id: 17,
        name: 'Lemon Posset',
        description: 'Sicilian lemon, shortbread crumble, elderflower granita, fresh berries',
        price: 13,
        tags: ['vegetarian'],
      },
    ],
  },
];

export const tagColors = {
  'chef\'s choice': { bg: '#9B4F2A', text: '#FAF7F2' },
  seasonal: { bg: '#6B7C5C', text: '#FAF7F2' },
  vegetarian: { bg: '#6B7C5C', text: '#FAF7F2' },
  vegan: { bg: '#4A6741', text: '#FAF7F2' },
  'to share': { bg: '#6B4B2A', text: '#FAF7F2' },
};

export const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    alt: 'Elegant plated dish',
    caption: 'Seasonal tasting menu',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    alt: 'Restaurant interior',
    caption: 'The dining room',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    alt: 'Beautifully plated food',
    caption: 'Artisan presentation',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    alt: 'Fine dining meat dish',
    caption: 'From the hearth',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80',
    alt: 'Dessert plating',
    caption: 'Sweet endings',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80',
    alt: 'Chef at work',
    caption: 'Craft & precision',
  },
];
