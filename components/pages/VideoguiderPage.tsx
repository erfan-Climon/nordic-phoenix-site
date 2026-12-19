import Link from "next/link";
import { KlippVisare } from "@/components/ui/KlippVisare";
import { articles } from "@/content/blog";
import { getArticleCopy } from "@/content/blog-copy";
import { publiceradeKlipp } from "@/content/klipp";
import { social } from "@/content/site";
import { type Locale, getDictionary, localePath } from "@/lib/i18n";
import { breadcrumbJsonLd } from "@/lib/metadata";

/**
 * Videoguiderna: varje klipp tillsammans med artikeln som hör till det.
 *
 * Klippen finns redan i en rad på startsidan, men där ryms bara en rubrik
 * per ruta. Här får varje klipp sin ingress och en väg vidare till den
 * skrivna versionen, för den som hellre läser än tittar.
 *
 * Det nyaste klippet ligger stort på en mörk platta, resten två i bredd med
 * film och text i samma kort. Tidigare låg ett klipp per rad, och eftersom
 * filmerna är 9:16 stod två tredjedelar av bredden tom hela vägen ner.
 *
 * Artikeln hittas via `klipp`-fältet på artikeln och inte tvärtom. Ett
 * klipp kan finnas utan artikel, under tiden texten skrivs, och då visas
 * bara filmen. En artikel utan klipp hör hemma i bloggen och inte här.
 */
