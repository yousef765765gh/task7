import { ReactNode } from "react";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

/** A single labelled statistic, e.g. shown in the "About" section ("20+ Years Experience"). */
export interface Stat {
  value: string;
  label: string;
}

export interface AboutSectionProps {
  badge?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  stats?: Stat[];
}

/** An icon + title card used by `StatsSection` (distinct from the value/label `Stat` above). */
export interface StatsItem {
  id: number;
  image: string;
  title: string;
}

export interface StatsSectionProps {
  backgroundImage: string;
  stats: StatsItem[];
  className?: string;
}

export interface StatCardProps {
  image: string;
  title: string;
  className?: string;
}

export interface HeroProps {
  children: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  contentClassName?: string;
}

export interface TitleProps {
  title: string;
  description: string;
}

/** A single header/footer navigation entry. */
export interface NavLink {
  name: string;
  url: string;
}

export interface LinksProps {
  name: string;
  url?: string;
  background?: boolean;
}

export interface ContentSectionProps {
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  /** Tailwind classes controlling the section's container height (varies per background image). */
  heightClassName?: string;
  /** Tailwind classes controlling the position/fit of the decorative right-side image. */
  imageClassName?: string;
}

export interface Service {
  id: number;
  image: string;
  title: string;
  description: string;
}

export interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  className?: string;
}

export interface ServicesSectionProps {
  services: Service[];
  className?: string;
}

export interface TestimonialCardProps {
  name: string;
  image: string;
  review: string;
}

export interface Testimonial {
  id: number;
  name: string;
  image: string;
  review: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPage: number;
  pageKey: string;
}

export interface Destination {
  id: number;
  image: string;
  title: string;
  price: string;
  day: string;
  people: string;
  description: string;
}

export interface DestinationCardProps {
  image: string;
  title: string;
  price: string;
  day: string;
  people: string;
  description: string;
}

/** A single perk/feature line listed inside a pricing card, e.g. "Guaranteed Support". */
export interface Feature {
  id: number;
  image: string;
  text: string;
}

export interface Package {
  id: number;
  image: string;
  title: string;
  price: number;
  features: Feature[];
}

export interface PricingSectionProps {
  packages: Package[];
}

export interface PricingCardProps {
  image: string;
  title: string;
  price: number;
  features: Feature[];
}

export interface ParamsProps {
  searchParams: Promise<{
    destinations?: string;
    testimonials?: string;
  }>;
}

export interface ColumnItem {
  label: string | number;
  url?: string;
  icon?: IconType;
}

export interface FooterColumnType {
  heading: string;
  items: ColumnItem[];
  withIcons?: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: IconType;
}

export interface FooterProps {
  logoSrc?: string;
  logoAlt?: string;
  columns?: FooterColumnType[];
  socials?: SocialLink[];
  copyright?: string;
}

/** One field shown in the home hero's booking/search card. */
export interface SearchFieldData {
  id: number;
  label: string;
  placeholder: string;
  image: string;
}

/** One tab ("Public Tours" / "Private Tours") in the search card. */
export interface SearchTabData {
  id: number;
  title: string;
  icon: LucideIcon;
}

/** One field shown in the "Book Now" form. */
export interface BookingFormFieldData {
  id: number;
  label: string;
  placeholder: string;
  type?: string;
  icon?: IconType;
}
