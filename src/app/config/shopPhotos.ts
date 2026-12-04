/**
 * Photos réelles du QG, fichiers dans public/assets/shop/
 */
const b = "/assets/shop";

/** Instagram officiel du salon (co-proprio KG & Benz) */
export const shopInstagramUrl = "https://www.instagram.com/quartiergeneralbarbershop/";

export const shopPhotos = {
  logo: `${b}/qg-logo.webp`,
  /** Grande image d'accueil (hors carrousel, usage marketing / print) */
  heroBanner: `${b}/hero-banner.webp`,
  /** Carousel accueil, série actuelle du salon */
  carousel: [
    `${b}/carousel-01.png`,
    `${b}/carousel-02.png`,
    `${b}/carousel-03.png`,
    `${b}/carousel-04.png`,
    `${b}/carousel-05.png`,
    `${b}/carousel-06.png`,
  ],
  homeAbout: `${b}/about-atmosphere.webp`,
  gallery: [
    `${b}/gallery-result-01.webp`,
    `${b}/gallery-result-02.webp`,
    `${b}/gallery-result-03.webp`,
    `${b}/gallery-result-04.webp`,
  ],
  contactHero: `${b}/shop-floor.webp`,
  /** Affiche / visuel formation officielle */
  formationFlyer: `${b}/formation-flyer.webp`,
  squad: {
    kg: `${b}/squad-kg.webp`,
    benz: `${b}/squad-benz.webp`,
    lennox: `${b}/squad-lennox.webp`,
    hauzoftanz: `${b}/squad-hauzoftanz.webp`,
    shuyacutz: `${b}/squad-shuyacutz.webp`,
    magickevcuts: `${b}/squad-magickevcuts.webp`,
    doncruzcuts: `${b}/squad-doncruzcuts.webp`,
  },
} as const;
