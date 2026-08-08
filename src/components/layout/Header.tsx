import Image from "next/image";
import Links from "./Links";
import HeaderMenu from "./HeaderMenu";
import { HEADER_NAV_LINKS } from "@/data/navigation";

/**
 * Site header: logo, desktop navigation, and the interactive
 * `HeaderMenu` (auth buttons + mobile menu + auth modal). Stays a
 * Server Component since only `HeaderMenu` needs client-side state.
 */
const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-[#FFFFFF33] px-6 sm:px-10 lg:px-20 py-5">
      <div className="flex items-center justify-between">

        <Image
          src="/assets/images/logo.png"
          alt="Logo"
          width={130}
          height={100}
          className="w-12.5 md:w-20 lg:w-32.5 h-auto"
        />

        <nav className="hidden lg:flex items-center lg:gap-7">
          {HEADER_NAV_LINKS.map((link) => (
            <Links key={link.name} name={link.name} url={link.url} />
          ))}
        </nav>

        <HeaderMenu links={HEADER_NAV_LINKS} />

      </div>
    </header>
  );
};

export default Header;
