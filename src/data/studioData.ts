export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  iconName: 'shield' | 'layers' | 'armchair' | 'droplets' | 'sun' | 'gem';
}

export interface PackageItem {
  id: string;
  tier: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  features: string[];
  priceLabel: string;
  whatsappPrompt: string;
}

export interface TransformationCase {
  id: string;
  title: string;
  category: 'Paint Correction' | 'Ceramic & PPF' | 'Interior Craft';
  vehicleSample: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  image: string;
  imageAlt: string;
  swirlIntensity: 'high' | 'medium' | 'subtle';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Paint Correction' | 'Ceramic & PPF' | 'Interior Craft';
  caption: string;
  image: string;
  imageAlt: string;
}

export interface DifferenceFeature {
  number: string;
  title: string;
  description: string;
  iconName: 'eye' | 'award' | 'wrench' | 'sparkles' | 'heart' | 'calendar';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  vehicle: string;
  serviceUsed: string;
  sampleLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_IMAGES = {
  heroPorsche: '/src/assets/images/hero_porsche_studio_1795853676290.jpg',
  aboutBay: '/src/assets/images/about_detailing_bay_1795853676380.jpg',
  ceramicBeading: '/src/assets/images/service_ceramic_coating_1795853676254.jpg',
  ppfInstall: '/src/assets/images/service_ppf_film_1795853677924.jpg',
  interiorCabin: '/src/assets/images/service_interior_detail_1795853678507.jpg',
  mirrorPolish: '/src/assets/images/service_mirror_polish_1795853678467.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'ceramic-coating',
    number: '01',
    title: 'Ceramic Coating',
    subtitle: 'Hydrophobic Surface Armor',
    description:
      'High-solids SiO2 and graphene-infused nanoceramic layering engineered to lock in deep liquid gloss while shielding clear coat from Lahore dust, UV radiation, and acid rain.',
    highlights: ['Extreme Hydrophobicity', 'UV & Chemical Shield', 'Deep Wet Gloss'],
    image: STUDIO_IMAGES.ceramicBeading,
    imageAlt: 'Water droplets beading uniformly on black ceramic-coated paint',
    iconName: 'shield',
  },
  {
    id: 'ppf',
    number: '02',
    title: 'Paint Protection Film (PPF)',
    subtitle: 'Self-Healing Impact Defense',
    description:
      'Precision-fitted, optically invisible aliphatic polyurethane film designed to absorb stone chips, road rash, and parking abrasions with heat-activated self-healing properties.',
    highlights: ['Wrapped Edges', 'Self-Healing Topcoat', 'Rock Chip Protection'],
    image: STUDIO_IMAGES.ppfInstall,
    imageAlt: 'Master technician applying clear paint protection film to a black sports car fender',
    iconName: 'layers',
  },
  {
    id: 'interior-detailing',
    number: '03',
    title: 'Interior Detailing',
    subtitle: 'Bespoke Cabin Restoration',
    description:
      'Deep steam sanitization, pH-neutral Nappa leather cleansing, Alcantara brushing, and matte OEM-finish conditioning that leaves every touchpoint spotless and odor-free.',
    highlights: ['Leather Conditioning', 'Steam Sanitization', 'OEM Matte Finish'],
    image: STUDIO_IMAGES.interiorCabin,
    imageAlt: 'Conditioned luxury sports car cabin with perforated leather seats and carbon trim',
    iconName: 'armchair',
  },
  {
    id: 'exterior-detailing',
    number: '04',
    title: 'Exterior Detailing',
    subtitle: 'Multi-Stage Decontamination',
    description:
      'Two-bucket snow-foam wash, iron fallout dissolution, clay-bar decontamination, wheel-barrel deep cleaning, and satin tire dressing performed under strict studio lighting.',
    highlights: ['pH-Neutral Wash', 'Iron & Tar Removal', 'Wheel & Caliper Care'],
    image: STUDIO_IMAGES.heroPorsche,
    imageAlt: 'Obsidian black Porsche 911 GT3 inside a luxury detailing studio after exterior detailing',
    iconName: 'droplets',
  },
  {
    id: 'paint-correction',
    number: '05',
    title: 'Paint Correction',
    subtitle: 'Swirl & Defect Elimination',
    description:
      'Measured multi-stage machine compounding and micro-finishing that permanently removes wash swirls, holograms, oxidation, and light clear-coat etching to restore optical clarity.',
    highlights: ['Depth Gauge Verified', 'Swirl & Haze Removal', 'True Mirror Reflection'],
    image: STUDIO_IMAGES.aboutBay,
    imageAlt: 'Detailer machine-polishing a black luxury coupe door under studio inspection lighting',
    iconName: 'sun',
  },
  {
    id: 'premium-car-polishing',
    number: '06',
    title: 'Premium Car Polishing',
    subtitle: 'Showroom Gloss Enhancement',
    description:
      'Refined jeweling polish and luxury carnauba or synthetic sealant finishing tailored to awaken rich metallic flake, darken black finishes, and deliver crisp showroom reflections.',
    highlights: ['Jeweling Polish', 'Rich Metallic Depth', 'Silky Paint Slickness'],
    image: STUDIO_IMAGES.mirrorPolish,
    imageAlt: 'Mirror-polished obsidian black Mercedes-AMG sedan under warm champagne studio light',
    iconName: 'gem',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'essential-care',
    tier: 'Tier 01 · Studio Maintenance',
    title: 'ESSENTIAL CARE',
    subtitle: 'Refined upkeep designed to preserve your vehicle’s daily cleanliness and finish.',
    features: [
      'Exterior wash',
      'Interior vacuum',
      'Dashboard cleaning',
      'Tyre cleaning',
    ],
    priceLabel: 'CONTACT FOR PRICING',
    whatsappPrompt:
      'Hello Zeenat Car Detailing, I would like pricing and availability for the ESSENTIAL CARE package.',
  },
  {
    id: 'premium-detail',
    tier: 'Tier 02 · Most Requested',
    title: 'PREMIUM DETAIL',
    subtitle: 'Comprehensive interior rejuvenation paired with exterior gloss enhancement.',
    featured: true,
    features: [
      'Essential services',
      'Interior deep cleaning',
      'Exterior polishing',
      'Gloss enhancement',
    ],
    priceLabel: 'CONTACT FOR PRICING',
    whatsappPrompt:
      'Hello Zeenat Car Detailing, I would like pricing and availability for the PREMIUM DETAIL package.',
  },
  {
    id: 'ultimate-protection',
    tier: 'Tier 03 · Flagship Preservation',
    title: 'ULTIMATE PROTECTION',
    subtitle: 'Tailored preservation combining deep detailing with long-term surface protection.',
    features: [
      'Premium detailing',
      'Ceramic coating consultation',
      'PPF consultation',
      'Premium exterior treatment',
    ],
    priceLabel: 'CONTACT FOR PRICING',
    whatsappPrompt:
      'Hello Zeenat Car Detailing, I would like to schedule a consultation and get pricing for ULTIMATE PROTECTION.',
  },
];

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: 'swirl-elimination',
    title: 'Multi-Stage Paint Correction',
    category: 'Paint Correction',
    vehicleSample: 'Sample Demonstration · Obsidian Coupe Finish',
    summary:
      'Demonstrates the removal of automated-wash spiderwebbing and oxidation haze to restore razor-sharp overhead reflection.',
    beforeLabel: 'Before · Wash Swirls & Haze',
    afterLabel: 'After · Corrected Mirror Clarity',
    image: STUDIO_IMAGES.mirrorPolish,
    imageAlt: 'Before and after paint correction comparison on black luxury sedan finish',
    swirlIntensity: 'high',
  },
  {
    id: 'ceramic-gloss-depth',
    title: 'Ceramic Hydrophobic Depth',
    category: 'Ceramic & PPF',
    vehicleSample: 'Sample Demonstration · Treated Clear Coat',
    summary:
      'Illustrates dull, flat surface tension transformed into high-contact-angle water beading and deep obsidian gloss.',
    beforeLabel: 'Before · Untreated Paint Surface',
    afterLabel: 'After · 9H Ceramic Depth',
    image: STUDIO_IMAGES.ceramicBeading,
    imageAlt: 'Before and after ceramic coating hydrophobic gloss comparison',
    swirlIntensity: 'medium',
  },
  {
    id: 'studio-restoration',
    title: 'Signature Exterior Restoration',
    category: 'Paint Correction',
    vehicleSample: 'Sample Demonstration · Full Studio Finish',
    summary:
      'Highlights the contrast between dulled road-film paintwork and a freshly jeweled, studio-lit clear coat.',
    beforeLabel: 'Before · Road Film & Dullness',
    afterLabel: 'After · Showroom Reflection',
    image: STUDIO_IMAGES.heroPorsche,
    imageAlt: 'Before and after studio exterior detailing comparison on black sports coupe',
    swirlIntensity: 'subtle',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Obsidian Coupe · Studio Light Reflection',
    category: 'Paint Correction',
    caption: 'Sample studio showcase demonstrating high-definition linear reflection clarity.',
    image: STUDIO_IMAGES.heroPorsche,
    imageAlt: 'Black sports coupe inside dark architectural detailing studio',
  },
  {
    id: 'gal-2',
    title: '9H Hydrophobic Water Beading',
    category: 'Ceramic & PPF',
    caption: 'Sample macro study illustrating uniform surface tension on coated clear coat.',
    image: STUDIO_IMAGES.ceramicBeading,
    imageAlt: 'Macro water droplets on ceramic coated black paint',
  },
  {
    id: 'gal-3',
    title: 'Precision PPF Edge Alignment',
    category: 'Ceramic & PPF',
    caption: 'Sample film installation showcase highlighting seamless fender contour fitting.',
    image: STUDIO_IMAGES.ppfInstall,
    imageAlt: 'Transparent paint protection film application on front fender',
  },
  {
    id: 'gal-4',
    title: 'Nappa & Alcantara Cabin Craft',
    category: 'Interior Craft',
    caption: 'Sample interior detail showing non-greasy matte leather and stitched trim care.',
    image: STUDIO_IMAGES.interiorCabin,
    imageAlt: 'Clean conditioned luxury car interior cabin',
  },
  {
    id: 'gal-5',
    title: 'Rotary & Dual-Action Correction',
    category: 'Paint Correction',
    caption: 'Sample studio workflow under calibrated defect-inspection lighting.',
    image: STUDIO_IMAGES.aboutBay,
    imageAlt: 'Technician polishing luxury black coupe door in studio',
  },
  {
    id: 'gal-6',
    title: 'Champagne Gold Clear-Coat Depth',
    category: 'Paint Correction',
    caption: 'Sample rear-quarter finish study after multi-stage jeweling polish.',
    image: STUDIO_IMAGES.mirrorPolish,
    imageAlt: 'Gloss black luxury sedan rear quarter reflection in studio',
  },
];

