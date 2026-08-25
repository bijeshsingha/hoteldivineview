export interface RoomCategory {
  id: number;
  slug: string;
  name: string;
  shortCode: string;
  tagline: string;
  description: string;
  baseRate: number;
  extraBedRate: number;
  maxAdults: number;
  maxChildren: number;
  bedConfig: string;
  roomSize: string;
  isAC: boolean;
  featuredImage: string;
  gallery: string[];
  amenities: { name: string; iconName: string }[];
  highlights: string[];
  policies: string[];
}

export interface MealPlan {
  id: number;
  code: string;
  name: string;
  description: string;
  pricePerPerson: number;
  inclusions: string[];
}

export interface MenuItem {
  id: number;
  name: string;
  category: string;
  isVeg: boolean;
  price: number;
  description?: string;
  isPopular?: boolean;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  category: "Rooms" | "Bathrooms" | "Exterior" | "Lobby";
  caption: string;
}

export const HOTEL_INFO = {
  name: "Hotel Divine View",
  legalName: "Hotel Divine View Pvt. Ltd.",
  tagline: "Comfortable, Connected Stays in the Heart of Paltan Bazar, Guwahati",
  shortAddress: "Md. Shah Road, Paltan Bazar, Guwahati, Assam 781008",
  fullAddress: "Md. Shah Road, Paltan Bazar, Near Guwahati Railway Station, Guwahati, Assam 781008, India",
  phonePrimary: "+91 9706277133",
  phoneSecondary: "+91 6901741211",
  email: "divineview02@gmail.com",
  whatsapp: "+916901741211",
  whatsappDisplay: "+91 69017 41211",
  gstin: "18AALFH7867B1Z2",
  hotelId: 1000001,
  branchId: 1,
  checkInTime: "12:00 PM",
  checkOutTime: "12:00 PM",
  gracePeriod: "12 Hours",
  coordinates: {
    lat: 26.1824,
    lng: 91.7516,
  },
  googleReviewsUrl: "https://www.google.com/travel/search?ts=CAEaSQopEicyJTB4Mzc1YTViNGEwYjgwZGJiNToweGUxNThlZjUwNDUzNTg1NjASHBIUCgcI6g8QCBgZEgcI6g8QCBgaGAEyBAgAEAAqBwoFOgNJTlI&qs=CAEyFENnc0k0SXJXcVlUcXU2emhBUkFCOAJCCQlghTVFUO9Y4UIJCWCFNUVQ71jh&utm_campaign=sharing&utm_medium=link_btn&utm_source=htls",
  googleRating: 4.4,
  googleReviewCount: "280+",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=Hotel+Divine+View+Md+Shah+Road+Paltan+Bazar+Guwahati&t=&z=16&ie=UTF8&iwloc=&output=embed",
  googleMapsDirectUrl: "https://maps.google.com/?q=Hotel+Divine+View+Paltan+Bazar+Guwahati",
  nearbyLandmarks: [
    { name: "Guwahati Railway Station (Paltan Bazar Exit)", distance: "5 min walk (approx. 400m)", description: "Direct easy walk straight to hotel reception on Md. Shah Road." },
    { name: "ASTC Paltan Bazar Terminal", distance: "No longer functional", description: "Terminal discontinued by transport authorities. Long distance buses depart from ISBT Betkuchi / Khanapara." },
    { name: "Kamakhya Temple", distance: "7.5 km (20 min drive)", description: "World-renowned ancient pilgrimage hilltop temple." },
    { name: "Fancy Bazar & Panbazar Market", distance: "2.0 km (10 min drive)", description: "Vibrant shopping and wholesale hub of Assam." },
    { name: "Brahmaputra Heritage Centre / Ghat", distance: "2.8 km (12 min drive)", description: "Scenic river cruises and sunset promenade." },
    { name: "Lokpriya Gopinath Bordoloi Airport (GAU)", distance: "21 km (40 min drive)", description: "Direct taxi & prepaid counter connectivity." },
  ],
};

