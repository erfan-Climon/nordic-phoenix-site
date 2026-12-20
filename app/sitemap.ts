import type { MetadataRoute } from "next";
import andringsdatum from "@/content/andringsdatum.json";
import { articles } from "@/content/blog";
import {
  articlesForLocale,
  bloggArtiklarForLocale,
  harVideoguider,
  localesForArticle,
  localesWithBlogIndex,
} from "@/content/blog-copy";
import {
  PERSISK_HUVUDSIDA,
  artiklarForTjanst,
  huvudsidansGuider,
  relateradeArtiklar,
} from "@/content/inre-lankar";
import { locations } from "@/content/locations";
import { persiskaOrter } from "@/content/persisk-orter";
import {
  localesForLocation,
  localesWithLocationIndex,
} from "@/content/location-copy";
import { services } from "@/content/services";
import { mallar } from "@/content/templates";
import { SITE_URL } from "@/content/site";
import { htmlLang, locales, localePath, stripLocale } from "@/lib/i18n";

// Krävs av `output: export` — filen genereras en gång vid build.
export const dynamic = "force-static";

/**
 * Avslutande snedstreck, eftersom `trailingSlash: true` gör att det är den
 * formen canonical-taggarna använder. Sitemapen ska peka på samma URL.
 */
const abs = (path: string) =>
  new URL(path.endsWith("/") ? path : `${path}/`, SITE_URL).toString();

/** Sidor som finns på alla tre språk. */
const TRANSLATED_PATHS = ["/", "/mallar", "/integritetspolicy"];

/**
 * Artiklar som sidan visar eller länkar till, och som släpps efter datum.
 *
 * Månadsutgivningen bygger om sajten utan att någon rör koden. Då ändras
 * sidorna som listar den nya artikeln, och det syns inte i filen med
 * ändringsdatum förrän nästa gång den körs. Släppdagen vet vi redan.
 */
function artiklarPaSidan(pathname: string): { published: string }[] {
  const { locale, path } = stripLocale(pathname);
  const rent = path.replace(/\/+$/, "") || "/";
  const poster = (lista: { article: { published: string } }[]) =>
    lista.map((post) => post.article);

  if (rent === "/blogg") return poster(bloggArtiklarForLocale(locale));
  if (rent === "/videoguider") {
    return poster(articlesForLocale(locale).filter((p) => p.article.klipp));
  }
  const artikel = articles.find((a) => rent === `/blogg/${a.slug}`);
  if (artikel) {
    const relaterade =
      locale === "fa" ? relateradeArtiklar(artikel.slug, locale) : [];
    return [artikel, ...poster(relaterade)];
  }
  if (locale !== "fa") return [];
  if (rent === PERSISK_HUVUDSIDA) return poster(huvudsidansGuider(locale));
  const tjanst = services.find((s) => rent === `/tjanster/${s.slug}`);
  return tjanst ? poster(artiklarForTjanst(tjanst.slug, locale)) : [];
}

/**
 * Dagen sidan senast ändrades, ur `content/andringsdatum.json`.
 *
 * Här stod tidigare byggtiden, så varje publicering påstod att hundra sidor
 * var nya. Filen skrivs av `npm run datum`, som jämför sidornas innehåll med
 * förra gången, se scripts/andringsdatum.mjs. Saknas sidan i filen utelämnas
 * datumet: inget datum är bättre än ett påhittat.
 */
function senastAndrad(url: string): string | undefined {
  const { pathname } = new URL(url);
  const rad = (andringsdatum as Record<string, { datum: string } | undefined>)[
    pathname
  ];
  return [rad?.datum, ...artiklarPaSidan(pathname).map((a) => a.published)]
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1);
}

