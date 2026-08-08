import { MdLocationOn, MdPhone, MdEmail } from "react-icons/md";
import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";
import type { FooterColumnType, SocialLink } from "@/types";
import { SITE_PAGES } from "./navigation";

/** Columns rendered in the site footer. */
export const FOOTER_COLUMNS: FooterColumnType[] = [
  {
    heading: "Services",
    items: [
      { label: "Bike and Rickshaw rental" },
      { label: "Guided Tours of Lucca" },
      { label: "Guided Bike Tour of Lucca" },
      { label: "Trip In The Tuscan Hills" },
      { label: "Transportation With Luxury Cars" },
      { label: "Wine Tours By Bus With Guide" },
    ],
  },
  {
    heading: "Home",
    items: SITE_PAGES.map(({ name, url }) => ({ label: name, url })),
  },
  {
    heading: "Help",
    items: [
      { label: "Terms of Use", url: "#" },
      { label: "Privacy Policy", url: "#" },
    ],
  },
  {
    heading: "Contacts",
    withIcons: true,
    items: [
      { label: "Piazza Napoleone, Lucca, Tuscany", icon: MdLocationOn },
      { label: "+39 346 368 5708", icon: MdPhone },
      { label: "italiainlimo@gmail.com", icon: MdEmail },
    ],
  },
];

/** Social links rendered in the site footer. */
export const FOOTER_SOCIALS: SocialLink[] = [
  { label: "Twitter", url: "#", icon: FaTwitter },
  { label: "Facebook", url: "#", icon: FaFacebookF },
  { label: "Instagram", url: "#", icon: FaInstagram },
];
