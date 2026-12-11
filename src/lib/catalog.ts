export const categories = [
  {
    slug: "home-organization-storage",
    title: "Home Organization & Storage",
    shortTitle: "Organise your home",
    description: "Thoughtful storage solutions that make everyday spaces feel calmer, neater and easier to use.",
    productTypes: [
      "Waterproof drawer liners",
      "Stackable storage boxes",
      "Wardrobe organizers",
      "Refrigerator storage bins",
      "Airtight pantry containers",
      "Under-sink storage organizers",
      "Kitchen shelf risers",
      "Drawer dividers and trays",
      "Foldable storage baskets",
      "Shoe storage organizers",
      "360° rotating Lazy Susan organisers"
    ]
  },
  {
    slug: "kitchen-dining",
    title: "Kitchen & Dining Essentials",
    shortTitle: "Make kitchen time easier",
    description: "Practical kitchen helpers designed to support a more organised and enjoyable cooking space.",
    productTypes: [
      "Kitchen sink caddies",
      "Sink drain strainers",
      "Dish-drying racks",
      "Spice racks and masala organizers",
      "Cutlery organizers",
      "Oil dispenser bottles",
      "Vegetable peeler and grater sets",
      "Silicone cooking utensil sets",
      "Measuring cup and spoon sets",
      "Reusable food storage bags"
    ]
  },
  {
    slug: "cleaning-maintenance",
    title: "Cleaning & Maintenance",
    shortTitle: "Simpler cleaning",
    description: "Useful tools and everyday cleaning essentials for keeping your home fresh and comfortable.",
    productTypes: [
      "Microfiber cleaning kits",
      "Dishwashing brush sets",
      "Replacement dish brush heads",
      "Scrubber and sponge multipacks",
      "Grout cleaning brushes",
      "Window cleaning squeegees",
      "Mop replacement pads",
      "Lint rollers and refills",
      "Garbage bag multipacks"
    ]
  },
  {
    slug: "bathroom-laundry",
    title: "Bathroom & Laundry",
    shortTitle: "Better everyday routines",
    description: "Space-saving bathroom and laundry solutions for a more organised home.",
    productTypes: [
      "Bathroom corner shelves",
      "Shower caddies",
      "Soap and toothbrush organizers",
      "Adhesive wall hook sets",
      "Foldable laundry hampers",
      "Mesh laundry washing bags",
      "Multi-layer clothes hangers"
    ]
  },
  {
    slug: "home-improvement-utilities",
    title: "Home Improvement & Utilities",
    shortTitle: "Small fixes, better spaces",
    description: "Simple household accessories that help solve common everyday home problems.",
    productTypes: [
      "Cable management clips",
      "Cable sleeves and organizers",
      "Furniture felt pads",
      "Anti-slip rug grips",
      "Door stoppers",
      "Door draft blockers",
      "Magnetic mosquito door and window screens"
    ]
  },
  {
    slug: "bottles-drinkware-lunch",
    title: "Bottles, Drinkware & Lunch",
    shortTitle: "Carry everyday essentials",
    description: "Practical drinkware and lunch accessories for home, work, college and travel.",
    productTypes: [
      "Stainless-steel water bottles",
      "Insulated water bottles",
      "Travel tumblers",
      "Everyday lunch boxes",
      "Insulated lunch bags"
    ]
  },
  {
    slug: "home-textiles-living",
    title: "Home Textiles & Living",
    shortTitle: "Comfortable everyday living",
    description: "Useful textiles and soft home essentials that bring comfort and personality to daily spaces.",
    productTypes: [
      "Kitchen towel multipacks",
      "Kitchen aprons",
      "Oven mitts and pot holders",
      "Dining table mats",
      "Home door mats",
      "Waterproof mattress protectors",
      "Pillow protector sets",
      "Bedsheet sets"
    ]
  },
  {
    slug: "puja-spiritual",
    title: "Puja & Spiritual Essentials",
    shortTitle: "Thoughtful spiritual spaces",
    description: "Traditional and practical essentials for creating a clean, organised and welcoming puja space.",
    productTypes: [
      "Brass puja thali sets",
      "Stainless-steel puja thali sets",
      "Decorative brass diya sets",
      "Incense stick holders",
      "Dhoop holders",
      "Camphor holders (kapoor dani)",
      "Puja bells (ghanti)",
      "Kumkum and haldi boxes",
      "Wooden puja chowkis",
      "Compact puja storage boxes",
      "Rangoli stencils",
      "Decorative torans"
    ]
  },
  {
    slug: "kids-learning-play",
    title: "Kids Learning & Play",
    shortTitle: "Learning through play",
    description: "A carefully curated future collection of age-appropriate educational and creative play products.",
    productTypes: [
      "Educational puzzles",
      "Memory and matching games",
      "Wooden learning toys",
      "Building and construction sets",
      "Non-electric STEM kits"
    ]
  }
] as const;

export const productTypeCount = categories.reduce(
  (total, category) => total + category.productTypes.length,
  0
);

export const getCategory = (slug: string) =>
  categories.find((category) => category.slug === slug);
