import { Product, Category, Promotion } from '@/types';

export const categories: Category[] = [
  {
    id: 'burgers',
    name: 'Burgerlar',
    icon: '🍔',
    description: 'Mazali va yangi tayyorlangan burgerlar'
  },
  {
    id: 'pizza',
    name: 'Pizza',
    icon: '🍕',
    description: 'Italyan retseptlari bo\'yicha pishirilgan pizzalar'
  },
  {
    id: 'chicken',
    name: 'Tovuq',
    icon: '🍗',
    description: 'Qarsildoq va mazali tovuq mahsulotlari'
  },
  {
    id: 'drinks',
    name: 'Ichimliklar',
    icon: '🥤',
    description: 'Sovuq va issiq ichimliklar'
  },
  {
    id: 'desserts',
    name: 'Desertlar',
    icon: '🍰',
    description: 'Shirin va mazali desertlar'
  },
  {
    id: 'combo',
    name: 'Combo',
    icon: '🎁',
    description: 'Foydali va tejamkor to\'plamlar'
  }
];

export const products: Product[] = [
  // Burgers
  {
    id: 'burger-1',
    name: 'Classic Burger',
    description: 'Yangi go\'sht, salat, pomidor, piyoz va maxsus sous',
    price: 35000,
    image: '/images/burger-classic.jpg',
    category: 'burgers',
    isPopular: true,
    rating: 4.8
  },
  {
    id: 'burger-2',
    name: 'Double Cheese Burger',
    description: 'Ikki qavat go\'sht, cheddar pishloq, kornishon',
    price: 48000,
    image: '/images/burger-cheese.jpg',
    category: 'burgers',
    isPopular: true,
    rating: 4.9
  },
  {
    id: 'burger-3',
    name: 'Spicy Burger',
    description: 'Achchiq jalapeno va maxsus achchiq sous bilan',
    price: 42000,
    image: '/images/burger-spicy.jpg',
    category: 'burgers',
    isNew: true,
    rating: 4.7
  },
  {
    id: 'burger-4',
    name: 'BBQ Burger',
    description: 'BBQ sous, bekon va qizdirilgan piyoz halqalari',
    price: 52000,
    image: '/images/burger-bbq.jpg',
    category: 'burgers',
    rating: 4.6
  },

  // Pizza
  {
    id: 'pizza-1',
    name: 'Margherita',
    description: 'Pomidor sousi, mozzarella va yangi zira',
    price: 55000,
    image: '/images/pizza-margherita.jpg',
    category: 'pizza',
    rating: 4.7
  },
  {
    id: 'pizza-2',
    name: 'Pepperoni',
    description: 'Pepperoni kolbasa va mozzarella pishloq',
    price: 65000,
    image: '/images/pizza-pepperoni.jpg',
    category: 'pizza',
    isPopular: true,
    rating: 4.9
  },
  {
    id: 'pizza-3',
    name: 'BBQ Chicken',
    description: 'BBQ sous, tovuq, piyoz va mozzarella',
    price: 72000,
    image: '/images/pizza-bbq.jpg',
    category: 'pizza',
    isNew: true,
    rating: 4.8
  },
  {
    id: 'pizza-4',
    name: 'Four Cheese',
    description: 'To\'rt xil pishloq: mozzarella, cheddar, parmezan, gorgonzola',
    price: 78000,
    image: '/images/pizza-cheese.jpg',
    category: 'pizza',
    rating: 4.6
  },

  // Chicken
  {
    id: 'chicken-1',
    name: 'Crispy Wings (6 dona)',
    description: 'Qarsildoq qanot, maxsus sous bilan',
    price: 32000,
    image: '/images/chicken-wings.jpg',
    category: 'chicken',
    isPopular: true,
    rating: 4.8
  },
  {
    id: 'chicken-2',
    name: 'Chicken Nuggets (9 dona)',
    description: 'Mini tovuq bo\'laklari, 3 xil sous bilan',
    price: 28000,
    image: '/images/chicken-nuggets.jpg',
    category: 'chicken',
    rating: 4.5
  },
  {
    id: 'chicken-3',
    name: 'Chicken Strips (5 dona)',
    description: 'Qarsildoq tovuq bo\'laklari, ranch sousi bilan',
    price: 35000,
    image: '/images/chicken-strips.jpg',
    category: 'chicken',
    rating: 4.7
  },
  {
    id: 'chicken-4',
    name: 'Spicy Chicken Sandwich',
    description: 'Achchiq tovuq, salat va maxsus sous',
    price: 38000,
    image: '/images/chicken-sandwich.jpg',
    category: 'chicken',
    isNew: true,
    rating: 4.6
  },

  // Drinks
  {
    id: 'drink-1',
    name: 'Coca-Cola (0.5L)',
    description: 'Klassik Coca-Cola',
    price: 8000,
    image: '/images/drink-cola.jpg',
    category: 'drinks',
    rating: 4.5
  },
  {
    id: 'drink-2',
    name: 'Milkshake',
    description: 'Shokoladli, vanil yoki qulupnayli',
    price: 18000,
    image: '/images/drink-milkshake.jpg',
    category: 'drinks',
    isPopular: true,
    rating: 4.8
  },
  {
    id: 'drink-3',
    name: 'Fresh Juice',
    description: 'Yangi siqilgan apelsin sharbati',
    price: 15000,
    image: '/images/drink-juice.jpg',
    category: 'drinks',
    rating: 4.7
  },
  {
    id: 'drink-4',
    name: 'Ice Tea',
    description: 'Muzli choy - limon yoki shaftoli',
    price: 10000,
    image: '/images/drink-icetea.jpg',
    category: 'drinks',
    rating: 4.4
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Chocolate Brownie',
    description: 'Issiq shokoladli brownie, muzqaymoq bilan',
    price: 22000,
    image: '/images/dessert-brownie.jpg',
    category: 'desserts',
    isPopular: true,
    rating: 4.9
  },
  {
    id: 'dessert-2',
    name: 'Apple Pie',
    description: 'Iliq olmali pirog, vanil sousi bilan',
    price: 18000,
    image: '/images/dessert-applepie.jpg',
    category: 'desserts',
    rating: 4.6
  },
  {
    id: 'dessert-3',
    name: 'Ice Cream Sundae',
    description: 'Uch xil muzqaymoq, shokolad va yong\'oq bilan',
    price: 25000,
    image: '/images/dessert-icecream.jpg',
    category: 'desserts',
    isNew: true,
    rating: 4.8
  },
  {
    id: 'dessert-4',
    name: 'Cheesecake',
    description: 'New York uslubidagi cheesecake',
    price: 28000,
    image: '/images/dessert-cheesecake.jpg',
    category: 'desserts',
    rating: 4.7
  },

  // Combo
  {
    id: 'combo-1',
    name: 'Burger Combo',
    description: 'Classic Burger + Fri kartoshka + Cola',
    price: 52000,
    image: '/images/combo-burger.jpg',
    category: 'combo',
    isPopular: true,
    rating: 4.8
  },
  {
    id: 'combo-2',
    name: 'Family Box',
    description: '2 Burger + 2 Pizza slice + 4 Wings + 2 Cola',
    price: 125000,
    image: '/images/combo-family.jpg',
    category: 'combo',
    rating: 4.9
  },
  {
    id: 'combo-3',
    name: 'Chicken Combo',
    description: '6 Wings + Nuggets + Fri + Cola',
    price: 68000,
    image: '/images/combo-chicken.jpg',
    category: 'combo',
    isNew: true,
    rating: 4.7
  },
  {
    id: 'combo-4',
    name: 'Kids Meal',
    description: 'Mini Burger + Nuggets (4) + Juice + O\'yinchoq',
    price: 38000,
    image: '/images/combo-kids.jpg',
    category: 'combo',
    rating: 4.6
  }
];

export const promotions: Promotion[] = [
  {
    id: 'promo-1',
    title: 'Hafta oxiri aksiyasi!',
    description: 'Barcha burgerlarga 20% chegirma. Faqat shanba va yakshanba kunlari!',
    image: '/images/promo-weekend.jpg',
    discount: '20%',
    validUntil: '2024-12-31'
  },
  {
    id: 'promo-2',
    title: 'Yangi Combo!',
    description: 'Family Box - butun oila uchun eng foydali tanlov. Buyurtma bering!',
    image: '/images/promo-family.jpg',
    discount: '30%',
    validUntil: '2024-12-25'
  },
  {
    id: 'promo-3',
    title: 'Bepul yetkazib berish',
    description: '100,000 so\'mdan yuqori buyurtmalarga bepul yetkazib berish!',
    image: '/images/promo-delivery.jpg',
    discount: 'FREE',
    validUntil: '2025-01-15'
  }
];

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter(product => product.category === categoryId);
};

export const getPopularProducts = (): Product[] => {
  return products.filter(product => product.isPopular);
};

export const getNewProducts = (): Product[] => {
  return products.filter(product => product.isNew);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const formatPrice = (price: number): string => {
  return price.toLocaleString('uz-UZ') + ' so\'m';
};