export default function sitemap(): MetadataRoute.Sitemap {
  /* Videoguiderna finns bara på de språk som har klipptexter. Alternates
     listar exakt den uppsättningen, aldrig en adress som pekas om. */
  const videoguidSprak = locales.filter(harVideoguider);
  const videoguider = videoguidSprak.map((locale) => ({
    url: abs(localePath(locale, "/videoguider")),
    changeFrequency: "weekly" as const,
    priority: 0.6,
    alternates: {
      languages: Object.fromEntries(
        videoguidSprak.map((alt) => [
          htmlLang[alt],
          abs(localePath(alt, "/videoguider")),
        ]),
      ),
    },
  }));

  const translated = TRANSLATED_PATHS.flatMap((path) =>
    locales.map((locale) => ({
      url: abs(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      /* Mallsidan är en innehållssida som ska hittas på egen hand, till
         skillnad från integritetspolicyn som bara finns för att den måste. */
      priority: path === "/" ? 1 : path === "/mallar" ? 0.7 : 0.3,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alt) => [htmlLang[alt], abs(localePath(alt, path))]),
        ),
      },
    })),
  );

  /* Bloggen finns på svenska och på de språk artiklarna är översatta till.
     Samma regel som för orterna: en URL som inte finns får inte stå här, och
     alternates listar exakt den uppsättning som existerar. */
  const bloggSprak = localesWithBlogIndex();
  const blog = [
    ...bloggSprak.map((locale) => ({
      url: abs(localePath(locale, "/blogg")),
      changeFrequency: "weekly" as const,
      priority: 0.6,
      alternates: {
        languages: Object.fromEntries(
          bloggSprak.map((alt) => [
            htmlLang[alt],
            abs(localePath(alt, "/blogg")),
          ]),
        ),
      },
    })),
    ...articles.flatMap((article) => {
      const sprak = localesForArticle(article.slug);
      const path = `/blogg/${article.slug}`;
      return sprak.map((locale) => ({
        url: abs(localePath(locale, path)),
        changeFrequency: "yearly" as const,
        priority: 0.5,
        alternates: {
          languages: Object.fromEntries(
            sprak.map((alt) => [htmlLang[alt], abs(localePath(alt, path))]),
          ),
        },
      }));
    }),
  ];

  const orter = [
    /* Ortsöversikten finns på de språk som har någon översatt ort. Den
       låg tidigare bara som en post på roten, alltså persiskan, medan
       /sv/redovisningsbyra byggdes men aldrig kom med i sitemap. */
    ...localesWithLocationIndex().map((locale) => ({
      url: abs(localePath(locale, "/redovisningsbyra")),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          localesWithLocationIndex().map((alt) => [
            htmlLang[alt],
            abs(localePath(alt, "/redovisningsbyra")),
          ]),
        ),
      },
    })),
    /* En post per språk orten är översatt till, med alternates som listar
       exakt samma uppsättning. En URL som inte finns får inte stå här. */
    ...locations.flatMap((l) => {
      const sprak = localesForLocation(l.slug);
      const path = `/redovisningsbyra/${l.slug}`;
      return sprak.map((locale) => ({
        url: abs(localePath(locale, path)),
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            sprak.map((alt) => [htmlLang[alt], abs(localePath(alt, path))]),
          ),
        },
      }));
    }),
  ];

  /** Tjänstesidorna finns på alla tre språk och länkar till varandra. */
  const tjanstePaths = [
    "/tjanster",
    ...services.map((s) => `/tjanster/${s.slug}`),
  ];
  const tjanster = tjanstePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: abs(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      priority: path === "/tjanster" ? 0.8 : 0.9,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alt) => [htmlLang[alt], abs(localePath(alt, path))]),
        ),
      },
    })),
  );

  /**
   * Sidan om persisk redovisning, i sina två språkversioner.
   *
   * Persiskan ligger kvar på den gamla sajtens adress, som är indexerad och
   * rankar på persiska sökord. Svenskan ligger under /sv som alla andra
   * svenska sidor. De är samma sida på två språk, därför pekar de ut varandra
   * som alternates trots att sökvägarna inte följer samma mönster.
   *
   * Se sidornas egna kommentarer innan någon av adresserna ändras.
   */
  const persiskaSprak = {
    [htmlLang.fa]: abs("/persisk-redovisningsbyra-stockholm"),
    [htmlLang.sv]: abs(localePath("sv", "/persisk-redovisningsbyra")),
  };
  const bevarade = [
    {
      url: abs("/persisk-redovisningsbyra-stockholm"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: { languages: persiskaSprak },
    },
    {
      url: abs(localePath("sv", "/persisk-redovisningsbyra")),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: { languages: persiskaSprak },
    },
    /* Stadssidorna under den svenska sidan. Bara svenska, och därför utan
       alternates: det finns ingen annan språkversion att peka ut. */
    ...persiskaOrter.map((ort) => ({
      url: abs(localePath("sv", `/persisk-redovisningsbyra/${ort.slug}`)),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  /**
   * Landningssidan för den ekonomiska hälsokontrollen.
   *
   * Den är indexerbar och svarar 200, men saknades här, så Google fick hitta
   * den på egen hand. Den finns bara på persiska och har därför inga
   * språkalternativ. Prioriteten är hög: det är sidan annonserna pekar på,
   * och den enda sidan på sajten med ett eget pris.
   */
  const landningssidor = [
    {
      url: abs("/ekonomisk-halsokontroll"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
  ];

  /**
   * Mallarna som PDF.
   *
   * Filerna låg utanför sitemapen och nåddes bara via länkarna på mallsidan.
   * En PDF indexeras som en egen sida hos Google, och de här fem är det enda
   * innehåll på sajten som någon söker upp med ett ärende i handen, till
   * exempel "kvittomall pdf". Bara byråns egna filer: de officiella
   * blanketterna länkar vi till hos utgivaren och de hör hemma i utgivarens
   * sitemap, inte i vår.
   *
   * Språkneutrala, en fil per mall oavsett vilket språk sidan visas på.
   */
  const mallfiler = mallar
    .filter((mall) => mall.sort === "egen")
    .map((mall) => ({
      url: new URL(`/mallar/${mall.fil}`, SITE_URL).toString(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));

  return [
    ...translated,
    ...bevarade,
    ...landningssidor,
    ...tjanster,
    ...orter,
    ...blog,
    ...videoguider,
    ...mallfiler,
  ].map((post) => ({ ...post, lastModified: senastAndrad(post.url) }));
}
