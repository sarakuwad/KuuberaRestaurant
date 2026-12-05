/**
 * ============================================================================
 * KUUBERA PURE VEG — OWNER EDITABLE INSTAGRAM & RESTAURANT GALLERY
 * ============================================================================
 * Official Instagram: @_kuubera_ (https://www.instagram.com/_kuubera_/)
 *
 * Instructions for Restaurant Owner:
 * To replace any gallery placeholder with your original photograph from
 * @_kuubera_ or your camera:
 * 1. Save your WebP/JPG photo inside `assets/images/gallery/`
 * 2. Update `imageUrl: "assets/images/gallery/your-photo.webp"` below
 * 3. Or use the interactive "Owner Admin Mode" in the website footer!
 * ============================================================================
 */

window.KUUBERA_GALLERY_CATEGORIES = [
  "All",
  "Kuubera Lawns",
  "Restaurant Interiors",
  "Exterior & Entrance",
  "Food Photographs",
  "Family Dining",
  "Ambience & Views",
  "Food Preparation"
];

window.KUUBERA_GALLERY_ITEMS = [
  {
    id: "gal-lawns",
    title: "Kuubera Lawns — Twilight Outdoor Event Courtyard",
    category: "Kuubera Lawns",
    caption: "Our open-air outdoor venue with illuminated KUUBERA waterfall wall and candlelit banquet dining for weddings, corporate events, birthdays, and festivities.",
    instagramRef: "@_kuubera_ • Kuubera Lawns",
    gridSpan: "col-span-12 row-span-1",
    aspectClass: "min-h-[340px] md:min-h-[460px]",
    imageUrl: "./assets/images/kuubera-lawns.webp",
    recommendedPath: "assets/images/kuubera-lawns.webp",
    placeholderArt: "kuubera-lawns"
  },
  {
    id: "gal-1",
    title: "Spacious Royal Dining Hall & Mandala Feature Wall",
    category: "Restaurant Interiors",
    caption: "Thoughtfully designed, spacious, neat, and welcoming main dining hall at Kuubera Pure Veg, Varve Budruk.",
    instagramRef: "@_kuubera_ • Interior Showcase",
    gridSpan: "col-span-12 md:col-span-7 row-span-2",
    aspectClass: "min-h-[340px] md:min-h-[460px]",
    imageUrl: "./assets/images/frames/kuubera-frame-10.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-10.webp",
    placeholderArt: "interior-hall"
  },
  {
    id: "gal-2",
    title: "Freshly Roasted Special Dosa on the Tawa",
    category: "Food Photographs",
    caption: "Crisp golden South Indian dosas prepared fresh to order and served with piping hot sambar and coconut chutney.",
    instagramRef: "@_kuubera_ • Signature South Indian",
    gridSpan: "col-span-12 md:col-span-5 row-span-1",
    aspectClass: "min-h-[220px]",
    imageUrl: "./assets/images/frames/kuubera-frame-19.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-19.webp",
    placeholderArt: "food-dosa"
  },
  {
    id: "gal-3",
    title: "Grand Entrance & Festive Marigold Welcome",
    category: "Exterior & Entrance",
    caption: "Welcoming travellers and families at Gat No. 91, Varve Budruk, near Khed Shivapur Toll Plaza on NH-48.",
    instagramRef: "@_kuubera_ • Exterior & Arrival",
    gridSpan: "col-span-12 md:col-span-5 row-span-1",
    aspectClass: "min-h-[220px]",
    imageUrl: "./assets/images/frames/kuubera-frame-07.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-07.webp",
    placeholderArt: "exterior-arch"
  },
  {
    id: "gal-4",
    title: "Family Dining & Together Moments",
    category: "Family Dining",
    caption: "Comfortable window-side seating arrangements designed for families, road-trip groups, and celebrations.",
    instagramRef: "@_kuubera_ • Family Hospitality",
    gridSpan: "col-span-12 md:col-span-4 row-span-1",
    aspectClass: "min-h-[260px]",
    imageUrl: "./assets/images/frames/kuubera-frame-20.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-20.webp",
    placeholderArt: "family-table"
  },
  {
    id: "gal-5",
    title: "Hygienic Kitchen & Fresh Preparation",
    category: "Food Preparation",
    caption: "Spotless, gloved food preparation and high hygiene standards across our 100% pure vegetarian kitchen.",
    instagramRef: "@_kuubera_ • Pure Veg Kitchen Hygiene",
    gridSpan: "col-span-12 md:col-span-4 row-span-1",
    aspectClass: "min-h-[260px]",
    imageUrl: "./assets/images/frames/kuubera-frame-12.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-12.webp",
    placeholderArt: "open-kitchen"
  },
  {
    id: "gal-6",
    title: "Warm & Courteous Table Service",
    category: "Ambience & Views",
    caption: "Attentive, uniformed hospitality team ensuring every guest feels welcomed from 7:00 AM to 11:00 PM.",
    instagramRef: "@_kuubera_ • Warm Hospitality",
    gridSpan: "col-span-12 md:col-span-4 row-span-1",
    aspectClass: "min-h-[260px]",
    imageUrl: "./assets/images/frames/kuubera-frame-16.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-16.webp",
    placeholderArt: "scenic-view"
  },
  {
    id: "gal-7",
    title: "Punjabi & North Indian Feast Spread",
    category: "Food Photographs",
    caption: "Rich Paneer Butter Masala, Tandoori Garlic Naan, Aloo Jeera, and hot tandoori rotis made fresh to order.",
    instagramRef: "@_kuubera_ • Multi-Cuisine Spread",
    gridSpan: "col-span-12 md:col-span-6 row-span-1",
    aspectClass: "min-h-[250px]",
    imageUrl: "./assets/images/frames/kuubera-frame-22.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-22.webp",
    placeholderArt: "royal-thali"
  },
  {
    id: "gal-8",
    title: "Crispy Indo-Chinese & Maharashtrian Specialities",
    category: "Food Photographs",
    caption: "From Pitthala Bhakri and Pav Bhaji to crispy Veg Spring Rolls and Hakka Noodles.",
    instagramRef: "@_kuubera_ • Culinary Variety",
    gridSpan: "col-span-12 md:col-span-6 row-span-1",
    aspectClass: "min-h-[250px]",
    imageUrl: "./assets/images/frames/kuubera-frame-17.webp",
    recommendedPath: "assets/images/frames/kuubera-frame-17.webp",
    placeholderArt: "celebration"
  }
];
