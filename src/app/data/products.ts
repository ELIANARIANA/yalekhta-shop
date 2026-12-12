import { Product } from '../models/product';

/**
 * The shop's products. Photos live in public/products/ (800×1000 WebP, made from the
 * originals in media-original/, which is not committed).
 * Names and descriptions describe what the photos show; the sister should check them.
 * Later this list moves to a headless CMS; only ProductService needs to change then.
 */
export const PRODUCTS: readonly Product[] = [
  {
    slug: 'yalekhta-assyrian-flag',
    category: 'yalekhta',
    name: {
      de: 'Yalekhta Assyrische Flagge',
      en: 'Yalekhta Assyrian Flag',
      ar: 'يالخثا العلم الآشوري',
    },
    description: {
      de: 'Weißer Satin mit der assyrischen Flagge und dem Lamassu-Symbol, eingefasst mit Spitze und gehäkelter Bordüre. Rundum funkelnde Pailletten in Blau, Rot und Weiß.',
      en: 'White satin with the Assyrian flag and the Lamassu emblem, framed with lace and a crocheted border. Sparkling blue, red and white sequins all around.',
      ar: 'ساتان أبيض مع العلم الآشوري ورمز اللاماسو، مزيّن بالدانتيل وحافة مشغولة بالكروشيه، مع ترتر لامع باللون الأزرق والأحمر والأبيض.',
    },
    price: null,
    images: ['/products/yalekhta-assyrian-flag.webp'],
    featured: true,
  },
  {
    slug: 'yalekhta-gold',
    category: 'yalekhta',
    name: { de: 'Yalekhta Gold', en: 'Yalekhta Gold', ar: 'يالخثا ذهبي' },
    description: {
      de: 'Zartes Organza in Elfenbein mit goldener Bordüre, Perlen und schimmernden goldenen Pailletten in zwei Reihen.',
      en: 'Delicate ivory organza with a golden border, pearls and two rows of shimmering gold sequins.',
      ar: 'أورجانزا عاجية ناعمة بحافة ذهبية ولؤلؤ وصفّين من الترتر الذهبي اللامع.',
    },
    price: null,
    images: ['/products/yalekhta-gold.webp'],
    featured: true,
  },
  {
    slug: 'kopalla-pearl-crown',
    category: 'kopalla',
    name: {
      de: 'Kopalla Perlen mit Krone',
      en: 'Kopalla Pearls with Crown',
      ar: 'كوبالا باللؤلؤ والتاج',
    },
    description: {
      de: 'Komplett mit weißen Perlen besetzt, mit goldener Krone, goldenen Ornamenten und Perlenquasten.',
      en: 'Fully covered in white pearls, topped with a golden crown, with golden ornaments and pearl tassels.',
      ar: 'مغطاة بالكامل باللؤلؤ الأبيض، يعلوها تاج ذهبي، مع زخارف ذهبية وشراشيب من اللؤلؤ.',
    },
    price: null,
    images: ['/products/kopalla-pearl-crown.webp'],
    featured: true,
  },
  {
    slug: 'yalekhta-white-pearls',
    category: 'yalekhta',
    name: {
      de: 'Yalekhta Weiß mit Perlen',
      en: 'Yalekhta White with Pearls',
      ar: 'يالخثا أبيض باللؤلؤ',
    },
    description: {
      de: 'Weißer Satin mit Spitzenkante, dichter Perlenbordüre und großen, irisierenden weißen Pailletten.',
      en: 'White satin with a lace edge, a dense pearl border and large iridescent white sequins.',
      ar: 'ساتان أبيض بحافة دانتيل وحافة كثيفة من اللؤلؤ وترتر أبيض كبير متلألئ.',
    },
    price: null,
    images: ['/products/yalekhta-white-pearls.webp'],
    featured: false,
  },
  {
    slug: 'yalekhta-ivory-pearls',
    category: 'yalekhta',
    name: {
      de: 'Yalekhta Elfenbein mit Perlenfransen',
      en: 'Yalekhta Ivory with Pearl Fringe',
      ar: 'يالخثا عاجي بشراشيب اللؤلؤ',
    },
    description: {
      de: 'Satin in Elfenbein mit Spitze und langen, handgeknüpften Perlenfransen.',
      en: 'Ivory satin with lace and long, hand-knotted pearl fringes.',
      ar: 'ساتان عاجي مع دانتيل وشراشيب طويلة من اللؤلؤ معقودة يدوياً.',
    },
    price: null,
    images: ['/products/yalekhta-ivory-pearls.webp'],
    featured: false,
  },
  {
    slug: 'yalekhta-personalized-name',
    category: 'yalekhta',
    name: {
      de: 'Yalekhta mit Namen',
      en: 'Yalekhta with Name',
      ar: 'يالخثا مع الاسم',
    },
    description: {
      de: 'Personalisiert: mit eingesticktem Namen deiner Wahl. Grauer Satin mit Spitze und drei Reihen weißer Herz-Pailletten.',
      en: 'Personalized: embroidered with the name of your choice. Grey satin with lace and three rows of white heart sequins.',
      ar: 'مخصّصة: مطرّزة بالاسم الذي تختاره. ساتان رمادي مع دانتيل وثلاثة صفوف من ترتر القلوب الأبيض.',
    },
    price: null,
    images: ['/products/yalekhta-personalized-name.webp'],
    featured: false,
  },
  {
    slug: 'yalekhta-rose-silver',
    category: 'yalekhta',
    name: {
      de: 'Yalekhta Rosé-Silber',
      en: 'Yalekhta Rose & Silver',
      ar: 'يالخثا وردي وفضي',
    },
    description: {
      de: 'Rosafarbener Satin mit silberner Perlenbordüre und holografischen Pailletten in Rosé und Silber.',
      en: 'Pink satin with a silver beaded border and holographic rose and silver sequins.',
      ar: 'ساتان وردي بحافة من الخرز الفضي وترتر هولوغرافي بالوردي والفضي.',
    },
    price: null,
    images: ['/products/yalekhta-rose-silver.webp'],
    featured: false,
  },
  {
    slug: 'yalekhta-white-leaves',
    category: 'yalekhta',
    name: {
      de: 'Yalekhta Weiß mit Blättern',
      en: 'Yalekhta White with Leaves',
      ar: 'يالخثا أبيض بالأوراق',
    },
    description: {
      de: 'Satin mit Spitzenkante und Reihen aus weißen Blatt- und Rund-Pailletten mit zartem Schimmer.',
      en: 'Satin with a lace edge and rows of white leaf and round sequins with a soft shimmer.',
      ar: 'ساتان بحافة دانتيل وصفوف من ترتر أبيض على شكل أوراق ودوائر بلمعة ناعمة.',
    },
    price: null,
    images: ['/products/yalekhta-white-leaves.webp'],
    featured: false,
  },
  {
    // TODO: confirm with the sister which category the bows belong to.
    slug: 'kliele-white-bows',
    category: 'kliele',
    name: {
      de: 'Weiße Schleifen mit Kreuz',
      en: 'White Bows with Cross',
      ar: 'فيونكات بيضاء مع صليب',
    },
    description: {
      de: 'Paar aus weißen Satinschleifen mit silbernem Kreuz, rotem Band und Spitzenblüten mit Perlen.',
      en: 'A pair of white satin bows with a silver cross, a red ribbon and lace flowers with pearls.',
      ar: 'زوج من الفيونكات الساتان البيضاء مع صليب فضي وشريط أحمر وزهور من الدانتيل باللؤلؤ.',
    },
    price: null,
    images: ['/products/kliele-white-bows.webp'],
    featured: false,
  },
];
