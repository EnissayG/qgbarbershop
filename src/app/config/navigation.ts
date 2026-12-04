export function isMainNavActive(path: string, pathname: string, hash: string) {
  if (path === "/#reserver") {
    return pathname === "/" && hash === "#reserver";
  }
  return pathname === path;
}

export const MAIN_NAV_ITEMS = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Réservation", path: "/#reserver" },
  { name: "Équipe", path: "/equipe" },
  { name: "Formations", path: "/formations" },
  { name: "Contact", path: "/contact" },
] as const;