export const MASTER_HOTEL_FACILITIES = [
  { id: 1, name: "Air Condition Rooms", iconName: "Wind", description: "High-efficiency split AC in all rooms" },
  { id: 2, name: "Television with Satellite Channels", iconName: "Tv", description: "Flat-screen TVs with multi-language channels" },
  { id: 3, name: "Free Internet / Broadband / Wifi", iconName: "Wifi", description: "Fast Wi-Fi throughout all rooms & lobby" },
  { id: 4, name: "Telephone", iconName: "PhoneCall", description: "Direct intercom phone in every room" },
  { id: 5, name: "Doctor on Call", iconName: "HeartPulse", description: "Immediate medical assistance available on demand" },
  { id: 6, name: "Newspaper", iconName: "Newspaper", description: "Daily national & regional morning newspapers" },
  { id: 7, name: "Free Car Parking", iconName: "Car", description: "Dedicated on-premises parking for guest vehicles" },
  { id: 8, name: "Car Rental / Travel Assistance", iconName: "Compass", description: "Meghalaya, Kaziranga & local tour assistance" },
  { id: 9, name: "24 Hr Housekeeping", iconName: "Sparkles", description: "Around-the-clock room cleaning & fresh linens" },
  { id: 10, name: "Multi Cuisine Room Service", iconName: "UtensilsCrossed", description: "Freshly prepared Indian, Chinese & Assamese food" },
  { id: 11, name: "Generator (24 Hr Power Backup)", iconName: "Zap", description: "Uninterrupted AC, lights and geyser power" },
  { id: 12, name: "Laundry Service", iconName: "Shirt", description: "Same-day laundry and press services" },
  { id: 13, name: "24 Hr. Hot/Cold Water in bathroom", iconName: "Droplets", description: "Instant geyser hot water in attached western baths" },
];

