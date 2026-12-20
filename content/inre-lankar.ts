import { type Article, articles } from "@/content/blog";
import { type ArticleCopy, getArticleCopy } from "@/content/blog-copy";
import { type Service, getService } from "@/content/services";
import type { Locale } from "@/lib/i18n";

/**
 * Vilken tjänst och vilka andra artiklar en artikel hör ihop med.
 *
 * SEO-analysen 2026-12-19 visade att varje persisk artikel hade en enda länk
 * in, från blogglistan eller videosidan, och att ingen artikel länkade vidare
 * till en tjänst. Läsaren kom till en guide och därifrån ingenstans, och
 * Google såg inget samband mellan guiden och tjänsten den handlar om.
 *
 * Kopplingen står här och inte i artiklarna, så att den går att läsa som en
 * helhet. Tjänstesidan läser samma karta baklänges: en ny artikel som får en
 * rad här dyker upp på sin tjänstesida utan att sidan rörs.
 *
 * `tjanster`: den första är artikelns huvudtjänst. En andra läggs bara till
 * när artikeln verkligen handlar om båda.
 *
 * Artiklar som ännu inte är släppta får stå i listorna. De filtreras bort
 * tills de publiceras, och länken tänds då av sig själv.
 */
type Koppling = { tjanster: string[]; artiklar: string[] };

const KARTA: Record<string, Koppling> = {
  "regeringsskifte-2026-foretag-skatt-regler-2027": {
    tjanster: ["myndighetskontakt-och-radgivning"],
    artiklar: [
      "skatteplanering-infor-arsskiftet",
      "nya-3-12-regler-2026",
      "vaxa-stod-estekhdam",
    ],
  },
  "ekonomisk-halsokontroll-foretag": {
    tjanster: [
      "myndighetskontakt-och-radgivning",
      "digitalisering-och-struktur",
    ],
    artiklar: [
      "pool-dar-hesab-ya-sood",
      "likviditetsbudget-13-veckor",
      "bokslut-checklista",
    ],
  },
  "enskild-firma-eller-aktiebolag": {
    tjanster: ["foretagsstart-och-registreringar"],
    artiklar: [
      "sabt-sherkat-dar-sweden",
      "maliat-alalhesab-preliminarskatt",
      "bardasht-pool-az-aktiebolag",
    ],
  },
  "nya-3-12-regler-2026": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: [
      "bardasht-pool-az-aktiebolag",
      "skatteplanering-infor-arsskiftet",
      "deklaration-enskild-firma-aktiebolag",
    ],
  },
  "skatteplanering-infor-arsskiftet": {
    tjanster: ["bokslut-och-arsredovisning"],
    artiklar: [
      "bokslut-checklista",
      "nya-3-12-regler-2026",
      "hadiye-krismas-karkonan",
    ],
  },
  "bokslut-checklista": {
    tjanster: ["bokslut-och-arsredovisning"],
    artiklar: [
      "payan-sal-mali-31-december",
      "k2-k3-nya-regler-2026",
      "skatteplanering-infor-arsskiftet",
      "bayegani-madarek-hesabdari",
    ],
  },
  "k2-k3-nya-regler-2026": {
    tjanster: ["bokslut-och-arsredovisning"],
    artiklar: ["bokslut-checklista", "skatteplanering-infor-arsskiftet"],
  },
  "anstalla-forsta-medarbetaren-vaxa-stod": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: ["vaxa-stod-estekhdam", "hadiye-krismas-karkonan"],
  },
  "deklaration-enskild-firma-aktiebolag": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: [
      "nya-3-12-regler-2026",
      "maliat-alalhesab-preliminarskatt",
      "avdrag-foretag-vanliga-fel",
    ],
  },
  "avdrag-foretag-vanliga-fel": {
    tjanster: ["bokforing-och-redovisning"],
    artiklar: [
      "kharid-ba-kart-sherkat",
      "bayegani-madarek-hesabdari",
      "hadiye-krismas-karkonan",
    ],
  },
  "moms-for-smaforetag": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: [
      "sabt-sherkat-dar-sweden",
      "kharid-ba-kart-sherkat",
      "deklaration-enskild-firma-aktiebolag",
    ],
  },
  "likviditetsbudget-13-veckor": {
    tjanster: ["myndighetskontakt-och-radgivning"],
    artiklar: ["pool-dar-hesab-ya-sood", "ekonomisk-halsokontroll-foretag"],
  },
  "spara-bokforing-kvitton-digitalt": {
    tjanster: ["digitalisering-och-struktur"],
    artiklar: ["bayegani-madarek-hesabdari", "kharid-ba-kart-sherkat"],
  },
  "payan-sal-mali-31-december": {
    tjanster: ["bokslut-och-arsredovisning", "bokforing-och-redovisning"],
    artiklar: [
      "bokslut-checklista",
      "bayegani-madarek-hesabdari",
    ],
  },
  "sabt-sherkat-dar-sweden": {
    tjanster: ["foretagsstart-och-registreringar"],
    artiklar: [
      "enskild-firma-eller-aktiebolag",
      "maliat-alalhesab-preliminarskatt",
      "moms-for-smaforetag",
    ],
  },
  "bayegani-madarek-hesabdari": {
    tjanster: ["bokforing-och-redovisning", "digitalisering-och-struktur"],
    artiklar: [
      "kharid-ba-kart-sherkat",
      "bokslut-checklista",
      "spara-bokforing-kvitton-digitalt",
    ],
  },
  "hadiye-krismas-karkonan": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: [
      "vaxa-stod-estekhdam",
      "skatteplanering-infor-arsskiftet",
      "kharid-ba-kart-sherkat",
    ],
  },
  "vaxa-stod-estekhdam": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: [
      "hadiye-krismas-karkonan",
      "regeringsskifte-2026-foretag-skatt-regler-2027",
      "anstalla-forsta-medarbetaren-vaxa-stod",
    ],
  },
  "kharid-ba-kart-sherkat": {
    tjanster: ["bokforing-och-redovisning"],
    artiklar: [
      "bayegani-madarek-hesabdari",
      "bardasht-pool-az-aktiebolag",
      "avdrag-foretag-vanliga-fel",
    ],
  },
  "pool-dar-hesab-ya-sood": {
    tjanster: ["bokforing-och-redovisning"],
    artiklar: [
      "maliat-alalhesab-preliminarskatt",
      "ekonomisk-halsokontroll-foretag",
      "bardasht-pool-az-aktiebolag",
    ],
  },
  "maliat-alalhesab-preliminarskatt": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: [
      "pool-dar-hesab-ya-sood",
      "enskild-firma-eller-aktiebolag",
      "sabt-sherkat-dar-sweden",
    ],
  },
  "bardasht-pool-az-aktiebolag": {
    tjanster: ["lon-moms-och-deklaration"],
    artiklar: [
      "nya-3-12-regler-2026",
      "maliat-alalhesab-preliminarskatt",
      "pool-dar-hesab-ya-sood",
    ],
  },
};

