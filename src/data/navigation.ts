import type { NavLink } from "@/types";

/**
 * Core site pages, shared between the header navigation and the footer's
 * "Home" column so both stay in sync.
 */
export const SITE_PAGES: NavLink[] = [
  { name: "Home", url: "/" },
  { name: "About Us", url: "/about" },
  { name: "Tour Packages", url: "/packages" },
];

/** Header navigation: site pages plus the Contact Us link. */
export const HEADER_NAV_LINKS: NavLink[] = [
  ...SITE_PAGES,
  { name: "Contact Us", url: "/contact" },
];