export const GOOGLE_GUEST_REVIEWS = [
  {
    id: 1,
    author: "Pranab Kumar Barman",
    rating: 5,
    relativeDate: "Google Verified Review",
    text: "The location is the biggest plus point — just a 5-minute walk from Guwahati railway station Paltan Bazar side. Rooms are clean, air conditioning works great, and the staff is extremely helpful with late check-in.",
    badge: "Solo & Business Traveler",
  },
  {
    id: 2,
    author: "Debashis Roy",
    rating: 5,
    relativeDate: "Google Verified Review",
    text: "Very convenient for transit to Shillong and Kaziranga. Room service food was hot, tasty, and reasonably priced. 24-hour generator backup kept everything working smoothly.",
    badge: "Family Holiday",
  },
  {
    id: 3,
    author: "Sunita Agarwal",
    rating: 5,
    relativeDate: "Google Verified Review",
    text: "Clean bedsheets, hot water in geyser 24/7, and polite reception staff. Best direct booking value in Paltan Bazar without paying inflated agent rates.",
    badge: "Pilgrimage to Kamakhya",
  },
  {
    id: 4,
    author: "Vikramjit Singh",
    rating: 4,
    relativeDate: "Google Verified Review",
    text: "Spacious AC rooms with clean western toilets. Car parking was easy and the hotel is situated in a safe, central area close to markets.",
    badge: "Business Stay",
  },
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 1,
    slug: "deluxe",
    name: "Deluxe Room",
    shortCode: "DL",
    tagline: "Smart, peaceful comfort for solo travellers & couples",
    description: "Designed for effortless city stays, our Deluxe Rooms offer high-efficiency split air conditioning, warm timber finishes, plush double bedding, and attached modern western bathrooms with 24/7 hot geyser water.",
    baseRate: 2000,
    extraBedRate: 300,
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: "1 Queen Size Bed or Twin Double Beds",
    roomSize: "220 sq.ft.",
    isAC: true,
    featuredImage: "/images/hotel/Deluxe-polished.png",
    gallery: [
      "/images/hotel/Deluxe-polished.png",
      "/images/hotel/Double Deluxe1-polished.png",
      "/images/hotel/Double Deluxe2-polished.png",
      "/images/hotel/Double Deluxe4-polished.png",
      "/images/hotel/Double Deluxe6-polished.png",
      "/images/hotel/Bathroom1-polished.png",
      "/images/hotel/Bathroom2-polished.png",
    ],
    amenities: [
      { name: "Split Air Conditioning", iconName: "Wind" },
      { name: "24/7 Hot Geyser Water", iconName: "Flame" },
      { name: "Attached Western Toilet", iconName: "Bath" },
      { name: "High-Speed Wi-Fi", iconName: "Wifi" },
      { name: "Flat-screen HD TV", iconName: "Tv" },
      { name: "24/7 Room Service", iconName: "UtensilsCrossed" },
      { name: "Direct Dial Intercom", iconName: "PhoneCall" },
      { name: "Daily Housekeeping", iconName: "Sparkles" },
    ],
    highlights: [
      "Total Active Inventory: 63 Rooms",
      "Prime location in central Guwahati",
      "Fresh daily linen & complimentary toiletries",
      "Work desk with convenient multi-plug points",
    ],
    policies: [
      "Standard occupancy: 2 Adults + 1 Child below 6 yrs complimentary",
      "Extra bed available at ₹300/night",
      "Valid Government photo ID mandatory at check-in",
    ],
  },
  {
    id: 3,
    slug: "executive",
    name: "Executive Room",
    shortCode: "EX",
    tagline: "Spacious comfort with premium furnishings for business & leisure",
    description: "Our Executive Rooms feature expanded floor plans, ambient lighting, dedicated work and vanity stations, premium upholstered seating, and modern en-suite washrooms.",
    baseRate: 2500,
    extraBedRate: 300,
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: "1 King Size Bed or Large Twin Beds",
    roomSize: "280 sq.ft.",
    isAC: true,
    featuredImage: "/images/hotel/Double Executive1-polished.png",
    gallery: [
      "/images/hotel/Double Executive1-polished.png",
      "/images/hotel/Double Executive2-polished.png",
      "/images/hotel/Double Executive3-polished.png",
      "/images/hotel/Hotel-Divine-View-Executive-Room-3-polished.png",
      "/images/hotel/Hotel-Divine-View-Executive-Room-5-polished.png",
      "/images/hotel/Bathroom3-polished.png",
      "/images/hotel/Bathroom4-polished.png",
    ],
    amenities: [
      { name: "High-Capacity Air Conditioning", iconName: "Wind" },
      { name: "Large King / Twin Bedding", iconName: "Bed" },
      { name: "Private MiniBar Unit", iconName: "Refrigerator" },
      { name: "Executive Work Desk & Seating", iconName: "Briefcase" },
      { name: "24/7 Hot Water Geyser", iconName: "Flame" },
      { name: "High-Speed Wi-Fi", iconName: "Wifi" },
      { name: "Flat-screen Cable TV", iconName: "Tv" },
      { name: "Daily Morning Newspaper & Room Service", iconName: "Newspaper" },
    ],
    highlights: [
      "Premium corner layout with city views",
      "Generous luggage rack and double wardrobe",
      "Priority check-in and luggage assistance",
      "Enhanced sound insulation for peaceful rest",
    ],
    policies: [
      "Standard occupancy: 2 Adults + 1 Child",
      "Extra rollaway mattress available at ₹300/night",
      "Complimentary packaged drinking water daily",
    ],
  },
  {
    id: 2,
    slug: "family-executive",
    name: "Family Executive Suite",
    shortCode: "FMY EX",
    tagline: "Generous multi-bed family suite accommodating up to 4–5 guests",
    description: "The ideal choice for families and travelling groups. The Family Executive Suite provides expansive space, multiple bed configurations, dedicated seating lounge, and ample luggage storage for comfortable group stays.",
    baseRate: 3000,
    extraBedRate: 300,
    maxAdults: 4,
    maxChildren: 2,
    bedConfig: "2 Large Queen Beds or 1 King + 2 Twin Beds",
    roomSize: "360 sq.ft.",
    isAC: true,
    featuredImage: "/images/hotel/Family Executive1-polished.png",
    gallery: [
      "/images/hotel/Family Executive1-polished.png",
      "/images/hotel/Family Executive3-polished.png",
      "/images/hotel/Family4-polished.png",
      "/images/hotel/Family5-polished.png",
      "/images/hotel/Bathroom2-polished.png",
      "/images/hotel/Bathroom4-polished.png",
      "/images/hotel/Corridor-polished.png",
    ],
    amenities: [
      { name: "Dual-Zone Air Conditioning", iconName: "Wind" },
      { name: "Multi-Bed Layout for 4+ Guests", iconName: "BedDouble" },
      { name: "Spacious Attached Washroom", iconName: "Bath" },
      { name: "24/7 Hot Water Geyser", iconName: "Flame" },
      { name: "Family Seating Area & Table", iconName: "Users" },
      { name: "High-Speed Wi-Fi", iconName: "Wifi" },
      { name: "43\" Smart HD TV", iconName: "Tv" },
      { name: "Express Laundry & Dining Service", iconName: "Shirt" },
    ],
    highlights: [
      "Generous capacity without booking separate rooms",
      "Multiple wardrobes and storage space",
      "Family-friendly dining options delivered to room",
      "Direct lift access from reception lobby",
    ],
    policies: [
      "Standard occupancy covers up to 4 Adults",
      "Additional guest charge ₹300/night",
      "Cots/extra bedding available on prior request",
    ],
  },
];

