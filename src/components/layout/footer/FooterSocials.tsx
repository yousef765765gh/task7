import Link from "next/link";
import type { SocialLink } from "@/types";

interface FooterSocialsProps {
  heading?: string;
  socials: SocialLink[];
}

/** Social media icon links shown as the last column of the site footer. */
const FooterSocials = ({ heading = "Social Media", socials }: FooterSocialsProps) => (
  <div>
    <h4 className="text-white font-extrabold mb-4 text-lg">{heading}</h4>
    <div className="flex items-center gap-0.5 flex-wrap">
      {socials.map(({ label, url, icon: Icon }) => (
        <Link
          key={label}
          href={url}
          aria-label={label}
          className="w-10 h-10 rounded-full bg-[#FA8B02] flex items-center justify-center hover:bg-[#e07a00] transition-colors duration-200"
        >
          <Icon size={25} color="#333333" />
        </Link>
      ))}
    </div>
  </div>
);

export default FooterSocials;
