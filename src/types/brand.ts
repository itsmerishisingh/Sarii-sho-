export interface StyledPiece {
  id: string;
  name: string;
  category: 'Saree' | 'Blouse' | 'Jewelry' | 'Potli' | 'Footwear';
  price: number;
  note: string;
  swatchColor: string;
}

export interface LookItem {
  id: string;
  title: string;
  weave: string;
  moodTag: string;
  price: number;
  image: string;
  description: string;
  pieces: StyledPiece[];
}

export interface MoodItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  filterTag: string;
}

export interface PosterSilkItem {
  id: string;
  title: string;
  line1: string;
  line2: string;
  weave: string;
  price: number;
  cardBg: string;
  textColor: string;
  image: string;
}

export interface RackSilkItem {
  id: string;
  name: string;
  weave: string;
  price: number;
  image: string;
  colorTag: string;
  lengthInfo: string;
}

export interface AtelierStat {
  value: string;
  label: string;
}

export interface StoreLocation {
  city: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
}

export interface BrandTheme {
  primary: string;
  primaryDark: string;
  accent: string;
  surface: string;
  ink: string;
}

export interface BrandConfig {
  id: string;
  name: string;
  originSubtitle: string;
  tagline: string;
  theme: BrandTheme;
  curtainImage: string;
  hero: {
    image: string;
    eyebrow: string;
    headlines: string[];
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    tickerItems: string[];
  };
  moodsSection: {
    eyebrow: string;
    heading: string;
    items: MoodItem[];
  };
  tryTheLook: {
    heading: string;
    subheading: string;
    looks: LookItem[];
  };
  pickASilk: {
    heading: string;
    subheading: string;
    items: PosterSilkItem[];
  };
  theRack: {
    heading: string;
    subheading: string;
    items: RackSilkItem[];
  };
  atelier: {
    eyebrow: string;
    heading: string;
    body: string;
    image: string;
    stats: AtelierStat[];
    craftNotes: string[];
  };
  stores: {
    eyebrow: string;
    heading: string;
    subheading: string;
    locations: StoreLocation[];
  };
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image?: string;
  swatchColor?: string;
  quantity: number;
}
