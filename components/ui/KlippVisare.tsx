"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Stillbild med spelknapp som öppnar filmen stort, över sidan.
 *
 * `KlippSpelare` byter ut stillbilden mot filmen på plats. Det räcker i en
 * artikel, men på videoguidesidan ligger korten två i bredd och filmen hade
 * spelats i en ruta på drygt 200 pixlar. Här är stillbilden bara ingången.
 *
 * Det är webbläsarens egen `<dialog>`: den håller kvar tangentbordsfokus,
 * stänger på Escape och lämnar tillbaka fokus till knappen efteråt, utan
 * egen kod för något av det. Den ligger dessutom ovanför chatt och
 * samtyckesruta oavsett deras z-index.
 *
 * Videoelementet finns bara medan rutan är öppen, så ingen film hämtas
 * förrän någon tryckt och ljudet tystnar av sig självt när den stängs.
 */
export function KlippVisare({
  fil,
  affisch,
  titel,
  spelaEtikett,
  stangEtikett,
  langd,
  bildklass = "",
  stor = false,
}: {
  fil: string;
  affisch: string;
  titel: string;
  spelaEtikett: string;
  stangEtikett: string;
  /** Färdigformaterad speltid, till exempel "1:35". */
  langd?: string;
  /** Beskärning av stillbilden när rutan inte är 9:16. */
  bildklass?: string;
  /** Större spelknapp, och stillbilden laddas direkt. */
  stor?: boolean;
}) {
  const [oppen, setOppen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!oppen) return;
    dialog.current?.showModal();
    /* Sidan bakom ska inte rulla med när man sveper över filmen. */
    const rot = document.documentElement;
    const fore = rot.style.overflow;
    rot.style.overflow = "hidden";
    return () => {
      rot.style.overflow = fore;
    };
  }, [oppen]);

  const stang = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => setOppen(true)}
        aria-label={`${spelaEtikett}: ${titel}`}
        className="group/film absolute inset-0 block h-full w-full cursor-pointer overflow-hidden border-0 bg-ink p-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={affisch}
          alt=""
          loading={stor ? "eager" : "lazy"}
          decoding="async"
          className={`block h-full w-full object-cover transition-transform duration-[.8s] ease-[var(--ease)] group-hover/film:scale-[1.04] ${bildklass}`}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 57%, rgba(10,9,8,.28) 0%, transparent 50%)",
          }}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-[57%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(255,254,251,.94)] text-ink shadow-[0_8px_28px_rgba(10,9,8,.34)] transition-[transform,background-color] duration-[.4s] ease-[var(--ease)] group-hover/film:scale-110 group-hover/film:bg-accent ${
            stor ? "h-[76px] w-[76px]" : "h-[42px] w-[42px] lg:h-[56px] lg:w-[56px]"
          }`}
        >
          {/* Knappen sitter strax under mitten: ansiktet slutar vid halva
              höjden och den inbrända frågan börjar vid två tredjedelar.
              Triangeln är optiskt centrerad, alltså något till höger. */}
          <svg
            width={stor ? 22 : 16}
            height={stor ? 25 : 18}
            viewBox="0 0 17 19"
            className="ml-[3px]"
            fill="currentColor"
          >
            <path d="M16 8.2a1.5 1.5 0 0 1 0 2.6L2.3 18.6A1.5 1.5 0 0 1 0 17.3V1.7A1.5 1.5 0 0 1 2.3.4Z" />
          </svg>
        </span>
        {langd ? (
          <span
            dir="ltr"
            className="pointer-events-none absolute end-3 bottom-3 bg-[rgba(10,9,8,.72)] px-2 py-[3px] font-mono text-[12px] leading-[1.4] text-on-dark"
          >
            {langd}
          </span>
        ) : null}
      </button>

      {oppen ? (
        <dialog
          ref={dialog}
          aria-label={titel}
          onClose={() => setOppen(false)}
          /* Bakgrunden hör till dialogelementet, så ett tryck utanför
             filmen har dialogen själv som mål. */
          onClick={(e) => {
            if (e.target === e.currentTarget) stang();
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-[rgba(6,5,4,.9)] p-0 backdrop:bg-transparent open:flex open:items-center open:justify-center"
        >
          <div className="relative aspect-[9/16] h-[min(88dvh,calc((100vw-32px)*16/9))] overflow-hidden rounded-media bg-ink shadow-[var(--shadow-card-dark)]">
            <video
              src={fil}
              poster={affisch}
              controls
              autoPlay
              playsInline
              title={titel}
              className="block h-full w-full object-cover"
            />
          </div>
          <button
            type="button"
            onClick={stang}
            aria-label={stangEtikett}
            className="absolute end-4 top-4 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-[rgba(255,254,251,.94)] text-ink shadow-[0_8px_28px_rgba(10,9,8,.34)] md:end-8 md:top-8"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M2 2l12 12M14 2L2 14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </dialog>
      ) : null}
    </>
  );
}
