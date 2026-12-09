import { withBasePath } from '@/lib/site-config';
export interface SyrupProduct {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Brochure (page 3.pdf) confirms 750 ml professional pack */
  confirmedPackSize: '750 ml';
  /** Other pack sizes seen in legacy code remain unconfirmed */
  unconfirmedPackSizesFlagged: string[];
  flavourNotes: string[];
  /** Retained from source; flagged until per-product labels are confirmed */
  sourceIngredientsFlagged: string;
  color: string;
  /** Legacy square ingredient visuals (10 present, 11 null) */
  image: string | null;
  /** 750 ml bottle photography (15 present, 6 awaiting bottle photos) */
  bottleImage: string | null;
}

export const SYRUP_PRODUCTS: SyrupProduct[] = [
  {
    id: 1,
    slug: 'jamun-syrup',
    name: 'Jamun Syrup',
    tagline: 'Rich · Fruity · Authentic',
    description:
      'Omega Jamun Syrup captures the deep, complex sweetness of the Indian blackberry. Its rich, fruity profile with authentic jamun character adds a distinctly Indian dimension to cocktails and mocktails. The naturally deep purple hue makes it a visual showstopper behind any bar.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Rich', 'Fruity', 'Authentic'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#4a1259',
    image: withBasePath('/images/products/bottles-transparent/jamun.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/jamun.png'),
  },
  {
    id: 2,
    slug: 'limoncello-syrup',
    name: 'Limoncello Syrup',
    tagline: 'Zesty · Citrus · Refreshing',
    description:
      'Inspired by the Italian classic, Omega Limoncello Syrup delivers a bright, zesty burst of sun-ripened lemons. Its refreshing citrus profile makes it an essential ingredient for spritz cocktails, lemon drops, and Mediterranean-inspired mocktails.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Zesty', 'Citrus', 'Refreshing'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#f5c518',
    image: withBasePath('/images/products/bottles-transparent/limoncello.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/limoncello.png'),
  },
  {
    id: 3,
    slug: 'triple-sec-syrup',
    name: 'Triple Sec Syrup',
    tagline: 'Citrus · Orange · Bright',
    description:
      "Omega Triple Sec Syrup brings the bright, bold essence of sun-kissed oranges. With its clean citrus character, it's the backbone of margaritas, cosmopolitans, and countless classic cocktails. A non-alcoholic way to get that essential orange liqueur flavour.",
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Citrus', 'Orange', 'Bright'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#ff8c00',
    image: withBasePath('/images/products/bottles-transparent/triple-sec.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/triple-sec.png'),
  },
  {
    id: 4,
    slug: 'guava-chilli-syrup',
    name: 'Guava Chilli Syrup',
    tagline: 'Sweet · Spicy · Tropical',
    description:
      'A daring fusion of tropical guava sweetness and a measured chilli heat. Omega Guava Chilli Syrup balances fruity and fiery notes to create an exciting flavour profile that elevates margaritas, mojitos, and craft mocktails with a distinctly bold twist.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Sweet', 'Spicy', 'Tropical'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Chilli Extract, Permitted Class II Preservative (INS 202).',
    color: '#e85d3a',
    image: withBasePath('/images/products/bottles-transparent/guava-chilli.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/guava-chilli.png'),
  },
  {
    id: 5,
    slug: 'paloma-grapefruit-syrup',
    name: 'Paloma (Grapefruit) Syrup',
    tagline: 'Citrus · Tangy · Vibrant',
    description:
      'Named after the beloved Mexican cocktail, Omega Paloma Syrup captures the tangy, bittersweet character of ruby grapefruit. Its vibrant citrus profile is purpose-built for paloma cocktails, greyhounds, and refreshing grapefruit spritzers.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Citrus', 'Tangy', 'Vibrant'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#ff6b6b',
    image: withBasePath('/images/products/bottles-transparent/paloma-grapefruit.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/paloma-grapefruit.png'),
  },
  {
    id: 6,
    slug: 'cucumber-syrup',
    name: 'Cucumber Syrup',
    tagline: 'Cool · Crisp · Clean',
    description:
      "Omega Cucumber Syrup delivers the essence of garden-fresh cucumbers — cool, crisp, and impossibly clean. It brings a spa-like freshness to gin cocktails, vodka tonics, and summer mocktails. A bartender's secret for elegant, refreshing serves.",
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Cool', 'Crisp', 'Clean'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#6db56d',
    image: withBasePath('/images/products/bottles-transparent/cucumber.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/cucumber.png'),
  },
  {
    id: 7,
    slug: 'green-apple-syrup',
    name: 'Green Apple Syrup',
    tagline: 'Crisp · Sweet · Refreshing',
    description:
      'Omega Green Apple Syrup captures the tart, crisp bite of Granny Smith apples balanced with natural sweetness. Its bright, refreshing character makes it ideal for appletinis, sour cocktails, and vibrant green mocktails that look as good as they taste.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Crisp', 'Sweet', 'Refreshing'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#7cb342',
    image: withBasePath('/images/products/bottles-transparent/green-apple.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/green-apple.png'),
  },
  {
    id: 8,
    slug: 'raspberry-syrup',
    name: 'Raspberry Syrup',
    tagline: 'Bold · Berry · Exquisite',
    description:
      'Omega Raspberry Syrup delivers the bold, tangy-sweet intensity of ripe raspberries. Its deep berry character and jewel-toned colour make it an exquisite addition to clover clubs, brambles, and berry-forward mocktails that demand sophistication.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Bold', 'Berry', 'Exquisite'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#c2185b',
    image: withBasePath('/images/products/bottles-transparent/raspberry.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/raspberry.png'),
  },
  {
    id: 9,
    slug: 'strawberry-syrup',
    name: 'Strawberry Syrup',
    tagline: 'Sweet · Juicy · Classic',
    description:
      "The timeless appeal of sun-ripened strawberries in every drop. Omega Strawberry Syrup brings a sweet, juicy, and universally loved flavour that's essential for daiquiris, milkshakes, and classic strawberry lemonades behind every well-stocked bar.",
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Sweet', 'Juicy', 'Classic'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#e53935',
    image: withBasePath('/images/products/bottles-transparent/strawberry.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/strawberry.png'),
  },
  {
    id: 10,
    slug: 'pineapple-syrup',
    name: 'Pineapple Syrup',
    tagline: 'Tropical · Juicy · Sweet',
    description:
      'Omega Pineapple Syrup embodies the lush, tropical sweetness of golden pineapples. Its juicy, sunlit character is the backbone of piña coladas, tiki cocktails, and tropical punches that transport you to island paradise with every sip.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Tropical', 'Juicy', 'Sweet'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#f9a825',
    image: withBasePath('/images/products/bottles-transparent/pineapple.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/pineapple.png'),
  },
  {
    id: 11,
    slug: 'cherry-syrup',
    name: 'Cherry Syrup',
    tagline: 'Bold · Rich · Smooth',
    description:
      "Omega Cherry Syrup captures the luscious depth of dark, ripe cherries. Its bold, rich flavour with a smooth finish makes it perfect for cherry sours, Singapore slings, and old fashioned variations that celebrate the cherry's complex sweetness.",
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Bold', 'Rich', 'Smooth'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#b71c1c',
    image: withBasePath('/images/products/bottles-transparent/cherry.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/cherry.png'),
  },
  {
    id: 12,
    slug: 'blue-curacao-syrup',
    name: 'Blue Curaçao Syrup',
    tagline: 'Vibrant · Citrus · Colourful',
    description:
      'Omega Blue Curaçao Syrup delivers the distinctive orange-citrus flavour of classic curaçao with its iconic electric blue hue. This vibrant syrup transforms any cocktail into a visual spectacle — essential for blue lagoons, blue margaritas, and showstopper mocktails.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Vibrant', 'Citrus', 'Colourful'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Colour (INS 133), Permitted Class II Preservative (INS 202).',
    color: '#1565c0',
    image: withBasePath('/images/products/bottles-transparent/blue-curacao.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/blue-curacao.png'),
  },
  {
    id: 13,
    slug: 'pandan-syrup',
    name: 'Pandan Syrup',
    tagline: 'Aromatic · Floral · Unique',
    description:
      'Omega Pandan Syrup brings the enchanting, vanilla-like aroma of Southeast Asian pandan leaves to your cocktail repertoire. Its unique floral-sweet character adds an exotic twist to gin cocktails, tropical serves, and craft mocktails with an unforgettable fragrance.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Aromatic', 'Floral', 'Unique'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Pandan Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#2e7d32',
    image: withBasePath('/images/products/bottles-transparent/pandan.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/pandan.png'),
  },
  {
    id: 14,
    slug: 'grenadine-syrup',
    name: 'Grenadine Syrup',
    tagline: 'Sweet · Tangy · Rich',
    description:
      'A bartending essential reimagined. Omega Grenadine Syrup offers a richly sweet, subtly tangy pomegranate flavour with a deep ruby colour. From tequila sunrises to Shirley Temples, this versatile syrup is the foundation of countless classic serves worldwide.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Sweet', 'Tangy', 'Rich'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#d32f2f',
    image: withBasePath('/images/products/bottles-transparent/grenadine.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/grenadine.png'),
  },
  {
    id: 15,
    slug: 'litchi-syrup',
    name: 'Litchi Syrup',
    tagline: 'Sweet · Floral · Delicate',
    description:
      'Omega Litchi Syrup distils the delicate, floral sweetness of fresh lychees into a premium cocktail ingredient. Its elegant perfumed character elevates martinis, gin cocktails, and champagne-based serves with a touch of Asian-inspired sophistication.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Sweet', 'Floral', 'Delicate'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#e8a0bf',
    image: withBasePath('/images/products/bottles-transparent/litchi.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/litchi.png'),
  },
  {
    id: 16,
    slug: 'irish-cream-syrup',
    name: 'Irish Cream Syrup',
    tagline: 'Creamy · Smooth · Indulgent',
    description:
      'Omega Irish Cream Syrup recreates the luxurious, creamy richness of the beloved Irish liqueur without the alcohol. Its smooth, indulgent character of cream, chocolate, and coffee notes makes it perfect for espresso martinis, creamy cocktails, and dessert mocktails.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Creamy', 'Smooth', 'Indulgent'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Flavour, Cream Powder, Citric Acid (INS 330), Permitted Class II Preservative (INS 202).',
    color: '#795548',
    image: withBasePath('/images/products/bottles-transparent/irish-cream.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/irish-cream.png'),
  },
  {
    id: 17,
    slug: 'watermelon-syrup',
    name: 'Watermelon Syrup',
    tagline: 'Juicy · Fresh · Hydrating',
    description:
      'Omega Watermelon Syrup captures the quintessential taste of summer — juicy, fresh, and naturally hydrating. Its light, refreshing watermelon character shines in vodka cocktails, frozen margaritas, and refreshing summer mocktails that beat the heat.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Juicy', 'Fresh', 'Hydrating'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#ef5350',
    image: withBasePath('/images/products/bottles-transparent/watermelon.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/watermelon.png'),
  },
  {
    id: 18,
    slug: 'peach-syrup',
    name: 'Peach Syrup',
    tagline: 'Sweet · Soft · Velvety',
    description:
      "Omega Peach Syrup delivers the soft, velvety sweetness of perfectly ripe peaches. Its gentle, aromatic character brings elegance to bellinis, peach margaritas, and iced tea cocktails with a lush fruitiness that's simply irresistible.",
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Sweet', 'Soft', 'Velvety'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#ffab91',
    image: withBasePath('/images/products/bottles-transparent/peach.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/peach.png'),
  },
  {
    id: 19,
    slug: 'cinnamon-syrup',
    name: 'Cinnamon Syrup',
    tagline: 'Warm · Spicy · Aromatic',
    description:
      'Omega Cinnamon Syrup infuses the warm, aromatic spice of premium Ceylon cinnamon into a versatile cocktail ingredient. Its comforting warmth and subtle sweetness make it indispensable for old fashioneds, hot toddies, and spiced winter cocktails.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Warm', 'Spicy', 'Aromatic'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Cinnamon Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#a1887f',
    image: withBasePath('/images/products/bottles-transparent/cinnamon.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/cinnamon.png'),
  },
  {
    id: 20,
    slug: 'green-melon-syrup',
    name: 'Green Melon Syrup',
    tagline: 'Melon · Fruity · Sweet',
    description:
      'Omega Green Melon Syrup captures the sweet, refreshing essence of honeydew melon. Its light, fruity character with a candy-like sweetness is perfect for midori-style cocktails, melon balls, and vibrant green serves that pop with colour and flavour.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Melon', 'Fruity', 'Sweet'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Fruit Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#66bb6a',
    image: withBasePath('/images/products/bottles-transparent/green-melon.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/green-melon.png'),
  },
  {
    id: 21,
    slug: 'coconut-syrup',
    name: 'Coconut Syrup',
    tagline: 'Creamy · Tropical · Smooth',
    description:
      'Omega Coconut Syrup brings the creamy, tropical richness of fresh coconut to every pour. Its smooth, velvety character with authentic coconut flavour is the heart of piña coladas, tropical mojitos, and island-inspired mocktails that taste like paradise.',
    confirmedPackSize: '750 ml',
    unconfirmedPackSizesFlagged: ['1 Ltr', '3 Ltr'],
    flavourNotes: ['Creamy', 'Tropical', 'Smooth'],
    sourceIngredientsFlagged:
      'Sugar, Water, Natural Coconut Extract, Citric Acid (INS 330), Natural Flavour, Permitted Class II Preservative (INS 202).',
    color: '#8d6e63',
    image: withBasePath('/images/products/bottles-transparent/coconut.png'),
    bottleImage: withBasePath('/images/products/bottles-transparent/coconut.png'),
  },
];
