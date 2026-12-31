/* Catalog data and lightweight inline SVG product illustrations (no external assets required). */

const CATEGORIES = ['All', 'Electronics', 'Apparel', 'Home', 'Accessories'];

const ART = {
  headphones: (c, d) => `
    <path d="M78 140v-18a72 72 0 0 1 144 0v18" fill="none" stroke="${d}" stroke-width="14" stroke-linecap="round"/>
    <rect x="62" y="126" width="38" height="70" rx="18" fill="${c}"/>
    <rect x="200" y="126" width="38" height="70" rx="18" fill="${c}"/>
    <rect x="94" y="140" width="12" height="42" rx="6" fill="${d}"/>
    <rect x="194" y="140" width="12" height="42" rx="6" fill="${d}"/>
    <circle cx="81" cy="161" r="7" fill="${d}" opacity=".35"/>
    <circle cx="219" cy="161" r="7" fill="${d}" opacity=".35"/>`,
  watch: (c, d) => `
    <rect x="124" y="28" width="52" height="60" rx="10" fill="${d}"/>
    <rect x="124" y="152" width="52" height="60" rx="10" fill="${d}"/>
    <rect x="102" y="78" width="96" height="88" rx="24" fill="${c}"/>
    <rect x="114" y="90" width="72" height="64" rx="16" fill="#f8f7f4"/>
    <circle cx="150" cy="122" r="22" fill="none" stroke="${d}" stroke-width="3"/>
    <path d="M150 122V108M150 122l11 6" stroke="${d}" stroke-width="3" stroke-linecap="round"/>
    <rect x="198" y="108" width="8" height="20" rx="4" fill="${d}"/>`,
  keyboard: (c, d) => `
    <rect x="42" y="76" width="216" height="96" rx="14" fill="${d}"/>
    <rect x="50" y="84" width="200" height="80" rx="10" fill="${c}"/>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(col =>
      `<rect x="${58 + col * 19}" y="${92 + r * 17}" width="15" height="13" rx="3" fill="${(r === 3 && col > 2 && col < 7) ? d : '#f8f7f4'}" opacity="${(r === 3 && col > 2 && col < 7) ? '.85' : '.92'}"/>`
    ).join('')).join('')}`,
  lamp: (c, d) => `
    <path d="M104 96 150 38l46 58Z" fill="${c}"/>
    <ellipse cx="150" cy="96" rx="46" ry="9" fill="${d}"/>
    <rect x="146" y="96" width="8" height="94" rx="4" fill="${d}"/>
    <ellipse cx="150" cy="192" rx="44" ry="10" fill="${c}"/>
    <path d="M150 104 L150 190" stroke="${d}" stroke-width="2" opacity=".4"/>
    <circle cx="150" cy="112" r="34" fill="#f6d88b" opacity=".18"/>`,
  mug: (c, d) => `
    <path d="M196 96h20a24 24 0 0 1 0 48h-20" fill="none" stroke="${d}" stroke-width="12"/>
    <rect x="92" y="80" width="108" height="112" rx="16" fill="${c}"/>
    <ellipse cx="146" cy="82" rx="54" ry="12" fill="${d}"/>
    <ellipse cx="146" cy="82" rx="44" ry="8" fill="#4a3728"/>
    <rect x="110" y="112" width="72" height="44" rx="8" fill="#f8f7f4" opacity=".35"/>`,
  chair: (c, d) => `
    <path d="M96 52c0-12 10-22 22-22h64c12 0 22 10 22 22v76H96Z" fill="${c}"/>
    <rect x="88" y="124" width="124" height="24" rx="12" fill="${d}"/>
    <path d="M104 148 92 204M196 148l12 56M104 148l-12 56M196 148l-12 56" stroke="${d}" stroke-width="8" stroke-linecap="round"/>
    <path d="M120 70h60M120 90h60" stroke="#f8f7f4" stroke-width="3" opacity=".45" stroke-linecap="round"/>`,
  sneaker: (c, d) => `
    <path d="M56 152c10-38 34-64 56-64 14 0 18 20 34 28 16 8 44 12 66 22 14 6 22 16 22 28H56Z" fill="${c}"/>
    <path d="M52 166h188c0 12-8 18-20 18H72c-14 0-20-6-20-18Z" fill="#f8f7f4" stroke="${d}" stroke-width="3"/>
    <path d="M112 104l22 24M126 96l22 24M140 90l22 24" stroke="#f8f7f4" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 150c40 8 96 8 164 12" stroke="${d}" stroke-width="4" fill="none" opacity=".7"/>`,
  backpack: (c, d) => `
    <path d="M122 62V48a28 28 0 0 1 56 0v14" fill="none" stroke="${d}" stroke-width="10"/>
    <rect x="86" y="60" width="128" height="136" rx="30" fill="${c}"/>
    <path d="M86 128h128v40a28 28 0 0 1-28 28H114a28 28 0 0 1-28-28Z" fill="${d}" opacity=".35"/>
    <rect x="108" y="132" width="84" height="46" rx="12" fill="${d}"/>
    <path d="M122 145h56M122 158h40" stroke="#f8f7f4" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
  jacket: (c, d) => `
    <path d="M118 44l32 14 32-14 42 24-18 46-18-8v100H112V106l-18 8-18-46Z" fill="${c}"/>
    <path d="M150 58v128" stroke="${d}" stroke-width="4"/>
    <path d="M118 44l32 14 32-14" fill="none" stroke="${d}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="126" y="126" width="18" height="24" rx="4" fill="${d}" opacity=".55"/>
    <rect x="156" y="126" width="18" height="24" rx="4" fill="${d}" opacity=".55"/>`,
  sunglasses: (c, d) => `
    <path d="M52 108h196" stroke="${d}" stroke-width="8" stroke-linecap="round"/>
    <rect x="64" y="100" width="76" height="54" rx="20" fill="${c}" stroke="${d}" stroke-width="6"/>
    <rect x="160" y="100" width="76" height="54" rx="20" fill="${c}" stroke="${d}" stroke-width="6"/>
    <path d="M140 116c6-6 14-6 20 0" fill="none" stroke="${d}" stroke-width="6"/>
    <path d="M78 112l24 32M174 112l24 32" stroke="#f8f7f4" stroke-width="5" opacity=".45" stroke-linecap="round"/>`,
  speaker: (c, d) => `
    <rect x="102" y="42" width="96" height="160" rx="24" fill="${c}"/>
    <circle cx="150" cy="94" r="24" fill="${d}"/>
    <circle cx="150" cy="94" r="11" fill="#f8f7f4" opacity=".8"/>
    <circle cx="150" cy="158" r="34" fill="${d}"/>
    <circle cx="150" cy="158" r="15" fill="#f8f7f4" opacity=".8"/>
    <rect x="132" y="48" width="36" height="5" rx="2" fill="#f8f7f4" opacity=".5"/>`,
  camera: (c, d) => `
    <path d="M100 78l12-18h56l12 18" fill="${d}"/>
    <rect x="60" y="76" width="180" height="116" rx="18" fill="${c}"/>
    <rect x="72" y="88" width="156" height="92" rx="12" fill="${d}" opacity=".35"/>
    <circle cx="150" cy="134" r="40" fill="${d}"/>
    <circle cx="150" cy="134" r="28" fill="#2c2a29"/>
    <circle cx="150" cy="134" r="14" fill="${c}" opacity=".65"/>
    <circle cx="210" cy="100" r="6" fill="#f8f7f4"/>`
};

const PRODUCTS = [
  {
    id: 'p1', name: 'Aurora Wireless Headphones', category: 'Electronics',
    price: 149, rating: 4.8, reviews: 214, badge: 'Bestseller', art: 'headphones',
    color: '#3f5f8a', accent: '#243b58', bg: '#e8eef6',
    description: 'Over-ear headphones with adaptive noise cancellation, plush memory-foam cushions, and 40 hours of battery life.',
    specs: ['Adaptive ANC', '40h battery', 'USB-C fast charge', 'Bluetooth 5.3']
  },
  {
    id: 'p2', name: 'Fieldwatch Minimal', category: 'Accessories',
    price: 118, rating: 4.7, reviews: 132, badge: 'New', art: 'watch',
    color: '#3d6b5e', accent: '#23483f', bg: '#e6f0ec',
    description: 'A clean everyday timepiece with a brushed stainless case, sapphire crystal, and a soft vegan leather strap.',
    specs: ['38mm case', 'Sapphire crystal', '5 ATM water resistant', 'Japanese quartz']
  },
  {
    id: 'p3', name: 'Tactile 75 Mechanical Keyboard', category: 'Electronics',
    price: 129, rating: 4.9, reviews: 89, badge: null, art: 'keyboard',
    color: '#7b6a9c', accent: '#4f416f', bg: '#efecf6',
    description: 'Compact hot-swappable mechanical keyboard with warm tactile switches, aluminum frame, and wireless connectivity.',
    specs: ['75% layout', 'Hot-swappable', 'Tri-mode wireless', 'PBT keycaps']
  },
  {
    id: 'p4', name: 'Halo Desk Lamp', category: 'Home',
    price: 84, rating: 4.6, reviews: 76, badge: null, art: 'lamp',
    color: '#d08a4b', accent: '#9a5d29', bg: '#f8eee2',
    description: 'Sculptural matte-metal desk lamp with a dimmable warm-to-cool LED and touch controls on the base.',
    specs: ['2700K–5000K', 'Stepless dimming', 'Touch control', 'Powder-coated steel']
  },
  {
    id: 'p5', name: 'Stoneware Morning Mug', category: 'Home',
    price: 28, rating: 4.8, reviews: 188, badge: 'Bestseller', art: 'mug',
    color: '#b96b5b', accent: '#8c4739', bg: '#f7ebe8',
    description: 'Hand-finished ceramic mug with a comfortable curved handle and a satin glaze that feels good in your hands.',
    specs: ['12 oz capacity', 'Dishwasher safe', 'Microwave safe', 'Hand-glazed']
  },
  {
    id: 'p6', name: 'Lounge Shell Chair', category: 'Home',
    price: 249, rating: 4.5, reviews: 54, badge: null, art: 'chair',
    color: '#6e8b73', accent: '#49634f', bg: '#eaf1eb',
    description: 'A lightweight accent chair with a molded curved back, solid ash legs, and a woven linen-blend seat.',
    specs: ['Solid ash frame', 'Linen blend', '280 lb capacity', 'Easy assembly']
  },
  {
    id: 'p7', name: 'Trail Runner Sneakers', category: 'Apparel',
    price: 112, rating: 4.7, reviews: 167, badge: 'New', art: 'sneaker',
    color: '#4b7b9c', accent: '#2d5673', bg: '#e7f0f6',
    description: 'Versatile everyday sneakers with a responsive foam midsole, breathable knit upper, and grippy rubber outsole.',
    specs: ['Recycled knit upper', 'Responsive foam', 'Rubber outsole', 'True to size']
  },
  {
    id: 'p8', name: 'Commuter Daypack', category: 'Accessories',
    price: 96, rating: 4.8, reviews: 143, badge: null, art: 'backpack',
    color: '#6b6258', accent: '#474039', bg: '#f0eee9',
    description: 'Weather-resistant 20L backpack with a padded 16" laptop sleeve, hidden passport pocket, and recycled shell.',
    specs: ['20L capacity', '16" laptop sleeve', 'Water-resistant', 'Recycled nylon']
  },
  {
    id: 'p9', name: 'Merino Overshirt', category: 'Apparel',
    price: 138, rating: 4.6, reviews: 97, badge: null, art: 'jacket',
    color: '#a86245', accent: '#7a432d', bg: '#f6ece5',
    description: 'A softly structured overshirt knitted from merino wool blend — warm enough for layers, light enough for indoors.',
    specs: ['80% merino wool', 'Relaxed fit', 'Corozo buttons', 'Machine wash cold']
  },
  {
    id: 'p10', name: 'Solstice Sunglasses', category: 'Accessories',
    price: 68, rating: 4.4, reviews: 61, badge: null, art: 'sunglasses',
    color: '#3f4d6b', accent: '#273350', bg: '#e9ecf3',
    description: 'Lightweight acetate-frame sunglasses with polarized UV400 lenses and a timeless rounded silhouette.',
    specs: ['Polarized UV400', 'Italian acetate', 'Includes hard case', 'Unisex fit']
  },
  {
    id: 'p11', name: 'Pulse Portable Speaker', category: 'Electronics',
    price: 89, rating: 4.7, reviews: 121, badge: 'Sale', oldPrice: 109, art: 'speaker',
    color: '#c06e7b', accent: '#8f4854', bg: '#f7eaed',
    description: 'Pocket-sized Bluetooth speaker with surprisingly full bass, IPX7 water resistance, and 18 hours of playtime.',
    specs: ['IPX7 waterproof', '18h playtime', 'Pair stereo', 'USB-C']
  },
  {
    id: 'p12', name: 'Frame Compact Camera', category: 'Electronics',
    price: 329, rating: 4.9, reviews: 42, badge: 'New', art: 'camera',
    color: '#555e68', accent: '#343b43', bg: '#eaedf0',
    description: 'A pocketable 24MP digital camera with a fixed 35mm-equivalent lens, tactile dials, and effortless wireless sharing.',
    specs: ['24MP sensor', '35mm equiv. f/2', 'RAW + JPEG', 'Wi-Fi transfer']
  }
];

function productImage(product) {
  const draw = ART[product.art] || ART.mug;
  return `<svg class="product-svg" viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${product.name}">
    <rect width="300" height="240" fill="${product.bg}"/>
    <circle cx="246" cy="44" r="52" fill="#ffffff" opacity=".35"/>
    ${draw(product.color, product.accent)}
  </svg>`;
}
