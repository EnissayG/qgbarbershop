import type { Dispatch, SetStateAction } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { motion } from "../lib/motionLite";
import { shopPhotos } from "../config/shopPhotos";
import { isMainNavActive, MAIN_NAV_ITEMS } from "../config/navigation";

type HeaderProps = {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>;
};

export function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  const location = useLocation();

  const textShadow = "[text-shadow:0_1px_10px_rgba(0,0,0,0.85),0_0_1px_rgba(0,0,0,0.9)]";

  return (
    <header className="fixed left-0 right-0 top-0 z-[100] w-full max-w-full">
      <nav
        className="nav-shell relative z-[130] mx-auto flex max-w-7xl items-center justify-between gap-4"
        aria-label="Navigation principale"
      >
        <Link
          to="/"
          className="shrink-0"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Accueil Quartier Général"
        >
          <img
            src={shopPhotos.logo}
            alt=""
            width={384}
            height={384}
            decoding="async"
            className="h-10 w-auto drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)] lg:h-12 xl:h-[3.25rem]"
          />
        </Link>

        <div className={`hidden min-w-0 items-center gap-x-4 xl:gap-x-7 lg:flex ${textShadow}`}>
          {MAIN_NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative whitespace-nowrap text-[0.7rem] font-bold uppercase tracking-wide transition-colors xl:text-sm xl:tracking-wider ${
                isMainNavActive(item.path, location.pathname, location.hash)
                  ? "text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {item.name}
              {isMainNavActive(item.path, location.pathname, location.hash) && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className={
            mobileMenuOpen
              ? "flex h-11 w-11 shrink-0 items-center justify-center bg-white text-black lg:hidden"
              : "flex h-11 w-11 shrink-0 items-center justify-center bg-black/45 text-white lg:hidden"
          }
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileMenuOpen ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.25} />}
        </button>
      </nav>
    </header>
  );
}
