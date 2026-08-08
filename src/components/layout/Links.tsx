"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LinksProps } from "@/types";

/** Single nav link that highlights itself when it matches the current route. */
const Links = ({ name, url = "/", background = false }: LinksProps) => {
  const pathname = usePathname();
  const isActive = pathname === url;

  return (
    <div>
      <Link
        href={url}
        className={`
          text-base sm:text-lg lg:text-xl
          font-semibold
          text-white
          transition-all duration-300
          ${
            isActive
              ? "border-b-2 pb-1 border-[#FA8B02]"
              : ""
          }
          ${
            background
              ? "bg-[#FA8B02] px-5 sm:px-6 py-2 sm:py-2.5 rounded-[50px] hover:bg-[#e07a00]"
              : ""
          }
        `}
      >
        {name}
      </Link>
    </div>
  );
};

export default Links;
