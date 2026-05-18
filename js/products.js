/* ============================================
   GRACE HAVEN STUDIO LLC - Product Database
   ============================================ */

const PRODUCTS = [
  {
    id: 1,
    name: "Active Performance Training Set",
    category: "Training Sets",
    folder: "1",
    images: [
      "1/variant-image-1.jpeg",
      "1/variant-image-2.jpeg",
      "1/variant-image-3.jpeg",
      "1/variant-image-4.jpeg",
      "1/variant-image-5.jpeg",
      "1/variant-image-6.jpeg"
    ],
    colorNames: ["Charcoal Grey", "Steel Blue", "Slate Black", "Navy", "Olive", "Burgundy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    price: 49.99,
    oldPrice: 79.99,
    rating: 4.7,
    reviews: 128,
    description: "A versatile two-piece training set designed for active men who demand both comfort and performance. The breathable short-sleeve tee pairs seamlessly with lightweight shorts, making it an ideal choice for gym workouts, jogging, or relaxed weekend wear.",
    features: [
      "Quick-dry, moisture-wicking fabric",
      "4-way stretch for unrestricted movement",
      "Reinforced flatlock seams reduce chafing",
      "Soft, breathable mesh ventilation"
    ]
  },
  {
    id: 2,
    name: "Adventure Hooded Outdoor Jacket",
    category: "Outerwear",
    folder: "2",
    images: [
      "2/variant-image-1.jpeg",
      "2/variant-image-2.jpeg",
      "2/variant-image-3.jpeg",
      "2/variant-image-4.jpeg",
      "2/variant-image-5.jpeg"
    ],
    colorNames: ["Rust Brown", "Forest Khaki", "Slate", "Black", "Sand"],
    sizes: ["M", "L", "XL", "XXL"],
    price: 89.99,
    oldPrice: 129.99,
    rating: 4.8,
    reviews: 96,
    description: "Built for outdoor adventures and everyday city wear, this hooded jacket combines rugged utility with modern design. Multiple cargo-style pockets, an adjustable hood, and durable fabric make it the perfect layer for hiking, travel, or casual outings.",
    features: [
      "Water-resistant durable shell",
      "Adjustable drawstring hood",
      "Heavy-duty front zipper",
      "Multiple secure cargo pockets"
    ]
  },
  {
    id: 3,
    name: "Track & Field Lightweight Tank Set",
    category: "Running",
    folder: "3",
    images: [
      "3/variant-image-1.jpeg",
      "3/variant-image-2.jpeg",
      "3/variant-image-3.jpeg",
      "3/variant-image-4.jpeg",
      "3/variant-image-5.jpeg"
    ],
    colorNames: ["Aqua Mint", "Coral", "Royal Blue", "Lime", "Black"],
    sizes: ["S", "M", "L", "XL"],
    price: 39.99,
    oldPrice: 59.99,
    rating: 4.6,
    reviews: 74,
    description: "Engineered for speed and breathability, this lightweight tank-and-shorts set is the go-to choice for runners and track athletes. The dynamic color blocking and dot-matrix detailing add a modern edge while the fabric stays cool under pressure.",
    features: [
      "Ultra-lightweight cool mesh fabric",
      "Reflective race-day color blocking",
      "Elastic comfort waistband",
      "Sweat-wicking inner lining"
    ]
  },
  {
    id: 4,
    name: "Urban Casual Tee & Jogger Combo",
    category: "Casual Sportswear",
    folder: "4",
    images: [
      "4/variant-image-1.jpeg",
      "4/variant-image-2.jpeg"
    ],
    colorNames: ["Black & Mocha", "Navy & Stone"],
    sizes: ["M", "L", "XL", "XXL"],
    price: 54.99,
    oldPrice: 84.99,
    rating: 4.9,
    reviews: 152,
    description: "A premium two-tone tee and jogger set crafted for the modern man. The contrast trim collar adds a refined look while the soft-touch fabric ensures all-day comfort. Perfect for travel, lounging, or smart-casual outings.",
    features: [
      "Premium cotton-blend fabric",
      "Contrast crew-neck collar trim",
      "Drawstring tapered joggers",
      "Side pockets with reinforced stitching"
    ]
  },
  {
    id: 5,
    name: "Pro Hooded Tracksuit Set",
    category: "Tracksuits",
    folder: "5",
    images: [
      "5/variant-image-1.jpeg",
      "5/variant-image-2.jpeg",
      "5/variant-image-3.jpeg",
      "5/variant-image-4.jpeg",
      "5/variant-image-5.jpeg",
      "5/variant-image-6.jpeg",
      "5/variant-image-7.jpeg"
    ],
    colorNames: ["Sage Green", "Navy", "Charcoal", "Black", "Royal Blue", "Maroon", "Pearl Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    price: 79.99,
    oldPrice: 119.99,
    rating: 4.8,
    reviews: 211,
    description: "An iconic two-tone tracksuit that bridges sport and street style. The zip-up hoodie with contrast color paneling pairs with matching joggers, delivering an elevated athleisure look fit for training sessions or casual city days.",
    features: [
      "Color-block contrast paneling",
      "YKK heavy-duty front zipper",
      "Adjustable hood with flat drawstrings",
      "Tapered cuff joggers with side pockets"
    ]
  },
  {
    id: 6,
    name: "Gradient Jogging 2-Piece Set",
    category: "Jogging Sets",
    folder: "6",
    images: [
      "6/variant-image-1.jpeg",
      "6/variant-image-2.jpeg",
      "6/variant-image-3.jpeg",
      "6/variant-image-4.jpeg",
      "6/variant-image-5.jpeg",
      "6/variant-image-6.jpeg",
      "6/variant-image-7.jpeg",
      "6/variant-image-8.jpeg"
    ],
    colorNames: ["Emerald Fade", "Ocean Fade", "Ruby Fade", "Solar Fade", "Indigo Fade", "Charcoal Fade", "Sunset Fade", "Frost Fade"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    price: 44.99,
    oldPrice: 69.99,
    rating: 4.7,
    reviews: 187,
    description: "A bold gradient short-set built for jogging, training, or weekend hangouts. The smooth color transition adds a striking visual element while the quick-dry fabric keeps you cool and dry through every mile.",
    features: [
      "Smooth gradient sublimation print",
      "Quick-dry breathable mesh blend",
      "Elastic drawstring waistband",
      "Lightweight feel with full mobility"
    ]
  }
];

/* Helpers */
function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}
function formatCurrency(value) {
  return '$' + Number(value).toFixed(2);
}
