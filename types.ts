export interface BrandThemeConfig {
  id: string;
  colors: {
    bgPrimary: string;
    bgSecondary: string;
    bgContrast: string;
    textPrimary: string;
    textMuted: string;
    textContrast: string;
    textContrastMuted: string;
    accent: string;
  };
  typography: {
    displayFont: string;
    bodyFont: string;
    monoFont: string;
  };
}

export interface MediaAsset {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  aspectClass?: string;
  objectPosition?: string;
}

export interface GalleryItem extends MediaAsset {
  id: string;
  category: 'cortes' | 'ambiente' | 'ritual' | 'cultura';
  title: string;
  subtitle: string;
  layoutSpan: 'tall' | 'wide' | 'standard';
  pendingRealPhotoNote?: boolean;
}

export interface BrandMediaConfig {
  heroBackground: MediaAsset;
  aboutPortrait: MediaAsset;
  gallery: GalleryItem[];
}

export interface ServiceItem {
  id: string;
  index: string;
  category: 'cabelo' | 'barba' | 'combos' | 'acabamentos';
  name: string;
  description: string;
  duration?: string;
  /** Deixe como undefined quando o preço ainda precisar de confirmação. */
  price?: number;
  priceLabel?: string;
  pendingConfirmation?: boolean;
}

export interface OpeningHourRow {
  days: string;
  hours: string;
  closed?: boolean;
}

export interface UnitLocation {
  id: string;
  label: string;
  neighborhood: string;
  city: string;
  address: string;
  postalCode?: string;
  whatsappDigits: string;
  whatsappDisplay: string;
  mapsQuery: string;
  hours: OpeningHourRow[];
  /** Ex.: link direto do Linktree, Trinks, AppBarber ou Booksy. */
  bookingUrl?: string;
  pendingConfirmation?: boolean;
  notes?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  unitId?: string;
  photo?: MediaAsset;
  instagramHandle?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface BarbershopConfig {
  slug: string;
  name: string;
  legalName: string;
  /** Se fornecido, substitui o emblema arquitetônico vetorial no header e footer. */
  logoUrl?: string;
  tagline: string;
  taglinePendingConfirmation?: boolean;
  heroEyebrow: string;
  heroDescription: string;
  instagramHandle: string;
  instagramUrl: string;
  /** Plataforma externa de agendamento (opcional). Se vazia, usa fluxo direto via WhatsApp. */
  externalBookingUrl?: string;
  externalBookingLabel?: string;
  navigation: NavItem[];
  about: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    pillars: Array<{
      index: string;
      title: string;
      description: string;
    }>;
  };
  servicesNote: string;
  services: ServiceItem[];
  galleryCategories: Array<{
    id: 'todos' | 'cortes' | 'ambiente' | 'ritual' | 'cultura';
    label: string;
  }>;
  teamSection: {
    kicker: string;
    heading: string;
    description: string;
    pendingNote: string;
    members: TeamMember[];
  };
  units: UnitLocation[];
  footerNote: string;
  /** Lista de itens comerciais a confirmar antes do lançamento oficial. */
  pendingChecklist: string[];
}
