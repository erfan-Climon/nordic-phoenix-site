import type { Locale } from "@/lib/i18n";

/**
 * Korta klipp som publiceras på Instagram, ett i veckan.
 *
 * Filerna ligger lokalt under `/public/video/klipp/` i stället för att bäddas
 * in från Instagram. Två skäl, och båda väger tungt här:
 *
 * En officiell inbäddning laddar Metas `embed.js` redan vid sidladdning och
 * sätter kakor innan besökaren svarat på samtyckesrutan. Sajten laddar i dag
 * ingenting från tredje part före samtycke (se `Samtycke.tsx` och
 * `Matning.tsx`), och integritetspolicyn är skriven efter det. En inbäddning
 * hade alltså krävt att både koden och policyn gjordes om.
 *
 * Inbäddningen tar dessutom med Instagrams egen formgivning in på en sida som
 * inte ser ut så, och laddar långsamt. Lokala filer spelar direkt, ser ut som
 * resten av sajten och kostar inget extra uppslag.
 *
 * `permalank` behövs inte för uppspelningen. Den finns för att besökaren ska
 * kunna gå vidare till kontot, och för att klippet ska ha en plats att få
 * kommentarer på.
 */
export type Klipp = {
  /** Används som React-nyckel och som filnamn. */
  slug: string;
  /** MP4 i porträtt, H.264. Spelas överallt, till skillnad från VP9. */
  fil: string;
  /** Stillbild före uppspelning. Samma mått som filmen, annars hoppar rutan. */
  affisch: string;
  /** Inlägget på Instagram. */
  permalank: string;
  /** ÅÅÅÅ-MM-DD. Styr ordningen. */
  publicerad: string;
  /** Speltid i hela sekunder. Visas på stillbilden på /videoguider. */
  sekunder?: number;
  /**
   * Kort rubrik, en rad. Står inte i klippet utan under det, så den ska gå
   * att läsa utan ljud och säga vad klippet svarar på.
   */
  titel: Record<Locale, string>;
};

/**
 * Bara klipp som redan ligger ute på Instagram står här. Sajten ska inte
 * visa något före kontot: klippen publiceras en i veckan, och poängen med
 * dem är att de drar folk till kontot.
 *
 * Originalen till klippen från hösten 2026 ligger i `films/klipp/` utanför
 * repot. Lägg till ett klipp så här:
 *
 *  1. kopiera `<slug>.mp4` och `<slug>.jpg` till `public/video/klipp/`
 *  2. lägg en post här med datum och länk från inlägget, och gärna speltid
 *
 * Inget annat behöver röras. Ordningen kommer ur `publicerad`, och sektionen
 * dyker upp av sig själv så länge listan inte är tom.
 */
export const klipp: Klipp[] = [
  {
    slug: "spara-underlagen-sju-ar",
    fil: "/video/klipp/spara-underlagen-sju-ar.mp4",
    affisch: "/video/klipp/spara-underlagen-sju-ar.jpg",
    permalank:
      "https://www.instagram.com/nordic.phoenix.redovisning/reel/DgpEOvbB59B/",
    publicerad: "2026-12-07",
    sekunder: 95,
    titel: {
      sv: "Därför ska du spara underlagen i sju år",
      en: "Why you should keep your records for seven years",
      fa: "چرا باید مدارک حسابداری را هفت سال نگه دارید",
    },
  },
  {
    slug: "julgava-till-personalen",
    fil: "/video/klipp/julgava-till-personalen.mp4",
    affisch: "/video/klipp/julgava-till-personalen.jpg",
    permalank:
      "https://www.instagram.com/nordic.phoenix.redovisning/reel/DgXCL6iKFK5/",
    publicerad: "2026-11-30",
    sekunder: 49,
    titel: {
      sv: "Julgåva till personalen, skattefri upp till 600 kronor",
      en: "Christmas gifts for staff, tax-free up to SEK 600",
      fa: "هدیه کریسمس به کارمندان، تا ۶۰۰ کرون بدون مالیات",
    },
  },
  {
    slug: "vaxa-stod-vid-anstallning",
    fil: "/video/klipp/vaxa-stod-vid-anstallning.mp4",
    affisch: "/video/klipp/vaxa-stod-vid-anstallning.jpg",
    permalank:
      "https://www.instagram.com/nordic.phoenix.redovisning/reel/DgFA_Ktmlcg/",
    publicerad: "2026-11-23",
    sekunder: 94,
    titel: {
      sv: "Växa-stöd när du anställer din första och andra medarbetare",
      en: "Växa-stöd when you hire your first and second employee",
      fa: "کمک دولتی Växa-stöd برای استخدام کارمند اول و دوم",
    },
  },
  {
    slug: "kop-med-foretagskort",
    fil: "/video/klipp/kop-med-foretagskort.mp4",
    affisch: "/video/klipp/kop-med-foretagskort.jpg",
    permalank:
      "https://www.instagram.com/nordic.phoenix.redovisning/reel/Dfy_q3jiZUw/",
    publicerad: "2026-11-16",
    sekunder: 88,
    titel: {
      sv: "Företagskortet gör inte köpet till en företagskostnad",
      en: "The company card does not make a purchase a business expense",
      fa: "کارت شرکت خرید را به هزینه شرکت تبدیل نمی‌کند",
    },
  },
  {
    slug: "ta-ut-pengar-ur-ab",
    fil: "/video/klipp/ta-ut-pengar-ur-ab.mp4",
    affisch: "/video/klipp/ta-ut-pengar-ur-ab.jpg",
    permalank:
      "https://www.instagram.com/nordic.phoenix.redovisning/reel/De_fJPtnNv-/",
    publicerad: "2026-10-27",
    sekunder: 117,
    titel: {
      sv: "Tre lagliga sätt att ta ut pengar ur ditt AB",
      en: "Three legal ways to take money out of your limited company",
      fa: "سه راه قانونی برای برداشت پول از شرکت",
    },
  },
  {
    slug: "preliminarskatt",
    fil: "/video/klipp/preliminarskatt.mp4",
    affisch: "/video/klipp/preliminarskatt.jpg",
    permalank:
      "https://www.instagram.com/nordic.phoenix.redovisning/reel/DfO8mZrD7LV/",
    publicerad: "2026-11-02",
    sekunder: 77,
    titel: {
      sv: "Vad preliminärskatt är, och hur du ändrar den",
      en: "What preliminary tax is, and how you change it",
      fa: "مالیات علی‌الحساب چیست و چگونه آن را تغییر می‌دهید",
    },
  },
  {
    slug: "pengar-pa-kontot-eller-vinst",
    fil: "/video/klipp/pengar-pa-kontot-eller-vinst.mp4",
    affisch: "/video/klipp/pengar-pa-kontot-eller-vinst.jpg",
    permalank:
      "https://www.instagram.com/nordic.phoenix.redovisning/reel/Dfg9k_cmS-9/",
    publicerad: "2026-11-10",
    sekunder: 67,
    titel: {
      sv: "Pengar på kontot är inte samma sak som vinst",
      en: "Money in the account is not the same as profit",
      fa: "پول در حساب با سود یکی نیست",
    },
  },
];

/** Nyast först. */
export const publiceradeKlipp: Klipp[] = [...klipp].sort((a, b) =>
  b.publicerad.localeCompare(a.publicerad),
);