export const MEAL_PLANS: MealPlan[] = [
  {
    id: 1,
    code: "EP",
    name: "Room Only (EP)",
    description: "Standard room stay without meals. Order food a la carte anytime from room service.",
    pricePerPerson: 0,
    inclusions: ["Room Accommodation", "Free High-Speed Wi-Fi", "Daily Housekeeping"],
  },
  {
    id: 2,
    code: "CP",
    name: "Bed & Breakfast (CP)",
    description: "Start your morning with a fresh breakfast prepared in our in-house kitchen.",
    pricePerPerson: 150,
    inclusions: ["Room Accommodation", "Daily Morning Breakfast (Puri Sabji / Parathas / Eggs / Tea & Coffee)", "Free High-Speed Wi-Fi"],
  },
  {
    id: 3,
    code: "MAP",
    name: "Half Board (MAP)",
    description: "Includes morning breakfast plus your choice of delicious lunch or dinner.",
    pricePerPerson: 350,
    inclusions: ["Room Accommodation", "Daily Breakfast", "Choice of Lunch or Dinner Thali (Veg / Non-Veg)", "Free Wi-Fi"],
  },
  {
    id: 4,
    code: "AP",
    name: "Full Board (AP)",
    description: "All major meals included — Breakfast, Lunch, and Dinner throughout your stay.",
    pricePerPerson: 550,
    inclusions: ["Room Accommodation", "Daily Breakfast", "Daily Lunch", "Daily Dinner", "Free Wi-Fi"],
  },
];

