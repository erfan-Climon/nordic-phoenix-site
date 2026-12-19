import Link from "next/link";
import type { ArtikelPost } from "@/content/inre-lankar";
import { type Locale, localePath } from "@/lib/i18n";

/**
 * Artiklar som länkade rutor, samma rutnät som "Andra tjänster".
 *
 * Används på tjänstesidorna, på den persiska huvudsidan och sist i varje
 * artikel. Hela rutan är länken, och rubriken är artikelns egen titel så att
 * länktexten säger vad som finns på andra sidan.
 */
export function ArtikelRutnat({
  poster,
  locale,
}: {
  poster: ArtikelPost[];
  locale: Locale;
}) {
  const base = localePath(locale, "/blogg");
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-0 border-s border-t border-[var(--hairline-light)]">
      {poster.map(({ article, copy }) => (
        <Link
          key={article.slug}
          href={`${base}/${article.slug}`}
          className="border-e border-b border-[var(--hairline-light)] p-[clamp(24px,3vw,36px)] text-inherit no-underline transition-colors duration-300 hover:bg-[rgba(240,103,0,.05)]"
        >
          <h3 className="np-h3 mb-3 text-[length:var(--fs-h3-sm)] leading-[1.35]">
            {copy.title}
          </h3>
          <p className="m-0 font-sans text-[14px] leading-[1.7] text-text-muted">
            {copy.excerpt}
          </p>
        </Link>
      ))}
    </div>
  );
}