/**
 * Guiderna på den persiska huvudsidan, i den ordning en företagare brukar
 * behöva dem: starta bolag, välja form, skatten, vardagen, uttagen, bokslutet.
 */
const HUVUDSIDANS_GUIDER = [
  "sabt-sherkat-dar-sweden",
  "enskild-firma-eller-aktiebolag",
  "maliat-alalhesab-preliminarskatt",
  "kharid-ba-kart-sherkat",
  "bardasht-pool-az-aktiebolag",
  "bokslut-checklista",
];

export type ArtikelPost = { article: Article; copy: ArticleCopy };

/** Släppta artiklar som finns på språket. Okända och väntande faller bort. */
function slappta(slugs: string[], locale: Locale): ArtikelPost[] {
  return slugs.flatMap((slug) => {
    const article = articles.find((a) => a.slug === slug);
    const copy = article ? getArticleCopy(article, locale) : undefined;
    return article && copy ? [{ article, copy }] : [];
  });
}

export function tjansterForArtikel(slug: string): Service[] {
  return (KARTA[slug]?.tjanster ?? [])
    .map(getService)
    .filter((s): s is Service => Boolean(s));
}

export function relateradeArtiklar(
  slug: string,
  locale: Locale,
): ArtikelPost[] {
  return slappta(KARTA[slug]?.artiklar ?? [], locale);
}

/** Nyast först, eftersom `articles` redan är sorterad så. Högst sex. */
export function artiklarForTjanst(
  tjanst: string,
  locale: Locale,
): ArtikelPost[] {
  return slappta(
    articles
      .filter((a) => KARTA[a.slug]?.tjanster.includes(tjanst))
      .map((a) => a.slug),
    locale,
  ).slice(0, 6);
}

export function huvudsidansGuider(locale: Locale): ArtikelPost[] {
  return slappta(HUVUDSIDANS_GUIDER, locale);
}

/**
 * Texterna runt länkarna. Bara på persiska: det är den persiska sajten som
 * ska bli etta, och det är där länkarna saknades. Länktexterna i övrigt är
 * artiklarnas och tjänsternas egna namn.
 *
 * `huvudsida` är huvudsidans egen rubrik ordagrant. Det är orden sidan ska
 * hittas på, och då ska länken dit säga detsamma.
 */
export const PERSISK_HUVUDSIDA = "/persisk-redovisningsbyra-stockholm";
export const lankTexterFa = {
  tjanst: "خدمت مرتبط",
  artiklar: "مقاله‌های مرتبط",
  huvudsida: "حسابدار ایرانی، افغان و فارسی‌زبان در سوئد",
};