export const RESTAURANT_MENU: MenuItem[] = [
  // Biryani & Rice
  { id: 56, name: "Chicken Biryani", category: "Biryani & Rice", isVeg: false, price: 230, isPopular: true, description: "Fragrant basmati rice slow-cooked with tender chicken and aromatic Assamese spices." },
  { id: 57, name: "Mutton Biryani", category: "Biryani & Rice", isVeg: false, price: 300, isPopular: true, description: "Rich, slow-cooked tender mutton layered with aromatic basmati rice and saffron." },
  { id: 55, name: "Egg Biryani", category: "Biryani & Rice", isVeg: false, price: 180, description: "Layered rice preparation with spiced boiled eggs and caramelised onions." },
  { id: 54, name: "Paneer Biryani", category: "Biryani & Rice", isVeg: true, price: 170, description: "Fresh cottage cheese cubes marinated and cooked with spiced basmati rice." },
  { id: 53, name: "Veg Biryani", category: "Biryani & Rice", isVeg: true, price: 130, description: "Medley of garden fresh seasonal vegetables and aromatic spices." },
  { id: 52, name: "Chicken Fried Rice", category: "Biryani & Rice", isVeg: false, price: 170 },
  { id: 51, name: "Egg Fried Rice", category: "Biryani & Rice", isVeg: false, price: 140 },
  { id: 50, name: "Paneer Fried Rice", category: "Biryani & Rice", isVeg: true, price: 150 },
  { id: 49, name: "Veg Fried Rice", category: "Biryani & Rice", isVeg: true, price: 100 },
  { id: 48, name: "Jeera Rice", category: "Biryani & Rice", isVeg: true, price: 100 },
  { id: 6, name: "Plain Rice", category: "Biryani & Rice", isVeg: true, price: 60 },

  // Non-Veg Main Course (Chicken, Mutton, Fish, Prawn)
  { id: 72, name: "Chicken Butter Masala", category: "Chicken & Mutton", isVeg: false, price: 260, isPopular: true, description: "Tender chicken simmered in a velvety butter, tomato, and cashew cream gravy." },
  { id: 71, name: "Kadhai Chicken", category: "Chicken & Mutton", isVeg: false, price: 240, description: "Chicken cooked in a traditional wok with bell peppers and roasted coriander seeds." },
  { id: 70, name: "Chicken Curry", category: "Chicken & Mutton", isVeg: false, price: 220, description: "Classic homestyle Indian chicken curry with rich onion-tomato masala." },
  { id: 28, name: "Chilly Chicken Dry", category: "Chicken & Mutton", isVeg: false, price: 220, isPopular: true, description: "Crispy chicken tossed with green chilies, onions, and soya sauce." },
  { id: 73, name: "Chilly Chicken Gravy", category: "Chicken & Mutton", isVeg: false, price: 250 },
  { id: 29, name: "Chicken Dry Fry", category: "Chicken & Mutton", isVeg: false, price: 220 },
  { id: 32, name: "Chicken Pepper Fry", category: "Chicken & Mutton", isVeg: false, price: 220 },
  { id: 30, name: "Chicken Lollypop", category: "Chicken & Mutton", isVeg: false, price: 180 },
  { id: 27, name: "Chicken Pakora", category: "Chicken & Mutton", isVeg: false, price: 200 },
  { id: 31, name: "Chicken Leg Piece", category: "Chicken & Mutton", isVeg: false, price: 80 },
  { id: 74, name: "Mutton Curry", category: "Chicken & Mutton", isVeg: false, price: 300, isPopular: true, description: "Slow-braised tender mutton in rich, fragrant traditional Indian gravy." },
  { id: 75, name: "Mutton Masala", category: "Chicken & Mutton", isVeg: false, price: 320 },
  { id: 33, name: "Fish Fry", category: "Seafood & Eggs", isVeg: false, price: 70, isPopular: true, description: "Fresh local river fish marinated with turmeric and fried crisp." },
  { id: 69, name: "Fish Masala", category: "Seafood & Eggs", isVeg: false, price: 100 },
  { id: 68, name: "Fish Curry", category: "Seafood & Eggs", isVeg: false, price: 90 },
  { id: 34, name: "Chilly Prawn Dry", category: "Seafood & Eggs", isVeg: false, price: 230 },
  { id: 78, name: "Chilly Prawn Gravy", category: "Seafood & Eggs", isVeg: false, price: 250 },
  { id: 76, name: "Prawn Curry", category: "Seafood & Eggs", isVeg: false, price: 250 },
  { id: 79, name: "Egg Curry", category: "Seafood & Eggs", isVeg: false, price: 80 },
  { id: 80, name: "Egg Masala", category: "Seafood & Eggs", isVeg: false, price: 90 },
  { id: 26, name: "Egg Bhurjee", category: "Seafood & Eggs", isVeg: false, price: 70 },
  { id: 16, name: "Egg Omlette", category: "Seafood & Eggs", isVeg: false, price: 50 },

  // Vegetarian Main Course (Paneer, Mushroom, Dal)
  { id: 64, name: "Paneer Butter Masala", category: "Vegetarian Specialties", isVeg: true, price: 250, isPopular: true, description: "Soft paneer cubes simmered in a luscious tomato-butter cream gravy." },
  { id: 63, name: "Kaddai Paneer", category: "Vegetarian Specialties", isVeg: true, price: 200 },
  { id: 62, name: "Matar Paneer", category: "Vegetarian Specialties", isVeg: true, price: 200 },
  { id: 24, name: "Chilly Paneer Dry", category: "Vegetarian Specialties", isVeg: true, price: 220 },
  { id: 65, name: "Chilly Paneer Gravy", category: "Vegetarian Specialties", isVeg: true, price: 230 },
  { id: 66, name: "Mushroom Masala", category: "Vegetarian Specialties", isVeg: true, price: 180 },
  { id: 22, name: "Chilly Mushroom Dry", category: "Vegetarian Specialties", isVeg: true, price: 180 },
  { id: 61, name: "Mix Veg", category: "Vegetarian Specialties", isVeg: true, price: 150 },
  { id: 59, name: "Dal Tadka", category: "Vegetarian Specialties", isVeg: true, price: 100, isPopular: true },
  { id: 58, name: "Dal Fry", category: "Vegetarian Specialties", isVeg: true, price: 80 },
  { id: 5, name: "Plain Dal", category: "Vegetarian Specialties", isVeg: true, price: 60 },

  // Thalis (Complete Meals)
  { id: 46, name: "Special Chicken Thali", category: "Complete Thalis", isVeg: false, price: 250, isPopular: true, description: "Chicken Curry, Dal, Seasonal Sabji, Rice, 2 Rotis, Salad & Papad." },
  { id: 47, name: "Royal Mutton Thali", category: "Complete Thalis", isVeg: false, price: 300, isPopular: true, description: "Mutton Curry, Dal, Sabji, Steamed Rice, 2 Rotis, Salad & Chutney." },
  { id: 45, name: "Assamese Fish Thali", category: "Complete Thalis", isVeg: false, price: 200, isPopular: true, description: "Fresh Fish Curry, Dal Fry, Seasonal Vegetable, Rice, Salad & Papad." },
  { id: 44, name: "Egg Thali", category: "Complete Thalis", isVeg: false, price: 170, description: "Egg Curry (2 Eggs), Dal, Sabji, Rice, 2 Rotis & Salad." },
  { id: 43, name: "Special Veg Thali", category: "Complete Thalis", isVeg: true, price: 150, isPopular: true, description: "Paneer/Mix Veg, Dal Tadka, Seasonal Sabji, Rice, 2 Rotis, Salad & Papad." },
  { id: 9, name: "Roti Thali", category: "Complete Thalis", isVeg: true, price: 130, description: "4 Tawa Rotis, Dal Fry, Sabji, Salad & Achar." },

  // Breakfast & Light Snacks
  { id: 11, name: "Chhole Bhature", category: "Breakfast & Snacks", isVeg: true, price: 70, isPopular: true, description: "2 Fluffy golden bhaturas served with spiced Punjabi chhole and pickle." },
  { id: 1, name: "Puri Sabji", category: "Breakfast & Snacks", isVeg: true, price: 60, isPopular: true, description: "4 Crisp puris served with aromatic potato curry." },
  { id: 10, name: "Aloo Paratha with Curd/Butter", category: "Breakfast & Snacks", isVeg: true, price: 60 },
  { id: 13, name: "Onion Paratha", category: "Breakfast & Snacks", isVeg: true, price: 60 },
  { id: 19, name: "Egg Paratha", category: "Breakfast & Snacks", isVeg: false, price: 60 },
  { id: 12, name: "Plain Paratha (2 pcs)", category: "Breakfast & Snacks", isVeg: true, price: 50 },
  { id: 39, name: "Chicken Roll", category: "Breakfast & Snacks", isVeg: false, price: 120 },
  { id: 38, name: "Egg Roll", category: "Breakfast & Snacks", isVeg: false, price: 80 },
  { id: 4, name: "Veg Roll", category: "Breakfast & Snacks", isVeg: true, price: 60 },
  { id: 37, name: "Chicken Hakka Noodles", category: "Breakfast & Snacks", isVeg: false, price: 180 },
  { id: 36, name: "Egg Hakka Noodles", category: "Breakfast & Snacks", isVeg: false, price: 120 },
  { id: 3, name: "Veg Hakka Noodles", category: "Breakfast & Snacks", isVeg: true, price: 80 },
  { id: 20, name: "Crispy Veg Pakora", category: "Breakfast & Snacks", isVeg: true, price: 80 },
  { id: 21, name: "Onion Pakora", category: "Breakfast & Snacks", isVeg: true, price: 80 },
  { id: 2, name: "French Fries", category: "Breakfast & Snacks", isVeg: true, price: 60 },

  // Breads & Beverages
  { id: 40, name: "Butter Tawa Roti", category: "Breads & Beverages", isVeg: true, price: 20 },
  { id: 7, name: "Plain Tawa Roti", category: "Breads & Beverages", isVeg: true, price: 10 },
  { id: 81, name: "Assam Milk Tea", category: "Breads & Beverages", isVeg: true, price: 20, isPopular: true },
  { id: 82, name: "Fresh Red Tea / Black Tea", category: "Breads & Beverages", isVeg: true, price: 20 },
  { id: 83, name: "Hot Coffee", category: "Breads & Beverages", isVeg: true, price: 35 },
  { id: 84, name: "Black Coffee", category: "Breads & Beverages", isVeg: true, price: 35 },
  { id: 85, name: "Bisleri Packaged Drinking Water (1 Ltr)", category: "Breads & Beverages", isVeg: true, price: 20 },
  { id: 88, name: "Warm / Fresh Milk", category: "Breads & Beverages", isVeg: true, price: 50 },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: "/images/hotel/Outdoor1-polished.png", alt: "Hotel Divine View Exterior", category: "Exterior", caption: "Prime location on Md. Shah Road, Paltan Bazar" },
  { src: "/images/hotel/Reception 3-polished.png", alt: "Reception and Front Desk", category: "Lobby", caption: "24/7 Front desk with fast check-in and travel assistance" },
  { src: "/images/hotel/Deluxe-polished.png", alt: "Deluxe Bedroom", category: "Rooms", caption: "Deluxe room with split AC and plush double bedding" },
  { src: "/images/hotel/Double Deluxe1-polished.png", alt: "Double Deluxe Suite", category: "Rooms", caption: "Spacious layout with contemporary wood furnishings" },
  { src: "/images/hotel/Double Executive1-polished.png", alt: "Executive Room Overview", category: "Rooms", caption: "Executive room with dedicated work desk and seating" },
  { src: "/images/hotel/Double Executive2-polished.png", alt: "Executive Bed and Seating", category: "Rooms", caption: "Premium comfort with high-speed Wi-Fi and ambient lighting" },
  { src: "/images/hotel/Family Executive1-polished.png", alt: "Family Executive Suite", category: "Rooms", caption: "Multi-bed spacious suite perfect for families of 4–5" },
  { src: "/images/hotel/Family Executive3-polished.png", alt: "Family Room Layout", category: "Rooms", caption: "Generous room size with multiple wardrobes and seating" },
  { src: "/images/hotel/Corridor-polished.png", alt: "Hotel Corridor", category: "Lobby", caption: "Clean, well-lit carpeted corridors with 24/7 CCTV security" },
  { src: "/images/hotel/Bathroom1-polished.png", alt: "Modern En-Suite Bathroom", category: "Bathrooms", caption: "Spotless western washroom with 24/7 hot water geyser" },
  { src: "/images/hotel/Bathroom2-polished.png", alt: "Bathroom Fittings", category: "Bathrooms", caption: "Premium sanitary ware and complimentary toiletries" },
  { src: "/images/hotel/Bathroom3-polished.png", alt: "Executive Bathroom", category: "Bathrooms", caption: "Clean tiled bathroom with power shower" },
  { src: "/images/hotel/Hotel-Divine-View-Executive-Room-3-polished.png", alt: "Executive Suite View", category: "Rooms", caption: "City view executive room with flat-screen TV" },
  { src: "/images/hotel/Double Deluxe4-polished.png", alt: "Double Deluxe Twin Bed", category: "Rooms", caption: "Twin bed option for corporate colleagues & friends" },
];
