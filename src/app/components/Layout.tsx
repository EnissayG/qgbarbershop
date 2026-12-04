import { Suspense, useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { isMainNavActive, MAIN_NAV_ITEMS } from "../config/navigation";
import { MOTION_LITE_QUERY } from "../lib/motionLite";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { purgeLegacySquire } from "../lib/purgeLegacySquire";
import { SeoJsonLd } from "./SeoJsonLd";

export function Layout() {
  const { pathname, hash } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [motionEpoch, setMotionEpoch] = useState(0);

  useEffect(() => {
    purgeLegacySquire();
    if (hash !== "#reserver") window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const lite = window.matchMedia(MOTION_LITE_QUERY);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      setMotionEpoch((n) => n + 1);
      if (desktop.matches) setMobileMenuOpen(false);
    };
    lite.addEventListener("change", onChange);
    desktop.addEventListener("change", onChange);
    return () => {
      lite.removeEventListener("change", onChange);
      desktop.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById("root");
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      overscroll: body.style.overscrollBehavior,
      htmlBg: html.style.backgroundColor,
      bodyBg: body.style.backgroundColor,
      rootBg: root?.style.backgroundColor ?? "",
    };

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    html.style.backgroundColor = "#000000";
    body.style.backgroundColor = "#000000";
    if (root) root.style.backgroundColor = "#000000";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      html.style.overflow = prev.htmlOverflow;
      body.style.overflow = prev.bodyOverflow;
      body.style.overscrollBehavior = prev.overscroll;
      html.style.backgroundColor = prev.htmlBg;
      body.style.backgroundColor = prev.bodyBg;
      if (root) root.style.backgroundColor = prev.rootBg;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex w-full max-w-full flex-col bg-white" data-motion-epoch={motionEpoch}>
      <SeoJsonLd />
      <Header mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="mobile-menu-overlay flex flex-col overscroll-none pl-[max(1.5rem,calc(env(safe-area-inset-left,0px)+0.75rem))] pr-[max(1.5rem,calc(env(safe-area-inset-right,0px)+0.75rem))] pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] pt-[max(5.5rem,calc(env(safe-area-inset-top,0px)+3.5rem))] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <nav
            className="my-auto flex w-full max-w-sm flex-col gap-2"
            onClick={(event) => event.stopPropagation()}
            aria-label="Navigation mobile"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isMainNavActive(item.path, pathname, hash);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block border px-4 py-3.5 text-center text-lg font-black uppercase tracking-wide transition-colors ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-white/25 bg-transparent text-white hover:border-white hover:bg-white/10"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      <main className="min-w-0 w-full bg-white">
        <Suspense fallback={<div className="min-h-[50vh] bg-white" aria-hidden />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
