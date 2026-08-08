import Image from "next/image";
import type { FooterProps } from "@/types";
import { FOOTER_COLUMNS, FOOTER_SOCIALS } from "@/data/footer";
import FooterColumn from "./footer/FooterColumn";
import FooterSocials from "./footer/FooterSocials";

/** Site-wide footer: logo, link columns, socials, and copyright line. */
const Footer = ({
  logoSrc = "/assets/images/logo.png",
  logoAlt = "Tours to Tuscany",
  columns = FOOTER_COLUMNS,
  socials = FOOTER_SOCIALS,
  copyright = `Copyright © ${new Date().getFullYear()}.  All rights reserved.`,
}: FooterProps) => (
  <footer className="pt-10 md:pt-28">
    <div className="bg-[#333333]">
      <div className="max-w-300 mx-auto px-5 pt-10 pb-8">
        <div className="mb-8">
          <Image src={logoSrc} alt={logoAlt} width={130} height={130} />
        </div>

        <div className="border-t border-white/10 mb-8" />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_2fr_1fr] gap-10">
          {columns.map((col) => (
            <FooterColumn key={col.heading} {...col} />
          ))}
          <FooterSocials socials={socials} />
        </div>
      </div>

      <div className="border-t border-white/10 mb-8 max-w-300 mx-auto px-5" />
      <p className="text-center text-white py-5">{copyright}</p>

    </div>
  </footer>
);

export default Footer;
