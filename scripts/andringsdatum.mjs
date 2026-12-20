/**
 * Håller reda på när varje sida senast ändrades, till webbplatskartan.
 *
 * Webbplatskartan satte tidigare byggtiden som ändringsdatum på nästan alla
 * sidor. Varje publicering sa då till Google att hundra sidor var nya, och
 * ett datum som alltid är nytt slutar Google lita på.
 *
 * Skriptet läser den färdigbyggda sajten i `out`, gör ett fingeravtryck av
 * det besökaren och Google ser på varje sida, och jämför med förra gången.
 * Bara sidor vars innehåll faktiskt ändrats får nytt datum.
 *
 * Kör före varje push som rör innehåll, och committa filen:
 *
 *   npm run build && npm run datum
 *
 * Sidhuvud och sidfot räknas inte med. En ny länk i sidfoten är inte en
 * ändring av hundra sidor.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { parseArgs } from "node:util";

const { values: val } = parseArgs({
  options: {
    ut: { type: "string", default: "out" },
    fil: { type: "string", default: "content/andringsdatum.json" },
    /* Svensk dag, så att en push sent på kvällen får rätt datum. */
    datum: {
      type: "string",
      default: new Date().toLocaleDateString("sv-SE", {
        timeZone: "Europe/Stockholm",
      }),
    },
  },
});

const hash = (data) =>
  createHash("sha256").update(data).digest("hex").slice(0, 12);

/** Titel, beskrivning, synlig text, alt-texter och länkmål. Inget annat. */
function avtryck(html) {
  const titel = html.match(/<title>([^<]*)/)?.[1] ?? "";
  const beskrivning =
    html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  const kropp = main
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const attribut = [...kropp.matchAll(/ (?:href|alt)="([^"]*)"/g)].map((m) =>
    m[1].replace(/\/$/, ""),
  );
  const text = kropp
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return hash([titel, beskrivning, text, ...attribut].join("\n"));
}

function* filer(mapp) {
  for (const post of readdirSync(mapp, { withFileTypes: true })) {
    const vag = join(mapp, post.name);
    if (post.isDirectory()) yield* filer(vag);
    else yield vag;
  }
}

if (!existsSync(val.ut)) {
  console.error(`Mappen ${val.ut} saknas. Kör npm run build först.`);
  process.exit(1);
}

const forra = existsSync(val.fil)
  ? JSON.parse(readFileSync(val.fil, "utf8"))
  : {};
const nya = {};
const andrade = [];

for (const fil of filer(val.ut)) {
  const rel = relative(val.ut, fil);
  let sida;
  let fingeravtryck;
  if (rel === "index.html" || rel.endsWith("/index.html")) {
    sida = `/${rel.slice(0, -"index.html".length)}`;
    if (/^\/(_next|404|_not-found)/.test(sida)) continue;
    fingeravtryck = avtryck(readFileSync(fil, "utf8"));
  } else if (/^mallar\/.+\.pdf$/.test(rel)) {
    sida = `/${rel}`;
    fingeravtryck = hash(readFileSync(fil));
  } else continue;

  const innan = forra[sida];
  const samma = innan?.avtryck === fingeravtryck;
  nya[sida] = {
    datum: samma ? innan.datum : val.datum,
    avtryck: fingeravtryck,
  };
  if (!samma) andrade.push(sida);
}

const sorterad = Object.fromEntries(
  Object.entries(nya).sort(([a], [b]) => (a < b ? -1 : 1)),
);
writeFileSync(val.fil, `${JSON.stringify(sorterad, null, 2)}\n`);
console.log(
  `${Object.keys(nya).length} sidor, ${andrade.length} fick datum ${val.datum}`,
);
for (const sida of andrade) console.log(`  ${sida}`);
