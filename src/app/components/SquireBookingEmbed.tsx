import { useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router";
import { ArrowRight } from "lucide-react";
import { shopBookingUrl, shopSquireEmbedUrl } from "../config/shopInfo";

export type SquireBookingEmbedVariant = "page" | "home";

type SquireBookingEmbedProps = {
  variant?: SquireBookingEmbedVariant;
  className?: string;
};

/**
 * Iframe Squire. Sur l'accueil elle démarre après le chargement de la page,
 * pour laisser la photo et le texte passer en premier.
 */
export function SquireBookingEmbed({ variant = "page", className }: SquireBookingEmbedProps) {
  const location = useLocation();
  const reactId = useId();
  const hostRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(
    () => variant === "page" || (typeof window !== "undefined" && window.location.hash === "#reserver"),
  );
  const [embedToken] = useState(() => Date.now());
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (variant === "page" || location.hash === "#reserver") {
      setEnabled(true);
      return;
    }
    let idleId = 0;
    let timer = 0;
    const enable = () => setEnabled(true);
    const arm = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(enable, { timeout: 1600 });
      } else {
        timer = window.setTimeout(enable, 900);
      }
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      if (idleId) window.cancelIdleCallback(idleId);
      window.clearTimeout(timer);
    };
  }, [variant, location.hash]);

  const embedSrc = `${shopSquireEmbedUrl}&_qg=${embedToken}`;

  const hostClass =
    variant === "home"
      ? `reserve-squire-host home-squire-embed-host ${className ?? ""}`.trim()
      : `reserve-squire-host ${className ?? ""}`.trim();

  return (
    <div className="flex w-full flex-col">
      <div ref={hostRef} className={`relative ${hostClass}`} aria-label="Réservation en ligne">
        {!enabled && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-neutral-100 text-xs font-bold uppercase tracking-[0.2em] text-black/40">
            Réservation en ligne
          </div>
        )}
        {enabled && !showContent && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center bg-neutral-100 text-xs font-bold uppercase tracking-[0.2em] text-black/40"
            aria-live="polite"
          >
            Chargement de la réservation…
          </div>
        )}
        {enabled && (
          <iframe
            key={`${reactId}-${embedToken}`}
            src={embedSrc}
            title="Réservation Quartier Général"
            className="squire-booking-iframe"
            allow="geolocation; payment"
            onLoad={() => setShowContent(true)}
          />
        )}
      </div>
      <div className="border-t-2 border-black bg-neutral-50 px-4 py-3 sm:px-5 sm:py-4">
        <a
          href={shopBookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex w-full items-center justify-center gap-2 border-2 border-black bg-white px-4 py-3.5 text-center text-[0.65rem] font-black uppercase tracking-[0.14em] text-black transition-colors hover:bg-black hover:text-white sm:text-xs sm:tracking-wider"
        >
          <span>La réservation ne s&apos;affiche pas ? Réserver sur Squire</span>
          <ArrowRight
            size={16}
            className="shrink-0 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </a>
      </div>
    </div>
  );
}
