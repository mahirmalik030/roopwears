/**
 * ==========================================================================
 * ROOP WEARS — CENTRALIZED PRODUCT DATASET (products.js)
 * High-quality Pakistani boutique fashion products in PKR
 * Replace image URLs here anytime with your own brand photography.
 * ==========================================================================
 */

const ROOP_PRODUCTS = [
  {
    id: "rw-001",
    name: "The Everyday Linen Shirt",
    category: "Western Wear",
    subcategory: "Shirts",
    price: 3490,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Beige", hex: "#E4D5C7" },
      { name: "White", hex: "#FFFFFF" },
      { name: "Espresso", hex: "#292522" }
    ],
    images: [
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Tailored from pure organic flax linen, this relaxed-silhouette shirt is an everyday wardrobe staple. Features mother-of-pearl buttons, a softly structured collar, and fluid dropped shoulders for effortless chic.",
    material: "100% Pure Flax Linen",
    fit: "Relaxed tailored fit. True to size.",
    care: "Machine wash cold delicate or gentle hand wash. Steam lightly.",
    sku: "RW-WS-001",
    inStock: true,
    isNew: true,
    isBestSeller: true,
    isExclusive: false,
    isSale: false,
    rating: 4.8,
    reviewCount: 24,
    style: "Everyday",
    dateAdded: "2026-10-05"
  },
  {
    id: "rw-002",
    name: "Soft Tailored Linen Co-ord Set",
    category: "Co-ords",
    subcategory: "Co-ord Sets",
    price: 5890,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Warm Taupe", hex: "#C2B29F" },
      { name: "Ivory", hex: "#FAF8F4" }
    ],
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=900&q=80"
    ],
    description: "An effortlessly sophisticated matching two-piece set featuring a tunic top with side-slits and wide-leg trousers with an elasticated back waistband. Designed for student lifestyles and professional workdays.",
    material: "Premium Linen-Viscose Blend",
    fit: "True to size. Flowing silhouette.",
    care: "Dry clean or hand wash cold.",
    sku: "RW-CD-002",
    inStock: true,
    isNew: true,
    isBestSeller: true,
    isExclusive: false,
    isSale: false,
    rating: 4.9,
    reviewCount: 31,
    style: "Casual",
    dateAdded: "2026-10-08"
  },
  {
    id: "rw-003",
    name: "Minimalist Black Midi Dress",
    category: "Western Wear",
    subcategory: "Dresses",
    price: 4990,
    originalPrice: 6200,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Black", hex: "#1C1A18" },
      { name: "Burgundy", hex: "#8F2638" }
    ],
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Clean architectural lines define this Pinterest-favorite midi dress. Crafted from heavy matte crepe with a square neckline, subtle waist darting, and a back walking slit.",
    material: "Structured Matte Crepe",
    fit: "Fitted bodice with straight skirt.",
    care: "Dry clean recommended.",
    sku: "RW-WS-003",
    inStock: true,
    isNew: false,
    isBestSeller: true,
    isExclusive: false,
    isSale: true,
    rating: 4.7,
    reviewCount: 19,
    style: "Formal",
    dateAdded: "2026-09-15"
  },
  {
    id: "rw-004",
    name: "Classic High-Waist Wide-Leg Trousers",
    category: "Western Wear",
    subcategory: "Trousers",
    price: 3890,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Beige", hex: "#D6C7B2" },
      { name: "Black", hex: "#292522" },
      { name: "Olive", hex: "#5E6351" }
    ],
    images: [
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Tailored to flatter, these trousers feature deep front pleats, slant pockets, and a wide-leg cut that elongates the leg. Perfect for university lectures or office meetings.",
    material: "Poly-Rayon Suiting Twill",
    fit: "High waist with relaxed wide leg.",
    care: "Machine wash cold on gentle cycle.",
    sku: "RW-WS-004",
    inStock: true,
    isNew: true,
    isBestSeller: true,
    isExclusive: false,
    isSale: false,
    rating: 4.8,
    reviewCount: 42,
    style: "Everyday",
    dateAdded: "2026-10-02"
  },
  {
    id: "rw-005",
    name: "Raw Silk Embroidered Kurta",
    category: "Eastern Wear",
    subcategory: "Kurtis",
    price: 6490,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory Gold", hex: "#EFE8DA" },
      { name: "Teal", hex: "#2F5D62" }
    ],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80"
    ],
    description: "An elegant raw silk straight kurti adorned with delicate champagne tilla embroidery along the neckline and cuffs. Pair with raw silk cigarette pants or matching culottes.",
    material: "Pure 80gm Raw Silk",
    fit: "Straight cut traditional silhouette.",
    care: "Dry clean only.",
    sku: "RW-ES-005",
    inStock: true,
    isNew: true,
    isBestSeller: true,
    isExclusive: true,
    isSale: false,
    rating: 4.9,
    reviewCount: 18,
    style: "Formal",
    dateAdded: "2026-10-10"
  },
  {
    id: "rw-006",
    name: "Embroidered Luxury Lawn 3-Piece Suit",
    category: "Eastern Wear",
    subcategory: "Ready to Wear",
    price: 7990,
    originalPrice: 9500,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Dusty Rose", hex: "#D4A5A5" },
      { name: "Mint Sage", hex: "#C2D3C4" }
    ],
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Intricately embroidered premium pima lawn shirt accompanied by dyed cambric trousers and a lightweight digital-printed pure silk dupatta. A masterpiece of Pakistani summer luxury.",
    material: "Pima Lawn Shirt, Cambric Trouser, Pure Silk Dupatta",
    fit: "Relaxed regular fit.",
    care: "Hand wash gently with mild detergent.",
    sku: "RW-ES-006",
    inStock: true,
    isNew: false,
    isBestSeller: false,
    isExclusive: true,
    isSale: true,
    rating: 4.9,
    reviewCount: 15,
    style: "Party Wear",
    dateAdded: "2026-09-20"
  },
  {
    id: "rw-007",
    name: "The Everyday Structured Blazer",
    category: "Western Wear",
    subcategory: "Blazers",
    price: 7490,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Neutral Beige", hex: "#DFD3C3" },
      { name: "Espresso", hex: "#292522" }
    ],
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Sleek single-breasted blazer with sharp lapels, light shoulder pads, and jetted pockets. Designed with an intentional boyfriend cut that layers beautifully over shirts or basic tees.",
    material: "Premium Wool-Cotton Suiting Blend with Satin Lining",
    fit: "Tailored boyfriend fit.",
    care: "Dry clean only.",
    sku: "RW-WS-007",
    inStock: true,
    isNew: true,
    isBestSeller: false,
    isExclusive: false,
    isSale: false,
    rating: 4.8,
    reviewCount: 22,
    style: "Formal",
    dateAdded: "2026-10-04"
  },
  {
    id: "rw-008",
    name: "Terracotta Ribbed Knit Co-ord",
    category: "Co-ords",
    subcategory: "Co-ord Sets",
    price: 4890,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Terracotta", hex: "#C36B53" },
      { name: "Oatmeal", hex: "#E6DEC8" }
    ],
    images: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A cozy yet elevated ribbed knit co-ord set with a boxy crewneck top and matching flared knit trousers. Stretchy, breathable, and perfect for university casuals.",
    material: "Soft Ribbed Cotton-Modal Knit",
    fit: "Slightly oversized top, flexible stretch bottoms.",
    care: "Machine wash cold on gentle cycle, lay flat to dry.",
    sku: "RW-CD-008",
    inStock: true,
    isNew: false,
    isBestSeller: true,
    isExclusive: false,
    isSale: false,
    rating: 4.6,
    reviewCount: 28,
    style: "Casual",
    dateAdded: "2026-09-18"
  },
  {
    id: "rw-009",
    name: "Midnight Velvet Festive Tunic",
    category: "Eastern Wear",
    subcategory: "Ready to Wear",
    price: 8990,
    originalPrice: 11000,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Deep Navy", hex: "#1B2A4A" },
      { name: "Burgundy", hex: "#8F2638" }
    ],
    images: [
      "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Micro velvet tunic detailed with handcrafted antique zari and pearl work on the daaman and sleeve cuffs. Designed for winter weddings and evening dinners.",
    material: "9000 Micro Velvet",
    fit: "A-line silhouette with side slits.",
    care: "Specialist dry clean only.",
    sku: "RW-ES-009",
    inStock: true,
    isNew: true,
    isBestSeller: false,
    isExclusive: true,
    isSale: true,
    rating: 5.0,
    reviewCount: 9,
    style: "Party Wear",
    dateAdded: "2026-10-12"
  },
  {
    id: "rw-010",
    name: "The Neutral Layering Top",
    category: "Western Wear",
    subcategory: "Tops",
    price: 2290,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#FDFBF7" },
      { name: "Mocha", hex: "#8B7355" },
      { name: "Black", hex: "#292522" }
    ],
    images: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Ultra-soft modal blend mock-neck top engineered for effortless layering beneath blazers, co-ord shirts, and cardigans. Features a clean double-stitched hem and seamless collar.",
    material: "95% Cotton Modal, 5% Elastane",
    fit: "Body skimming fit.",
    care: "Gentle machine wash cold.",
    sku: "RW-WS-010",
    inStock: true,
    isNew: false,
    isBestSeller: true,
    isExclusive: false,
    isSale: false,
    rating: 4.8,
    reviewCount: 38,
    style: "Everyday",
    dateAdded: "2026-09-02"
  },
  {
    id: "rw-011",
    name: "Pinterest Satin Slip Midi Dress",
    category: "Western Wear",
    subcategory: "Dresses",
    price: 4490,
    originalPrice: 5500,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne Gold", hex: "#DFCFA6" },
      { name: "Emerald", hex: "#1C4937" }
    ],
    images: [
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Cut on the bias for a liquid drape that glides over curves. Features delicate spaghetti straps, cowl neckline, and a midi-length hem that transitions from day to evening.",
    material: "Heavy Weight Liquid Satin",
    fit: "Bias-cut silhouette.",
    care: "Hand wash cold inside out or dry clean.",
    sku: "RW-WS-011",
    inStock: true,
    isNew: false,
    isBestSeller: false,
    isExclusive: false,
    isSale: true,
    rating: 4.6,
    reviewCount: 14,
    style: "Party Wear",
    dateAdded: "2026-09-12"
  },
  {
    id: "rw-012",
    name: "Sage Green Summer Co-ord Set",
    category: "Co-ords",
    subcategory: "Co-ord Sets",
    price: 5290,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sage Green", hex: "#9EADA0" },
      { name: "Sand", hex: "#DDD3C1" }
    ],
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A breezy summer two-piece with a short-sleeved safari-inspired tunic and matching cropped straight trousers. Functional tortoiseshell buttons and deep pockets.",
    material: "Cotton-Linen Slub",
    fit: "Relaxed casual fit.",
    care: "Gentle machine wash cold.",
    sku: "RW-CD-012",
    inStock: true,
    isNew: true,
    isBestSeller: false,
    isExclusive: false,
    isSale: false,
    rating: 4.7,
    reviewCount: 11,
    style: "Everyday",
    dateAdded: "2026-10-06"
  },
  {
    id: "rw-013",
    name: "Custom Bespoke Tailored Suit",
    category: "Exclusive",
    subcategory: "Customized Outfits",
    price: 11500,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "Free Size"],
    colors: [
      { name: "Custom Preference", hex: "#B49A70" },
      { name: "Onyx Black", hex: "#1C1A18" },
      { name: "Ivory", hex: "#FAF8F4" }
    ],
    images: [
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Have a design in mind? Share your inspiration and measurements. Tailored specifically to your vision by master patternmakers at ROOP WEARS. DM us on Instagram or submit your inquiry online.",
    material: "Custom fabric of choice (Linen, Raw Silk, Satin, Wool)",
    fit: "Made to your exact measurements.",
    care: "Specialist care based on chosen fabric.",
    sku: "RW-EX-013",
    inStock: true,
    isNew: true,
    isBestSeller: false,
    isExclusive: true,
    isSale: false,
    rating: 5.0,
    reviewCount: 35,
    style: "Modest",
    dateAdded: "2026-10-14"
  },
  {
    id: "rw-014",
    name: "Classic Boxy Cotton Shirt",
    category: "Western Wear",
    subcategory: "Shirts",
    price: 2990,
    originalPrice: 3800,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Crisp White", hex: "#FFFFFF" },
      { name: "Powder Blue", hex: "#B9D1DC" }
    ],
    images: [
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Crisp poplin button-down featuring an oversized boxy silhouette, single chest pocket, and mother-of-pearl buttons. Pairs cleanly with tailored trousers or denim.",
    material: "100% Crisp Cotton Poplin",
    fit: "Oversized silhouette.",
    care: "Machine wash cold, iron warm.",
    sku: "RW-WS-014",
    inStock: true,
    isNew: false,
    isBestSeller: true,
    isExclusive: false,
    isSale: true,
    rating: 4.7,
    reviewCount: 20,
    style: "Everyday",
    dateAdded: "2026-09-08"
  },
  {
    id: "rw-015",
    name: "Lawn Unstitched 2-Piece Set",
    category: "Eastern Wear",
    subcategory: "Unstitched",
    price: 3690,
    originalPrice: null,
    sizes: ["Free Size"],
    colors: [
      { name: "Mustard Gold", hex: "#D4A342" },
      { name: "Charcoal", hex: "#3B3A36" }
    ],
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Digital printed unstitched lawn shirt (3.0m) paired with dyed cambric trousers fabric (2.5m). Includes embroidered organza neck patch and borders for stitching freedom.",
    material: "Pure Lawn & Cambric Cotton",
    fit: "Unstitched fabric.",
    care: "Soak in cold water before stitching.",
    sku: "RW-ES-015",
    inStock: true,
    isNew: false,
    isBestSeller: false,
    isExclusive: false,
    isSale: false,
    rating: 4.5,
    reviewCount: 16,
    style: "Everyday",
    dateAdded: "2026-09-10"
  },
  {
    id: "rw-016",
    name: "Relaxed Linen Lounge Set",
    category: "Co-ords",
    subcategory: "Co-ord Sets",
    price: 4990,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Natural Oatmeal", hex: "#DDD2BF" },
      { name: "Olive", hex: "#636854" }
    ],
    images: [
      "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Laid-back elegance in pure softened linen. Features a drop-shoulder buttoned shirt and relaxed pull-on shorts or cropped trousers with an adjustable drawstring waist.",
    material: "100% Washed Linen",
    fit: "Relaxed lounge fit.",
    care: "Gentle machine wash cold.",
    sku: "RW-CD-016",
    inStock: true,
    isNew: true,
    isBestSeller: false,
    isExclusive: false,
    isSale: false,
    rating: 4.8,
    reviewCount: 17,
    style: "Casual",
    dateAdded: "2026-10-09"
  }
];

