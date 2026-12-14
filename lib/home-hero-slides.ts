import { HERO_SLIDES } from "@/lib/data";

export type HomeHeroSlide = {
  src: string;
  alt: string;
  /** CSS object-position tuned for the hero's wide frame so faces stay in view. */
  position: string;
};

const heroSlide = (n: number, position: string): HomeHeroSlide => {
  const slide = HERO_SLIDES[n - 1];
  return { src: slide.src, alt: slide.alt, position };
};

/**
 * Slides for the home page hero, in play order. Opens on a couple and alternates
 * couples from the wedding gallery with the original hero photos.
 * `/index_old` keeps using HERO_SLIDES unchanged.
 */
export const HOME_HERO_SLIDES: HomeHeroSlide[] = [
  heroSlide(1, "center 45%"),
  {
    src: "/images/gallery/weddings/ryan-chelsea/06-R-2BC267.jpg",
    alt: "Bride and groom holding hands on a lawn below green Ko'olau mountains",
    position: "center 22%",
  },
  {
    src: "/images/gallery/weddings/esha-rikin/02-231028per034.jpg",
    alt: "Bride and groom in South Asian wedding attire posing between white columns",
    position: "center 18%",
  },
  heroSlide(2, "center 40%"),
  {
    src: "/images/gallery/weddings/jing-ken/01-DSC_1683.jpg",
    alt: "Bride and groom kissing on a Waikiki beach under a rainbow",
    position: "center 35%",
  },
  heroSlide(4, "center 40%"),
  heroSlide(3, "center center"),
  {
    src: "/images/gallery/weddings/mia-david/02-Mia-2BDavid-0005.jpg",
    alt: "Couple holding hands with dramatic green mountains behind them",
    position: "center 50%",
  },
  heroSlide(5, "center center"),
  {
    src: "/images/gallery/weddings/brandon-jonah/05-Brandon_Lacuesta_Jonah_Saribay_WED_preview-7.jpg",
    alt: "Two grooms touching foreheads at sunset beneath palm trees",
    position: "center 85%",
  },
  heroSlide(6, "center center"),
  {
    src: "/images/gallery/weddings/mia-david/04-Mia-2BDavid-0014.jpg",
    alt: "Couple walking hand in hand across a sunny lawn",
    position: "center 40%",
  },
  heroSlide(7, "center 35%"),
  heroSlide(8, "center 40%"),
  heroSlide(9, "center 85%"),
  heroSlide(10, "center 40%"),
  heroSlide(11, "center 20%"),
];
