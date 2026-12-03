/**
 * TAMIL TRADERS — Product Catalogue Configuration
 * ------------------------------------------------------------------
 * All eight signature rice varieties with grain profiles, origin,
 * aging details, and retail/wholesale pack availability.
 */

window.TAMIL_TRADERS_DATA = {
  brand: {
    name: "TAMIL TRADERS",
    tamilName: "தமிழ் டிரேடர்ஸ்",
    tagline: "PURE QUALITY. TRUSTED TRADITION.",
    supplyNote: "Available across retail (5 kg, 10 kg) and wholesale (25 kg, 50 kg) packs at our Ambasamudram branches."
  },

  categories: [
    { id: "all", label: "All Varieties" },
    { id: "daily-staples", label: "Daily Staples" },
    { id: "heritage-aromatic", label: "Heritage & Aromatic" },
    { id: "parboiled", label: "Parboiled & Boiled" },
    { id: "raw-traditional", label: "Raw & Traditional" },
    { id: "specialty-tiffin", label: "Tiffin & Specialty" }
  ],

  collections: [
    {
      id: "everyday-heritage",
      title: "Everyday Delta Staples",
      tamilLabel: "தினசரி பாரம்பரியம்",
      subtitle: "Ponni, Boiled & Sona Masoori",
      description: "Naturally aged harvests milled for soft texture, clean aroma, and consistent daily cooking.",
      filterCategory: "daily-staples",
      image: "assets/images/prod-ponni.jpg"
    },
    {
      id: "royal-aromatic",
      title: "Royal & Aromatic Reserve",
      tamilLabel: "நறுமணச் சிறப்பு",
      subtitle: "Seeraga Samba & Aged Basmati",
      description: "Distinctive heirloom and extra-long aromatic grains prized for celebratory biryanis, pulaos, and fine dining.",
      filterCategory: "heritage-aromatic",
      image: "assets/images/prod-seeraga-samba.jpg"
    },
    {
      id: "regional-culinary",
      title: "Tiffin & Red Grain Craft",
      tamilLabel: "தென்னிந்தியச் சுவை",
      subtitle: "Idly Rice, Raw Rice & Matta",
      description: "Purpose-selected short and unpolished red grains engineered for cloud-soft idlis, crisp dosas, and rustic meals.",
      filterCategory: "specialty-tiffin",
      image: "assets/images/prod-idly.jpg"
    }
  ],

  products: [
    {
      id: "ponni-rice",
      name: "Ponni Rice",
      tamilName: "பொன்னி அரிசி",
      category: "daily-staples",
      tags: ["daily-staples", "parboiled"],
      badge: "Signature Harvest",
      origin: "Cauvery & Tamiraparani Belts",
      aging: "12 Months Silo Aged",
      grainType: "Medium-Slender, Pearlescent",
      brokenMax: "< 2% Sortex Clean",
      moistureMax: "12.5%",
      wholesaleUnit: "25 kg / 50 kg Sack",
      packSizes: ["5 kg", "10 kg", "25 kg", "50 kg"],
      featured: true,
      image: "assets/images/prod-ponni.jpg",
      summary: "Our flagship Tamil Nadu staple—light, non-sticky, and delicately sweet with exceptional grain elongation.",
      culinaryNotes: "Ideal for everyday steamed meals, sambar rice, variety rice, and temple-style feasts."
    },
    {
      id: "boiled-rice",
      name: "Boiled Rice",
      tamilName: "புழுங்கல் அரிசி",
      category: "parboiled",
      tags: ["daily-staples", "parboiled"],
      badge: "Nutrient Locked",
      origin: "Erode & Tirunelveli Belt",
      aging: "10 Months Aged",
      grainType: "Plump Medium Grain, Golden Ivory",
      brokenMax: "< 2.5% Double Sortex",
      moistureMax: "13.0%",
      wholesaleUnit: "25 kg / 50 kg Sack",
      packSizes: ["10 kg", "25 kg", "50 kg"],
      featured: true,
      image: "assets/images/prod-boiled.jpg",
      summary: "Traditional steam-parboiled paddy preserving natural B-vitamins and yielding firm, wholesome, separable grains.",
      culinaryNotes: "Preferred across South Indian households, catering kitchens, and institutional dining halls."
    },
    {
      id: "raw-rice",
      name: "Raw Rice",
      tamilName: "பச்சரிசி",
      category: "raw-traditional",
      tags: ["daily-staples", "raw-traditional"],
      badge: "Pure Unparboiled",
      origin: "Arni & Southern Belts",
      aging: "9 Months Seasoned",
      grainType: "Fine Ivory Matte Grain",
      brokenMax: "< 3% Optical Sorted",
      moistureMax: "12.0%",
      wholesaleUnit: "25 kg / 50 kg Sack",
      packSizes: ["5 kg", "10 kg", "25 kg", "50 kg"],
      featured: false,
      image: "assets/images/prod-raw.jpg",
      summary: "Crisp, clean unparboiled white rice prized for traditional pongal, payasam, rice flour, and festive offerings.",
      culinaryNotes: "Grinds smoothly for murukku, appam, and festive sweets; cooks fluffy with delicate starch release."
    },
    {
      id: "idly-rice",
      name: "Idly Rice",
      tamilName: "இட்லி அரிசி",
      category: "specialty-tiffin",
      tags: ["specialty-tiffin", "parboiled"],
      badge: "High Fermentation",
      origin: "Salem & Attur Mills",
      aging: "8 Months Seasoned",
      grainType: "Short Bold Parboiled Grain",
      brokenMax: "< 2% Zero Stone",
      moistureMax: "12.8%",
      wholesaleUnit: "25 kg / 50 kg Sack",
      packSizes: ["5 kg", "10 kg", "25 kg", "50 kg"],
      featured: true,
      image: "assets/images/prod-idly.jpg",
      summary: "Dense short-grain parboiled variety specifically milled for high batter yield and pillow-soft fermented idlis.",
      culinaryNotes: "Delivers superior aeration for idli, uthappam, paniyaram, and commercial tiffin batter production."
    },
    {
      id: "basmati-rice",
      name: "Basmati Rice",
      tamilName: "பாஸ்மதி அரிசி",
      category: "heritage-aromatic",
      tags: ["heritage-aromatic"],
      badge: "24-Month Reserve",
      origin: "Himalayan Foothill Sourcing",
      aging: "24 Months Extra Aged",
      grainType: "8.3mm Extra-Long Slender",
      brokenMax: "< 1% Export Grade",
      moistureMax: "11.5%",
      wholesaleUnit: "25 kg Sack",
      packSizes: ["5 kg", "10 kg", "25 kg"],
      featured: true,
      image: "assets/images/prod-basmati.jpg",
      summary: "Aged two full seasons for unmistakable floral aroma and dramatic 2.5x grain elongation without clumping.",
      culinaryNotes: "Tailored for royal Mughal & Hyderabadi biryanis, saffron pulaos, and fine-dining banquets."
    },
    {
      id: "seeraga-samba",
      name: "Seeraga Samba",
      tamilName: "சீரக சம்பா",
      category: "heritage-aromatic",
      tags: ["heritage-aromatic", "raw-traditional"],
      badge: "Heirloom Gem",
      origin: "Thanjavur & Dindigul",
      aging: "12 Months Aged",
      grainType: "Micro Cumin-Shaped Aromatic",
      brokenMax: "< 2% Heritage Grade",
      moistureMax: "12.0%",
      wholesaleUnit: "25 kg Sack",
      packSizes: ["5 kg", "10 kg", "25 kg"],
      featured: true,
      image: "assets/images/prod-seeraga-samba.jpg",
      summary: "Tamil Nadu's prized micro-grain heirloom rice—absorbs spice infusions deeply while retaining a delicate bite.",
      culinaryNotes: "The authentic gold standard for Dindigul, Ambur, and Kongu-style biryanis and ghee rice."
    },
    {
      id: "sona-masoori",
      name: "Sona Masoori",
      tamilName: "சோனா மசூரி",
      category: "daily-staples",
      tags: ["daily-staples", "raw-traditional"],
      badge: "Featherlight",
      origin: "Tungabhadra & Cauvery Belt",
      aging: "12 Months Aged",
      grainType: "Lightweight Medium-Fine",
      brokenMax: "< 2% Sortex Clean",
      moistureMax: "12.2%",
      wholesaleUnit: "25 kg / 50 kg Sack",
      packSizes: ["5 kg", "10 kg", "25 kg", "50 kg"],
      featured: false,
      image: "assets/images/prod-sona-masoori.jpg",
      summary: "Low-starch, airy, aromatic everyday rice loved by modern households for effortless digestion and clean finish.",
      culinaryNotes: "Versatile for steamed table rice, curd rice, lemon rice, puliyodarai, and sweet pongal."
    },
    {
      id: "matta-rice",
      name: "Matta Rice",
      tamilName: "மட்ட அரிசி",
      category: "raw-traditional",
      tags: ["raw-traditional", "specialty-tiffin", "parboiled"],
      badge: "Bran-Rich Heritage",
      origin: "Palakkad & Ambasamudram Belt",
      aging: "10 Months Seasoned",
      grainType: "Bold Rose-Red Unpolished",
      brokenMax: "< 2.5% Whole Bran",
      moistureMax: "13.0%",
      wholesaleUnit: "25 kg / 50 kg Sack",
      packSizes: ["5 kg", "10 kg", "25 kg", "50 kg"],
      featured: false,
      image: "assets/images/prod-matta.jpg",
      summary: "Earthy rose-tinted red parboiled rice retaining its nutrient-dense outer pericarp layer and nutty depth.",
      culinaryNotes: "Classic pairing for robust coastal curries, avial, rasam, and traditional slow-cooked meals."
    }
  ]
};
