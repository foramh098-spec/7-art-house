export interface NavLink {
  label: string;
  href: string;
}

export interface DiscoverCard {
  id: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  alt: string;
  bgClass: string;
  badgeClass: string;
}

export interface KitFeature {
  id: string;
  title: string;
  description: string;
  accentBg: string;
  accentText: string;
  pinPosition: { top: string; left: string };
}

export interface OccasionItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
  bgClass: string;
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export interface StepItem {
  stepNumber: string;
  title: string;
  description: string;
  bgClass: string;
  accentClass: string;
}

export type GalleryCategory =
  | "All"
  | "Sea & Animals"
  | "Name Kits"
  | "Vehicles"
  | "Flowers"
  | "Characters"
  | "Festive & Fantasy";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  subtitle: string;
  image: string;
  alt: string;
  aspectClass: string;
  badgeBg: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  bgClass: string;
  iconBg: string;
  iconColor: string;
  iconName:
    | "sparkles"
    | "smartphone-off"
    | "users"
    | "party"
    | "gift"
    | "coffee";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CreativeIdeaItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  accentClass: string;
}

export const BRAND = {
  name: "7 Art House",
  tagline: "Create • Style • Inspire",
  phoneDisplay: "+91 8200 3699 44",
  phoneHref: "tel:+918200369944",
  whatsappNumber: "918200369944",
  instagramHandle: "@7art.house",
  instagramUrl: "https://instagram.com/7art.house",
  location: "Handcrafted Plaster & Paint Kits • Custom Orders",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hi 7 Art House! I would love to enquire about your DIY Painting Kits, custom name boards, and bulk return gift options.";
  const encoded = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Discover", href: "#discover" },
  { label: "Inside the Kit", href: "#inside-kit" },
  { label: "Occasions", href: "#occasions" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Bulk & Birthdays", href: "#bulk-orders" },
];

export const TRUST_HIGHLIGHTS: string[] = [
  "Fun for All Ages",
  "Custom Name & Theme Kits",
  "Screen-Free Creativity",
];

export const THEME_PILLS: string[] = [
  "Ocean Pals",
  "3D Name Boards",
  "Dinosaurs",
  "School Bus & Vehicles",
  "Floral Casts",
  "Cartoon Duos",
  "Festive Sets",
];

export const DISCOVER_CARDS: DiscoverCard[] = [
  {
    id: "creative-fun",
    title: "Creative Fun",
    badge: "Paint & Play",
    description:
      "Bring smooth handcrafted figurines to life with bright paints—from friendly dinosaurs and vehicles to adorable ocean animals.",
    image: "/images/dino-adventure-set.jpg",
    alt: "Handcrafted stegosaurus and long-neck dinosaur, off-road jeep, and watermelon plaster figurines ready for painting",
    bgClass: "bg-pastel-peach/70",
    badgeClass: "bg-white text-brand-tangerine",
  },
  {
    id: "memorable-return-gifts",
    title: "Memorable Return Gifts",
    badge: "Party Favourite",
    description:
      "Surprise every young guest with gift-ready DIY art boxes and personalised 3D name boards they will genuinely enjoy painting and keeping.",
    image: "/images/discover-gifts.jpg",
    alt: "Gift-ready pastel craft boxes tied with satin ribbons and handmade miniature keepsakes",
    bgClass: "bg-pastel-pink/75",
    badgeClass: "bg-white text-brand-coral",
  },
  {
    id: "relax-unwind",
    title: "Relax & Unwind",
    badge: "Mindful Break",
    description:
      "Slow down over a cup of tea, paint intricate blooms or keepsake medallions, and enjoy a calming hands-on escape from everyday screens.",
    image: "/images/discover-relax.jpg",
    alt: "Hands gently crafting a pastel floral keepsake on a sunlit wooden desk beside a mug of tea",
    bgClass: "bg-pastel-mint/80",
    badgeClass: "bg-white text-brand-sage",
  },
];

export const KIT_FEATURES: KitFeature[] = [
  {
    id: "paints",
    title: "Vibrant 6-colour paint strip",
    description:
      "Ready-to-paint colour pots packed right alongside your board so kids and makers can start brushing immediately.",
    accentBg: "bg-pastel-pink",
    accentText: "text-brand-coral",
    pinPosition: { top: "52%", left: "18%" },
  },
  {
    id: "letters",
    title: "Personalised 3D raised letters",
    description:
      "Crisp, smooth cast letters tailored to any child's name for a one-of-a-kind keepsake canvas.",
    accentBg: "bg-pastel-peach",
    accentText: "text-brand-tangerine",
    pinPosition: { top: "54%", left: "58%" },
  },
  {
    id: "figurines",
    title: "Themed character & vehicle pieces",
    description:
      "Adorable cars, animals, teddies, dinosaurs, and cartoon favourites cast cleanly for easy painting.",
    accentBg: "bg-pastel-butter",
    accentText: "text-brand-sienna",
    pinPosition: { top: "30%", left: "39%" },
  },
  {
    id: "canvas",
    title: "Textured display canvas board",
    description:
      "Sturdy textured canvas ready to mount the painted letters and figurines as colourful room decor.",
    accentBg: "bg-pastel-sky",
    accentText: "text-brand-sienna",
    pinPosition: { top: "30%", left: "82%" },
  },
  {
    id: "keepsake",
    title: "Gift-ready creative set",
    description:
      "Thoughtfully put together for birthday return gifts, party tables, and memorable weekend crafting.",
    accentBg: "bg-pastel-mint",
    accentText: "text-brand-sage",
    pinPosition: { top: "73%", left: "59%" },
  },
];

export const OCCASIONS: OccasionItem[] = [
  {
    id: "birthday-parties",
    title: "Birthday Parties",
    tagline: "Interactive Party Activity",
    description:
      "Set up a joyful painting table featuring kids' favourite cartoon characters, vehicles, and sea pals that keep little guests happily engrossed.",
    image: "/images/occasion-party.jpg",
    alt: "Children smiling and crafting colourful figurines together around a sunny birthday party table",
    bgClass: "bg-pastel-butter/70",
    ctaLabel: "Plan a Party Table",
    ctaHref: "#bulk-orders",
  },
  {
    id: "return-gifts",
    title: "Return Gifts",
    tagline: "Most Popular Choice",
    description:
      "Send every guest home with a personalised name kit or themed figurine set—something creative children genuinely love painting and displaying.",
    image: "/images/custom-name-kit.jpg",
    alt: "Personalised 3D name canvas kit with figurines and paint pots ready for gifting",
    bgClass: "bg-pastel-pink/70",
    featured: true,
    ctaLabel: "Enquire for Return Gifts",
    ctaHref: "#bulk-orders",
  },
  {
    id: "family-time",
    title: "Family & Weekend Time",
    tagline: "Screen-Free Bonding",
    description:
      "Gather around the table for cosy weekends and seasonal sets—dinosaurs, floral casts, and festive figurines made for shared creativity.",
    image: "/images/occasion-family.jpg",
    alt: "Parent and child smiling and crafting colourful pieces together on a sunlit wooden table",
    bgClass: "bg-pastel-peach/70",
    ctaLabel: "Order a Family Kit",
    ctaHref: "#get-kit",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    stepNumber: "01",
    title: "Pick Your Theme",
    description:
      "Choose from sea animals, dinosaurs, vehicles, flowers, characters, festive sets, or custom 3D name boards.",
    bgClass: "bg-pastel-pink/65",
    accentClass: "text-brand-coral",
  },
  {
    stepNumber: "02",
    title: "Paint & Personalise",
    description:
      "Dip your brush into the vibrant paint pots and style every detail at your own unhurried pace.",
    bgClass: "bg-pastel-peach/75",
    accentClass: "text-brand-tangerine",
  },
  {
    stepNumber: "03",
    title: "Display or Gift",
    description:
      "Turn your finished creation into joyful room decor, a thoughtful keepsake, or a heartfelt handmade gift.",
    bgClass: "bg-pastel-butter/75",
    accentClass: "text-brand-sienna",
  },
];

export const CREATIVE_IDEAS: CreativeIdeaItem[] = [
  {
    id: "party-station",
    tag: "Party Tip",
    title: "Set Up a Mini Painting Corner",
    description:
      "Place one themed figurine set and paint strip at each child's seat—guests paint during the party and carry home their own handmade masterpiece.",
    accentClass: "bg-pastel-pink text-brand-coral",
  },
  {
    id: "room-decor",
    tag: "Keepsake Idea",
    title: "Style a Custom Nursery Name Board",
    description:
      "Match the 3D raised letters to bedroom colours, add pastel dots or stripes, and hang the finished canvas board above a study desk or bookshelf.",
    accentClass: "bg-pastel-peach text-brand-tangerine",
  },
  {
    id: "mix-shades",
    tag: "Colour Mixing",
    title: "Blend Your Own Pastel Shades",
    description:
      "Mix a tiny dab of white into red, blue, or yellow from the 6-pot strip to unlock soft coral, mint, sky, and butter hues for your figurines.",
    accentClass: "bg-pastel-mint text-brand-sage",
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Sea & Animals",
  "Name Kits",
  "Vehicles",
  "Flowers",
  "Characters",
  "Festive & Fantasy",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "ocean-pals",
    title: "Ocean Pals Painting Set",
    category: "Sea & Animals",
    subtitle: "Dolphin, turtle, fish & shells",
    image: "/images/painting-sea-creatures.jpg",
    alt: "Child painting colourful plaster sea creatures including a dolphin, green turtle, starfish, and shells on a marble table",
    aspectClass: "aspect-[4/5]",
    badgeBg: "bg-pastel-peach text-ink",
  },
  {
    id: "custom-name-board",
    title: "Custom 3D Name Canvas Kit",
    category: "Name Kits",
    subtitle: "Personalised board + paints",
    image: "/images/custom-name-kit.jpg",
    alt: "Custom 3D name board reading RUTVIK with car, hippo, teddy bear, and 6-colour paint pots",
    aspectClass: "aspect-square",
    badgeBg: "bg-pastel-pink text-ink",
  },
  {
    id: "botanical-flowers",
    title: "Botanical Flower Collection",
    category: "Flowers",
    subtitle: "Daisies, roses & sunflowers",
    image: "/images/flower-mold-collection.jpg",
    alt: "Silicone floral mold next to 12 smooth cast flower figurines",
    aspectClass: "aspect-[4/5]",
    badgeBg: "bg-pastel-mint text-ink",
  },
  {
    id: "dino-adventure",
    title: "Dino & Jeep Adventure",
    category: "Sea & Animals",
    subtitle: "Dinosaurs, jeep & fruit",
    image: "/images/dino-adventure-set.jpg",
    alt: "Stegosaurus, brontosaurus, jeep, and watermelon slice figurines cast in smooth ivory plaster",
    aspectClass: "aspect-[5/4]",
    badgeBg: "bg-pastel-butter text-ink",
  },
  {
    id: "cartoon-duo",
    title: "Cartoon Character Duo",
    category: "Characters",
    subtitle: "Detailed character cast",
    image: "/images/character-mold-bheem.jpg",
    alt: "Silicone character mold and crisp Chhota Bheem and Chutki figurine",
    aspectClass: "aspect-[4/5]",
    badgeBg: "bg-pastel-peach text-ink",
  },
  {
    id: "festive-christmas",
    title: "Festive Holiday Quartet",
    category: "Festive & Fantasy",
    subtitle: "Tree, gingerbread & snowflake",
    image: "/images/festive-christmas-set.jpg",
    alt: "Christmas tree, gingerbread person, snowflake, and Santa hat figurines",
    aspectClass: "aspect-[4/5]",
    badgeBg: "bg-pastel-pink text-ink",
  },
  {
    id: "enchanted-fairy",
    title: "Enchanted Fairy Figurine",
    category: "Festive & Fantasy",
    subtitle: "Intricate winged keepsake",
    image: "/images/fairy-figurine.jpg",
    alt: "Detailed winged fairy figurine cast in smooth ivory plaster",
    aspectClass: "aspect-[4/3]",
    badgeBg: "bg-pastel-lavender text-ink",
  },
  {
    id: "vehicles-duo",
    title: "Bus & Truck Vehicle Duo",
    category: "Vehicles",
    subtitle: "Chunky easy-paint rides",
    image: "/images/vehicles-bus-truck.jpg",
    alt: "Plaster school bus and truck figurines side by side on green fabric",
    aspectClass: "aspect-[4/5]",
    badgeBg: "bg-pastel-butter text-ink",
  },
  {
    id: "school-bus",
    title: "Classic School Bus Cast",
    category: "Vehicles",
    subtitle: "Smooth kid-friendly shape",
    image: "/images/school-bus-figurine.jpg",
    alt: "Close-up of a smooth cast school bus figurine ready to paint",
    aspectClass: "aspect-[4/3]",
    badgeBg: "bg-pastel-sky text-ink",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "creativity",
    title: "Encourages Creativity",
    description:
      "Crisp, paint-ready figurines invite kids and adults to experiment with colours, shading, and storytelling.",
    bgClass: "bg-pastel-pink/55",
    iconBg: "bg-white",
    iconColor: "text-brand-coral",
    iconName: "sparkles",
  },
  {
    id: "screen-free",
    title: "Screen-Free Entertainment",
    description:
      "A refreshing hands-on alternative to tablets and phones that keeps minds happily focused and engaged.",
    bgClass: "bg-pastel-peach/65",
    iconBg: "bg-white",
    iconColor: "text-brand-tangerine",
    iconName: "smartphone-off",
  },
  {
    id: "all-ages",
    title: "Fun for Every Age Group",
    description:
      "Chunky vehicles and sea pals delight young kids, while intricate florals and fairies satisfy older creators.",
    bgClass: "bg-pastel-lavender/65",
    iconBg: "bg-white",
    iconColor: "text-brand-sienna",
    iconName: "users",
  },
  {
    id: "group-activities",
    title: "Great for Group Activities",
    description:
      "Ideal for birthday paint corners, school workshops, playdates, and joyful family craft tables.",
    bgClass: "bg-pastel-butter/65",
    iconBg: "bg-white",
    iconColor: "text-brand-gold",
    iconName: "party",
  },
  {
    id: "memorable-gifting",
    title: "Personalised & Memorable Gifts",
    description:
      "Custom 3D name boards and themed return gifts that feel thoughtful, personal, and genuinely fun to use.",
    bgClass: "bg-pastel-sky/65",
    iconBg: "bg-white",
    iconColor: "text-brand-tangerine",
    iconName: "gift",
  },
  {
    id: "relaxing-hobby",
    title: "A Relaxing Hands-On Hobby",
    description:
      "Picking up a brush and adding vibrant colours to smooth pieces offers a calm, rewarding creative pause.",
    bgClass: "bg-pastel-mint/70",
    iconBg: "bg-white",
    iconColor: "text-brand-sage",
    iconName: "coffee",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "custom-names",
    question: "Can I order a custom 3D name canvas board for any child's name?",
    answer:
      "Yes! Every name board is made to order with raised 3D letters spelling your chosen name, paired with cute themed figurines (like cars, teddies, hippos, or dinosaurs) and a 6-colour paint strip.",
  },
  {
    id: "bulk-return-gifts",
    question: "Do you take bulk orders for birthday return gifts and school events?",
    answer:
      "Absolutely. We curate themed kits and custom name sets for birthday return gifts, party activity tables, and school workshops. Reach out via the quote form or WhatsApp (+91 8200 3699 44) with your guest count and celebration date.",
  },
  {
    id: "themes-available",
    question: "What figurine themes are available to choose from?",
    answer:
      "Popular themes include Ocean Pals (dolphins, turtles, starfish, shells), Dinosaurs & Jeeps, School Bus & Vehicles, Botanical Flowers, Cartoon Characters, Fairies, and Festive Christmas sets.",
  },
  {
    id: "how-to-order",
    question: "How do I place an order or see recent creations?",
    answer:
      "You can message us directly on WhatsApp at +91 8200 3699 44, submit the quick enquiry form on this page, or browse our latest custom work on Instagram at @7art.house.",
  },
];
