"use client";

import { IoChevronDown } from "react-icons/io5";
import type { AuthTab } from "@/data/authModal";

interface HeaderAuthButtonsProps {
  onOpenModal: (tab: AuthTab) => void;
}

/** Language selector + Login/Sign Up buttons shown in the header. */
const HeaderAuthButtons = ({ onOpenModal }: HeaderAuthButtonsProps) => {
  return (
    <div className="flex items-center gap-4 sm:gap-3">
      <div className="flex justify-center items-center text-[#FFFFFF] text-lg">
        <p>Eng</p>
        <span>
          <IoChevronDown />
        </span>
      </div>

      <button
        onClick={() => onOpenModal("login")}
        className="cursor-pointer text-base sm:text-lg lg:text-xl font-semibold text-white transition-all duration-300"
      >
        Login
      </button>

      <button
        onClick={() => onOpenModal("signup")}
        className="cursor-pointer text-base sm:text-lg lg:text-xl font-semibold text-white bg-[#FA8B02] px-4 sm:px-5 py-1 sm:py-2 rounded-[50px] hover:bg-[#e07a00] transition-all duration-300 whitespace-nowrap"
      >
        Sign Up
      </button>
    </div>
  );
};

export default HeaderAuthButtons;