export function VideoguiderPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  const poster = publiceradeKlipp.map((klipp) => {
    const artikel = articles.find((a) => a.klipp === klipp.slug);
    const copy = artikel ? getArticleCopy(artikel, locale) : undefined;
    return {
      klipp,
      copy,
      titel: copy ? copy.title : klipp.titel[locale],
      href:
        artikel && copy
          ? `${localePath(locale, "/blogg")}/${artikel.slug}`
          : undefined,
      langd: speltid(klipp.sekunder, locale),
    };
  });
  const [senaste, ...ovriga] = poster;

  const brodsmulor = breadcrumbJsonLd(locale, [
    { name: t.videoguider.label, path: localePath(locale, "/videoguider") },
  ]);

  /* Ett nytt klipp i veckan gör antalet kort udda varannan gång. Då tar
     följ-rutan den tomma platsen i rutnätet i stället för att ligga under. */
  const foljIRutnatet = ovriga.length % 2 === 1;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brodsmulor) }}
      />

      <div className="mx-auto max-w-[1320px] px-[var(--pad-x)] pt-[clamp(120px,15vh,168px)] pb-[clamp(88px,10vw,140px)]">
        {/* Rubrik och ingress bredvid varandra på dator, så att sidhuvudet
            blir lågt och den första filmen syns utan att rulla. */}
        <header className="mb-[clamp(32px,4vw,56px)] grid items-end gap-x-[clamp(32px,5vw,80px)] gap-y-5 lg:grid-cols-2">
          <div>
            <p className="np-label mb-5 text-accent-ink">
              {t.videoguider.label}
            </p>
            <h1 className="np-h2 text-[length:var(--fs-h1)] leading-[1.05]">
              {t.videoguider.h1a}{" "}
              <em className="np-gradient-text">{t.videoguider.h1b}</em>
            </h1>
          </div>
          <p className="m-0 max-w-[60ch] font-sans text-[clamp(16px,1.3vw,18px)] leading-[1.7] text-text-muted">
            {t.videoguider.intro}
          </p>
        </header>

        {senaste ? (
          <section className="grid overflow-hidden rounded-media bg-ink shadow-[var(--shadow-card-light)] md:grid-cols-[minmax(0,1fr)_minmax(0,42%)]">
            {/* Filmen först i koden så att den ligger överst på mobil. På
                dator står texten först i läsriktningen, i linje med rubriken.
                4:5 i stället för 9:16: utsnittet rymmer både logotypen och
                den inbrända frågan men blir inte högre än skärmen. */}
            <div className="relative aspect-[4/5] md:order-2 md:aspect-auto md:min-h-[clamp(480px,50vw,640px)]">
              <KlippVisare
                fil={senaste.klipp.fil}
                affisch={senaste.klipp.affisch}
                titel={senaste.titel}
                spelaEtikett={t.klipp.spela}
                stangEtikett={t.videoguider.stang}
                langd={senaste.langd}
                bildklass="object-[50%_38%]"
                stor
              />
            </div>
            <div className="flex min-w-0 flex-col justify-between gap-10 p-[clamp(24px,4.4vw,60px)]">
              <p className="np-label flex items-center gap-3 text-accent-light">
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rounded-full bg-accent"
                />
                {t.videoguider.senaste}
              </p>
              <div>
                <Meta
                  tag={senaste.copy?.tag}
                  datum={senaste.copy?.date}
                  publicerad={senaste.klipp.publicerad}
                  className="mb-4 text-on-dark-muted"
                />
                <h2 className="np-h2 mb-5 text-[length:var(--fs-h2)] leading-[1.25] text-on-dark">
                  {senaste.titel}
                </h2>
                {senaste.copy ? (
                  <p className="m-0 max-w-[52ch] font-sans text-[clamp(16px,1.3vw,18px)] leading-[1.75] text-on-dark-muted">
                    {senaste.copy.excerpt}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                {senaste.href ? (
                  <Link
                    href={senaste.href}
                    className="np-btn np-btn-primary px-8 py-4 text-[15px]"
                  >
                    {t.videoguider.lasArtikeln}
                  </Link>
                ) : null}
                <a
                  href={senaste.klipp.permalank}
                  target="_blank"
                  rel="noopener"
                  className="font-sans text-[14px] text-on-dark-muted underline-offset-4 hover:text-accent-light hover:underline"
                >
                  {t.blog.seKlippet}
                </a>
              </div>
            </div>
          </section>
        ) : null}

        {ovriga.length > 0 ? (
          <section className="mt-[clamp(56px,7vw,96px)]">
            <h2 className="np-h2 mb-[clamp(22px,2.6vw,36px)] text-[length:var(--fs-h2-sm)] leading-[1.2]">
              {t.videoguider.fler}
            </h2>
            <ul className="m-0 grid list-none gap-[clamp(16px,2vw,28px)] p-0 md:grid-cols-2">
              {ovriga.map(({ klipp, copy, titel, href, langd }) => (
                <li
                  key={klipp.slug}
                  className="group grid grid-cols-[minmax(0,40%)_minmax(0,1fr)] overflow-hidden rounded-card border border-[rgba(23,19,16,.1)] bg-surface transition-shadow duration-[.5s] ease-[var(--ease)] hover:shadow-[var(--shadow-card-light)]"
                >
                  {/* Filmens 9:16 sätts av utfyllnaden och inte av
                      aspect-ratio, så att rutan kan växa när texten bredvid
                      är högre. */}
                  <div className="relative min-w-0">
                    <div aria-hidden="true" className="pb-[177.78%]" />
                    <KlippVisare
                      fil={klipp.fil}
                      affisch={klipp.affisch}
                      titel={titel}
                      spelaEtikett={t.klipp.spela}
                      stangEtikett={t.videoguider.stang}
                      langd={langd}
                    />
                  </div>
                  <div className="flex min-w-0 flex-col p-[clamp(16px,2.2vw,32px)]">
                    <Meta
                      tag={copy?.tag}
                      datum={copy?.date}
                      publicerad={klipp.publicerad}
                      className="mb-3 text-text-meta"
                    />
                    <h3 className="np-h3 text-[clamp(17px,1.75vw,24px)] leading-[1.45]">
                      {href ? (
                        <Link
                          href={href}
                          className="text-text no-underline hover:text-accent-ink"
                        >
                          {titel}
                        </Link>
                      ) : (
                        titel
                      )}
                    </h3>
                    {copy ? (
                      <p className="mt-3 mb-0 hidden font-sans text-[15px] leading-[1.75] text-text-muted sm:line-clamp-5 md:max-lg:hidden">
                        {copy.excerpt}
                      </p>
                    ) : null}
                    <div className="mt-auto flex flex-col items-start gap-x-5 gap-y-3 pt-5 sm:border-t sm:border-[rgba(23,19,16,.1)] xl:flex-row xl:items-center xl:justify-between">
                      {href ? (
                        <Link
                          href={href}
                          /* Titeln står redan som länk till samma sida. */
                          aria-label={`${t.videoguider.lasArtikeln}: ${titel}`}
                          className="font-sans text-[15px] font-semibold text-text underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent-ink"
                        >
                          {t.videoguider.lasArtikeln}
                        </Link>
                      ) : null}
                      <a
                        href={klipp.permalank}
                        target="_blank"
                        rel="noopener"
                        aria-label={`${t.blog.seKlippet}: ${titel}`}
                        className="font-sans text-[13px] text-text-muted underline-offset-4 hover:text-accent-ink hover:underline"
                      >
                        Instagram
                      </a>
                    </div>
                  </div>
                </li>
              ))}
              {foljIRutnatet ? (
                <li className="flex flex-col items-start justify-center gap-7 rounded-card bg-ink p-[clamp(28px,4vw,56px)]">
                  <span className="np-h3 max-w-[24ch] text-[length:var(--fs-h3)] leading-[1.35] text-on-dark">
                    {t.videoguider.foljText}
                  </span>
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener"
                    className="np-btn np-btn-primary px-7 py-[14px] text-[14px]"
                  >
                    {t.klipp.folj}
                  </a>
                </li>
              ) : null}
            </ul>
          </section>
        ) : null}

        {foljIRutnatet ? null : (
          <div className="mt-[clamp(40px,5vw,64px)] flex flex-wrap items-center justify-between gap-5 border-t border-[rgba(23,19,16,.14)] pt-9">
            <span className="max-w-[52ch] font-sans text-[16px] leading-[1.65] text-text-muted">
              {t.videoguider.foljText}
            </span>
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener"
              className="np-btn np-btn-outline px-7 py-[14px] text-[14px]"
            >
              {t.klipp.folj}
            </a>
          </div>
        )}
      </div>
    </>
  );
}

/** Etikett och datum ovanför rubriken. Finns bara när klippet har en artikel. */
function Meta({
  tag,
  datum,
  publicerad,
  className,
}: {
  tag?: string;
  datum?: string;
  publicerad: string;
  className: string;
}) {
  if (!tag) return null;
  return (
    <p
      className={`m-0 flex flex-wrap items-center gap-x-2 font-mono text-[12px] tracking-[.14em] uppercase ${className}`}
    >
      <span>{tag}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={publicerad}>{datum}</time>
    </p>
  );
}

/** 95 blir "1:35", med persiska siffror på persiska. */
function speltid(sekunder: number | undefined, locale: Locale) {
  if (!sekunder) return undefined;
  const tal = (n: number, siffror = 1) =>
    new Intl.NumberFormat(locale, { minimumIntegerDigits: siffror }).format(n);
  return `${tal(Math.floor(sekunder / 60))}:${tal(sekunder % 60, 2)}`;
}
