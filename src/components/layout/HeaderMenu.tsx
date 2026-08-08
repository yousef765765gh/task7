"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Links from "./Links";
import HeaderAuthButtons from "./HeaderAuthButtons";
import AuthModal from "./AuthModal";
import type { AuthTab } from "@/data/authModal";
import type { NavLink } from "@/types";

interface HeaderMenuProps {
  links: NavLink[];
}

/**
 * The interactive part of the header: desktop auth buttons, the mobile
 * burger toggle, the mobile nav overlay, and the login/signup modal.
 * Kept separate from `Header` so the rest of the header can stay a
 * Server Component.
 */
const HeaderMenu = ({ links }: HeaderMenuProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<AuthTab | null>(null);

  return (
    <>
      <div className="hidden lg:flex">
        <HeaderAuthButtons onOpenModal={setModal} />
      </div>

      <button
        className="lg:hidden text-white"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={30} /> : <Menu size={30} />}
      </button>

      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#1a1a1a]/90 backdrop-blur-sm flex flex-col gap-5 px-6 py-8">
          {links.map((link) => (
            <Links key={link.name} name={link.name} url={link.url} />
          ))}

          <div className="border-t border-white/20 pt-5">
            <HeaderAuthButtons onOpenModal={setModal} />
          </div>
        </div>
      )}

      {modal && <AuthModal initialTab={modal} onClose={() => setModal(null)} />}
    </>
  );
};

export default HeaderMenu;