// Helper Functions
function getAllProducts() {
  return ROOP_PRODUCTS;
}

function getProductById(id) {
  return ROOP_PRODUCTS.find(p => p.id === id) || ROOP_PRODUCTS[0];
}

function getFeaturedProducts(limit = 8) {
  return ROOP_PRODUCTS.slice(0, limit);
}

function getNewArrivals(limit = 8) {
  return ROOP_PRODUCTS.filter(p => p.isNew).slice(0, limit);
}

function getBestSellers(limit = 4) {
  return ROOP_PRODUCTS.filter(p => p.isBestSeller).slice(0, limit);
}

function getSaleProducts() {
  return ROOP_PRODUCTS.filter(p => p.isSale);
}

function getProductsByCategory(category) {
  if (!category || category === "All") return ROOP_PRODUCTS;
  return ROOP_PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

function formatPricePKR(amount) {
  return 'PKR ' + Number(amount).toLocaleString('en-PK');
}

/**
 * Render reusable HTML for a single product card
 */
function createProductCardHTML(p) {
  const isSale = p.isSale && p.originalPrice;

  let badgeHTML = '';
  if (p.isSale) {
    const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    badgeHTML += `<span class="badge badge-sale">${discount}% OFF</span>`;
  } else if (p.isExclusive) {
    badgeHTML += `<span class="badge badge-exclusive">EXCLUSIVE</span>`;
  } else if (p.isNew) {
    badgeHTML += `<span class="badge badge-new">NEW</span>`;
  }

  const secondaryImg = p.images[1] ? p.images[1] : p.images[0];
  const swatchDots = p.colors.map(c => 
    `<span class="color-swatch-dot" style="background-color: ${c.hex};" title="${c.name}"></span>`
  ).join('');

  return `
    <article class="product-card" data-id="${p.id}" data-category="${p.category}" data-price="${p.price}">
      <div class="product-media">
        <div class="product-badge-wrap">
          ${badgeHTML}
        </div>
        <a href="product.html?id=${p.id}" class="product-link">
          <img src="${p.images[0]}" alt="${p.name} - ROOP WEARS" class="product-img" loading="lazy">
          <img src="${secondaryImg}" alt="${p.name} detail view" class="product-img-secondary" loading="lazy">
        </a>
        <button class="card-quick-view-btn" onclick="openQuickView('${p.id}', event)">
          Quick View
        </button>
      </div>
      <div class="product-info">
        <span class="product-category-tag">${p.category} &bull; ${p.subcategory}</span>
        <h3 class="product-title">
          <a href="product.html?id=${p.id}">${p.name}</a>
        </h3>
        <div class="product-price-row">
          <span class="product-price ${isSale ? 'sale-price' : ''}">${formatPricePKR(p.price)}</span>
          ${isSale ? `<span class="product-price-orig">${formatPricePKR(p.originalPrice)}</span>` : ''}
        </div>
        <div class="product-swatches">
          ${swatchDots}
        </div>
      </div>
    </article>
  `;
}
