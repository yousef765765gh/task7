"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { AUTH_MODAL_CONFIG, AUTH_FIELD_META, type AuthTab } from "@/data/authModal";

interface AuthModalProps {
  initialTab?: AuthTab;
  onClose: () => void;
}

/** Login / Sign up modal, opened from the header's auth buttons. */
const AuthModal = ({ initialTab = "login", onClose }: AuthModalProps) => {
  const [tab, setTab] = useState<AuthTab>(initialTab);
  const cfg = AUTH_MODAL_CONFIG[tab];

  return (
    <div
      className="fixed inset-0 z-9999 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-[92%] max-w-sm sm:w-96 px-5 py-5 sm:px-7 sm:py-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-[#333333]">{cfg.title}</h2>
          <button
            onClick={onClose}
            className="text-[#33333333] hover:text-[#333333] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>

          {cfg.fields.map((field) => {
            if (field === "terms") return (
              <label key="terms" className="flex items-center gap-2 text-[#33333399] cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 accent-[#FA8B02] cursor-pointer" />
                <span className="text-xs font-normal">
                  I agree with{" "}
                  <span className="text-[#FA8B02] hover:underline cursor-pointer">Terms</span>
                  {" "}and{" "}
                  <span className="text-[#FA8B02] hover:underline cursor-pointer">Privacy</span>
                </span>
              </label>
            )

            const meta = AUTH_FIELD_META[field];

            return (
              <div key={field} className="flex flex-col gap-1">
                <label className="text-lg font-semibold text-[#33333399]">{meta.label}</label>
                <input
                  type={meta.type}
                  placeholder={meta.placeholder}
                  className="w-full border border-[#3333333f] rounded-lg px-3 py-2 text-[#333333] outline-none focus:border-[#FA8B02] transition-colors"
                />
                {field === "password" && cfg.forgotPassword && (
                  <span className="text-sm text-[#33333399] self-end cursor-pointer hover:underline">
                    Forgot your password?
                  </span>
                )}
              </div>
            )
          })}


          <Button buttonText={cfg.submit} className="text-sm w-full text-white py-2.5 px-6"/>

          <p className="text-center text-[#333333]">or</p>

          <button
            type="button"
            className="flex items-center gap-16 border text-[#33333399] border-[#33333333] rounded-[50px] py-2.5 px-6 text-sm font-semibold hover:bg-black/7 transition-colors cursor-pointer"
          >
            <GoogleIcon />
            {cfg.google}
          </button>

          <p className="text-center font-semibold text-[#333333] mt-1">
            {cfg.footer.text}{" "}
            <button
              type="button"
              onClick={() => setTab(cfg.footer.switchTo)}
              className="text-[#FA8B02] hover:underline cursor-pointer"
            >{cfg.footer.cta}</button>
          </p>

        </form>
      </div>
    </div>
  )
}

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.84l6.1-6.1C34.46 3.05 29.5 1 24 1 14.82 1 7.01 6.48 3.44 14.26l7.13 5.54C12.3 13.67 17.67 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.52 24.5c0-1.64-.15-3.22-.42-4.75H24v9h12.68c-.55 2.97-2.18 5.48-4.64 7.17l7.13 5.54C43.36 37.53 46.52 31.45 46.52 24.5z"/>
    <path fill="#FBBC05" d="M10.57 28.2A14.45 14.45 0 0 1 9.5 24c0-1.46.21-2.88.57-4.2L2.94 14.26A23.93 23.93 0 0 0 0 24c0 3.87.92 7.53 2.94 10.74l7.63-6.54z"/>
    <path fill="#34A853" d="M24 47c5.5 0 10.46-1.82 14.17-4.93l-7.13-5.54C28.97 38.44 26.6 39.5 24 39.5c-6.33 0-11.7-4.17-13.43-9.8l-7.13 5.54C7.01 43.52 14.82 47 24 47z"/>
  </svg>
)

export default AuthModal
