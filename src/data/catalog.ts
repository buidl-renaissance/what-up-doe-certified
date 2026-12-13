/**
 * Pieces published on whatupdoecertified.com.
 * Prices are the first listed variant price. Notes are the shop's product text with HTML removed.
 * Championship and FansEdge lines from the old theme are omitted.
 */

export type Piece = {
  title: string;
  handle: string;
  price: string;
  collection: 'Hoodies' | 'T-Shirts' | 'More';
  note: string;
  image: string;
  shopUrl: string;
};

export const PIECES: Piece[] = [
  {
    title: 'Certified ( Blue )',
    handle: 'certified-blue',
    price: '35',
    collection: 'T-Shirts',
    note: 'Signature logo for certified Whatupdoe. When you see the English D you know they\'re connected with Detroit.',
    image: '/products/certified-blue.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/certified-blue',
  },
  {
    title: 'Certified ( Orange )',
    handle: 'certified-orange',
    price: '35',
    collection: 'T-Shirts',
    note: 'Signature logo for certified Whatupdoe. When you see the English D you know they\'re connected with Detroit.',
    image: '/products/certified-orange.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/certified-orange',
  },
  {
    title: 'Detroit Certified',
    handle: 'detroit-certified',
    price: '30',
    collection: 'T-Shirts',
    note: 'Double sided Royal Black Tshirt',
    image: '/products/detroit-certified.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/detroit-certified',
  },
  {
    title: 'Classic',
    handle: 'original-ole-g',
    price: '35',
    collection: 'T-Shirts',
    note: 'Signature logo for Whatupdoe brand. The image was created to motivate as the image shows individuals looking at the stars.',
    image: '/products/original-ole-g.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/original-ole-g',
  },
  {
    title: 'Go Blue',
    handle: 'go-blue-1',
    price: '30',
    collection: 'T-Shirts',
    note: 'Michigan Go Blue',
    image: '/products/go-blue-1.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/go-blue-1',
  },
  {
    title: 'State Green',
    handle: 'state-green',
    price: '30',
    collection: 'T-Shirts',
    note: '',
    image: '/products/state-green.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/state-green',
  },
  {
    title: 'Sincerely Navy',
    handle: 'sincerely-navy',
    price: '30',
    collection: 'T-Shirts',
    note: 'What up doe facts',
    image: '/products/sincerely-navy.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/sincerely-navy',
  },
  {
    title: 'Sincerely Red',
    handle: 'sincerely-red',
    price: '30',
    collection: 'T-Shirts',
    note: 'What up doe facts',
    image: '/products/sincerely-red.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/sincerely-red',
  },
  {
    title: '313/DET Black & White',
    handle: '313-det-black-white',
    price: '30',
    collection: 'T-Shirts',
    note: 'Black & White',
    image: '/products/313-det-black-white.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/313-det-black-white',
  },
  {
    title: 'Motivation',
    handle: 'motivation',
    price: '30',
    collection: 'T-Shirts',
    note: 'Mentality is everything unisex',
    image: '/products/motivation.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/motivation',
  },
  {
    title: 'Ladies WUD  Tank Certified',
    handle: 'wud-certified',
    price: '20',
    collection: 'T-Shirts',
    note: 'Fitted WUD ladies tank blue and white',
    image: '/products/wud-certified.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/wud-certified',
  },
  {
    title: 'Det/313 embroidered sundress v neck',
    handle: 'det-313-embroidered-sundress-v-neck',
    price: '45',
    collection: 'More',
    note: '',
    image: '/products/det-313-embroidered-sundress-v-neck.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/det-313-embroidered-sundress-v-neck',
  },
  {
    title: 'Certified Navy Orange Hoodie',
    handle: 'certified-navy-orange-hoodie',
    price: '65',
    collection: 'Hoodies',
    note: 'Certified Navy Orange Hoodie',
    image: '/products/certified-navy-orange-hoodie.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/certified-navy-orange-hoodie',
  },
  {
    title: 'Gray and Honolulu Blue Hoodie',
    handle: 'gray-and-honolulu-blue-hoodie',
    price: '65',
    collection: 'Hoodies',
    note: 'WUD Gray and Honolulu Blue Hoodie',
    image: '/products/gray-and-honolulu-blue-hoodie.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/gray-and-honolulu-blue-hoodie',
  },
  {
    title: 'Yellow and Blue Hoodie',
    handle: 'yellow-and-blue-hoodie',
    price: '65',
    collection: 'Hoodies',
    note: 'Michigan themed hoodie',
    image: '/products/yellow-and-blue-hoodie.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/yellow-and-blue-hoodie',
  },
  {
    title: 'Black on Black WUD Hoodie',
    handle: 'untitled-nov27_11-44',
    price: '65',
    collection: 'Hoodies',
    note: 'Black on Black Certified Hoodie',
    image: '/products/untitled-nov27_11-44.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/untitled-nov27_11-44',
  },
  {
    title: 'Certified Blue White Hoodie',
    handle: 'certified-blue-white-hoodie',
    price: '65',
    collection: 'Hoodies',
    note: 'Blue and White',
    image: '/products/certified-blue-white-hoodie.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/certified-blue-white-hoodie',
  },
  {
    title: 'What Up Doe Multi Snow Hoodie',
    handle: 'certified-multi-snow-hoodie',
    price: '79',
    collection: 'Hoodies',
    note: 'Multi Snow',
    image: '/products/certified-multi-snow-hoodie.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/certified-multi-snow-hoodie',
  },
  {
    title: 'Blue and Orange Multi zip up Hoodie',
    handle: 'blue-and-orange-multi-zip-up',
    price: '79',
    collection: 'Hoodies',
    note: 'Navy Blue and Orange Zip up Hoodie',
    image: '/products/blue-and-orange-multi-zip-up.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/blue-and-orange-multi-zip-up',
  },
  {
    title: 'Pink And Gray Zip Up Hoodie',
    handle: 'pink-and-gray-zip-up',
    price: '79',
    collection: 'Hoodies',
    note: 'Pink and Gray Zip Up',
    image: '/products/pink-and-gray-zip-up.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/pink-and-gray-zip-up',
  },
  {
    title: 'Certified Blue and Orange Jersey',
    handle: 'certified-blue-and-orange-jersey',
    price: '39',
    collection: 'Hoodies',
    note: 'Blue and Orange',
    image: '/products/certified-blue-and-orange-jersey.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/certified-blue-and-orange-jersey',
  },
  {
    title: 'Certified by God PSALMS 23:4. Pre Order',
    handle: 'certified-by-god-psalms-23-4-pre-order',
    price: '35',
    collection: 'More',
    note: 'Psalms 23:4',
    image: '/products/certified-by-god-psalms-23-4-pre-order.jpg',
    shopUrl: 'https://whatupdoecertified.com/products/certified-by-god-psalms-23-4-pre-order',
  },
];

export const FEATURED_HANDLES = [
  'certified-blue',
  'certified-blue-and-orange-jersey',
  'certified-navy-orange-hoodie',
  'detroit-certified',
  'yellow-and-blue-hoodie',
  'det-313-embroidered-sundress-v-neck',
] as const;

export function featuredPieces(): Piece[] {
  return FEATURED_HANDLES.map((handle) => PIECES.find((piece) => piece.handle === handle)).filter(
    (piece): piece is Piece => Boolean(piece),
  );
}