export const WHY_CHOOSE_US: DifferenceFeature[] = [
  {
    number: '01',
    title: 'Attention to Detail',
    description:
      'Every emblem recess, window seal, lug barrel, and leather seam receives deliberate, unhurried studio care.',
    iconName: 'eye',
  },
  {
    number: '02',
    title: 'Quality-Focused Products',
    description:
      'We use pH-balanced cleaners, micro-milled compounds, and trusted protective formulations safe for delicate OEM finishes.',
    iconName: 'award',
  },
  {
    number: '03',
    title: 'Professional Care',
    description:
      'Controlled lighting, clean microfiber protocols, and disciplined multi-step processes protect your vehicle from wash-induced marring.',
    iconName: 'wrench',
  },
  {
    number: '04',
    title: 'Premium Finishing',
    description:
      'Calibrated gloss enhancement and crisp, non-greasy interior conditioning elevate both visual presence and cabin comfort.',
    iconName: 'sparkles',
  },
  {
    number: '05',
    title: 'Customer Satisfaction',
    description:
      'Transparent walk-around inspections before and after every appointment ensure the delivered result exceeds expectations.',
    iconName: 'heart',
  },
  {
    number: '06',
    title: 'Convenient Booking',
    description:
      'Reserve your studio bay in seconds via our direct WhatsApp concierge with tailored recommendations for your vehicle.',
    iconName: 'calendar',
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      'Sample Review Placeholder: Replaced with verified client feedback upon launch. Example — The paint correction removed years of swirl marks from my black sedan, leaving a deeper gloss than delivery day.',
    author: 'Sample Client A.',
    vehicle: 'Executive Sedan Owner · Lahore',
    serviceUsed: 'Paint Correction & Ceramic Coating',
    sampleLabel: 'Sample Testimonial · Replace with Verified Client Review',
  },
  {
    id: 'sample-2',
    quote:
      'Sample Review Placeholder: Replaced with verified client feedback upon launch. Example — Clean studio atmosphere, punctual WhatsApp scheduling, and spotless leather conditioning without any oily residue.',
    author: 'Sample Client B.',
    vehicle: 'Luxury SUV Owner · Lahore',
    serviceUsed: 'Interior Detailing & Premium Detail',
    sampleLabel: 'Sample Testimonial · Replace with Verified Client Review',
  },
  {
    id: 'sample-3',
    quote:
      'Sample Review Placeholder: Replaced with verified client feedback upon launch. Example — Seamless PPF edges around the front bumper and headlights. You cannot even tell the protective film is there.',
    author: 'Sample Client C.',
    vehicle: 'Performance Coupe Owner · Lahore',
    serviceUsed: 'Paint Protection Film (PPF)',
    sampleLabel: 'Sample Testimonial · Replace with Verified Client Review',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is the difference between Ceramic Coating and Paint Protection Film (PPF)?',
    answer:
      'Ceramic coating chemically bonds to your clear coat to deliver intense gloss, UV resistance, and effortless water-beading against dust and light contaminants. Paint Protection Film (PPF) is a thicker, self-healing urethane layer engineered to physically absorb stone chips, highway debris, and light scratches. Many Lahore owners pair PPF on high-impact front panels with ceramic coating over the entire vehicle.',
  },
  {
    id: 'faq-2',
    question: 'How long does a full detailing or paint correction appointment take?',
    answer:
      'Essential Care appointments are typically completed within a few hours, whereas Premium Detail packages require a full studio day. Multi-stage Paint Correction, Ceramic Coating, and PPF installations typically take 1 to 4 days depending on paint condition and curing requirements.',
  },
  {
    id: 'faq-3',
    question: 'Is machine paint correction safe for factory clear coat?',
    answer:
      'Yes, when performed properly. Before polishing begins, we inspect paint clarity and select the least aggressive pad-and-compound combination required to safely level defects while preserving long-term clear-coat integrity.',
  },
  {
    id: 'faq-4',
    question: 'Why are package prices listed as Contact for Pricing?',
    answer:
      'Every vehicle varies in size, paint hardness, and current surface condition—from compact sports coupes to full-size luxury SUVs. Reaching out via WhatsApp allows our studio team to provide an accurate, tailored quote based on your exact car model and goals.',
  },
  {
    id: 'faq-5',
    question: 'How does WhatsApp booking confirmation work?',
    answer:
      'Simply complete the booking form with your name, phone number, car model, desired service, and preferred date. Clicking submit generates a structured booking message straight to our WhatsApp concierge so our team can confirm bay availability right away.',
  },
];
