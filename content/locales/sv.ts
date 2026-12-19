/** Svenska, referensordlistan. Definierar formen som en och fa måste följa. */

export const sv = {
  meta: {
    title:
      "Nordic Phoenix Redovisningsbyrå | Bokföring i hela Sverige",
    description:
      "Digital redovisningsbyrå i Stockholm och Sollentuna. Bokföring, lön, moms, bokslut, deklaration och myndighetskontakter på svenska, engelska och persiska.",
  },

  nav: {
    /** Står före ordmärket i headern. */
    brandPrefix: "Redovisningsbyrå",
    services: "Tjänster",
    pricing: "Priser",
    about: "Om",
    blog: "Insikter",
    insikterArtiklar: "Artiklar",
    insikterVideo: "Videoguider",
    cta: "Kontakta oss",
  },

  a11y: {
    toTop: "Till toppen",
    call: "Ring",
    openMenu: "Öppna meny",
    closeMenu: "Stäng meny",
    switchLanguage: "Byt språk till engelska",
    yes: "Ingår",
  },

  hero: {
    /* Förrad inuti H1. Varumärkesraden nedanför säger ingenting om vad byrån
       gör, och H1 är sidans starkaste rubriksignal. Google läser hela H1:ans
       textinnehåll oavsett grad, så den lilla raden ger full effekt utan att
       ta plats från Kontroll/Klarhet/Trygghet.

       Bara Stockholm, inte "och hela Sverige": den längre lydelsen wrappade
       till två rader på mobil och blev en tung banner i stället för en
       förrad. Räckvidden i hela landet står redan i hero-ingressen och i
       Sverige-sektionen, så ingenting tappas. */
    eyebrow: "Redovisningsbyrå i Stockholm",
    w1: "Kontroll.",
    w2: "Klarhet.",
    w3: "Trygghet.",
    sub: "Nordic Phoenix hjälper företagare i hela Sverige med bokföring, lön, bokslut, deklaration och myndighetskontakter. Helt digitalt, personligt och tydligt.",
    cta1: "Kontakta oss på WhatsApp",
    cta2: "Se våra tjänster",
    badge: "Nordic Phoenix · Sthlm",
    /* Raden under knapparna. Frasen står med persisk skrift och i sin
       fullständiga form, eftersom det är så målgruppen söker på den.
       Svenska och engelska stod här tidigare men är borttagna: sajten är
       redan på de språken, och uppräkningen tog uppmärksamhet från det
       enda som faktiskt säger något nytt. */
  },

  clients: {
    title: "Nordic Phoenix har hjälpt över 100 företag i alla storlekar",
  },

  services: {
    label: "Tjänster",
    /** Länken på varje tjänstekort in till tjänstesidan. */
    readMore: "Läs mer",
    h2a: "Allt ditt företag behöver.",
    h2b: "Samlat.",
    groups: [
      {
        title: "Bokföring & redovisning",
        items: [
          "Löpande bokföring",
          "Redovisning",
          "Bankavstämning",
          "Skattekontoavstämning",
          "Fakturahantering",
          "Kund- & leverantörsreskontra",
        ],
      },
      {
        title: "Lön, moms & deklaration",
        items: [
          "Löneadministration",
          "Momsredovisning",
          "Arbetsgivardeklaration",
          "Inkomstdeklaration för AB och enskild firma",
        ],
      },
      {
        title: "Bokslut & årsredovisning",
        items: ["Bokslut", "Årsredovisning", "Kompletteringar", "Omprövningar"],
      },
      {
        title: "Företagsstart & registreringar",
        items: [
          "Företagsstart",
          "Bolagsregistrering",
          "Skatteverket & Bolagsverket",
          "Val av bolagsform",
          "Tillstånd & registreringar",
        ],
      },
      {
        title: "Myndighetskontakt & rådgivning",
        items: [
          "Myndigheter & kommuner",
          "Stöd i myndighetsärenden",
          "Skattefrågor",
          "Ekonomisk rådgivning",
          "Affärsjuridisk vägledning",
        ],
      },
      {
        title: "Digitalisering & struktur",
        items: [
          "Digitalisering av bokföringsrutiner",
          "Digitala arbetsflöden",
          "Löpande rapportering",
          "Rutiner som håller över tid",
        ],
      },
    ],
  },

  servicePage: {
    breadcrumbLabel: "Brödsmulor",
    home: "Start",
    services: "Tjänster",
    background: "Bakgrund",
    forWhom: "Passar dig som",
    included: "Det här ingår, punkt för punkt",
    youGet: "Vad du får",
    includedMark: "Ingår",
    priceLead: "Fast månadspris från 1 495 kr.",
    priceLink: "Se alla paket och vad som ingår",
    faqLabel: "Vanliga frågor",
    faqHeading: "Frågor om",
    related: "Hänger ihop med",
    citiesHeading: "Vi arbetar digitalt i hela Sverige",
    citiesText:
      "Avståndet påverkar varken pris eller svarstid. Läs om hur vi arbetar med företagare på din ort.",
    allCities: "Alla orter",
    ctaHeading: "Vill du veta vad det skulle kosta?",
    ctaText:
      "Kostnadsfri och förutsättningslös genomgång. Vi tittar på ditt bolag och ger dig en fast summa, innan du bestämmer dig.",
    ctaWhatsApp: "Skriv på WhatsApp",
    call: "Ring",
    indexTitle: "Våra tjänster | Bokföring, lön, bokslut och rådgivning",
    indexDescription:
      "Bokföring, lön och moms, bokslut och årsredovisning, företagsstart, myndighetskontakt och digitalisering. Allt till fast månadspris, digitalt i hela Sverige.",
    indexH1a: "Allt ditt företag behöver.",
    indexH1b: "Samlat.",
    indexIntro:
      "Sex områden som täcker en företagares hela ekonomiska år, från registreringen till bokslutet. Välj ett område så berättar vi exakt vad som ingår och hur vi arbetar med det.",
    indexCtaHeading: "Vet du inte vad du behöver?",
    indexCtaText:
      "De flesta behöver inte allt. Hör av dig så går vi igenom ditt bolag och säger vad som faktiskt behövs, och vad det skulle kosta.",
  },
  locationPage: {
    indexH1a: "Redovisningsbyrå i",
    indexH1b: "hela Sverige.",
    indexIntro:
      "Vi arbetar digitalt, vilket betyder att avståndet inte påverkar vare sig pris eller svarstid. Välj din ort så berättar vi hur vi arbetar med företagare just där.",
    indexTitle: "Redovisningsbyrå i hela Sverige | Nordic Phoenix",
    indexDescription:
      "Vi sköter bokföring, lön, bokslut och deklaration digitalt i hela Sverige. Välj din ort för att läsa mer om hur vi arbetar med företagare där.",
    breadcrumbLabel: "Brödsmulor",
    home: "Start",
    locations: "Orter",
    call: "Ring",
    business: "Näringslivet",
    whyHeading: "Därför passar vi företagare i",
    servicesHeading: "Vad vi gör för bolag i",
    includedMark: "Ingår",
    priceLead: "Fast månadspris från 1 495 kr.",
    priceLink: "Se alla paket och vad som ingår",
    faqLabel: "Vanliga frågor",
    faqHeading: "Frågor från företagare i",
    areasHeading: "Områden i",
    areasHeadingTail: "med omnejd",
    areasText:
      "Vi arbetar med företagare i hela regionen. Läs mer om hur vi arbetar där du håller till.",
    officeLabel: "Kontoret",
    addressLabel: "Adress",
    hoursLabel: "Öppettider",
    mapLink: "Vägbeskrivning i Google Maps",
    nearbyHeading: "Vi finns även på andra orter",
    allLocations: "Alla orter",
    ctaHeading: "Redo att lämna över bokföringen?",
    ctaText:
      "Kostnadsfri och förutsättningslös genomgång. Vi tittar på ditt bolag och säger vad det skulle kosta, innan du bestämmer dig.",
    ctaWhatsApp: "Skriv på WhatsApp",
  },
  reviews: {
    label: "Omdömen",
    h2a: "Vad våra kunder",
    h2b: "säger.",
    iframeTitle: "Kundomdömen om Nordic Phoenix",
  },


  about: {
    label: "Om Nordic Phoenix",
    h2a: "Mer än en redovisningsbyrå.",
    h2b: "En partner för företagets resa.",
    p1: "Nordic Phoenix grundades med ambitionen att göra redovisning, bokföring och ekonomisk rådgivning mer tydlig, trygg och tillgänglig för företagare i Sverige.",
    p2: "Vi arbetar nära våra kunder och hjälper dem att förstå sin ekonomi, fatta bättre beslut och känna sig säkra i kontakten med myndigheter.",
    videoTitle: "Om Nordic Phoenix",
  },

  klipp: {
    label: "Korta klipp",
    h2a: "En fråga,",
    h2b: "en minut.",
    sub: "Varje vecka tar vi en fråga som företagare ställer ofta och svarar kort och konkret. Inga självklarheter, utan det som brukar bli fel. Klippen är på persiska.",
    folj: "Följ på Instagram",
    spela: "Spela klippet",
    seInlagg: "Se inlägget",
  },

  pricing: {
    label: "Priser",
    h2a: "Tydliga paket.",
    h2b: "Inga överraskningar.",
    sub: "Fast månadspris utifrån företagets storlek och behov. Alla paket kan anpassas och priserna nedan är riktpriser.",
    popular: "Populärast",
    per: "kr/mån",
    cta: "Kom igång",
    includes: "Ingår:",
    note: "Alla priser exkl. moms. Vi skräddarsyr alltid paketet efter ditt företags behov. Kontakta oss för en exakt offert.",
    packages: [
      {
        name: "Bas",
        price: "1 495",
        desc: "För enskild firma och mindre bolag med få transaktioner.",
        featured: false,
        items: [
          "Löpande bokföring (upp till 25 verifikat/mån)",
          "Momsredovisning",
          "Digital dokumenthantering",
          "Skattekontoavstämning",
          "Support via WhatsApp och mejl",
        ],
      },
      {
        name: "Standard",
        price: "2 995",
        desc: "För växande aktiebolag som vill ha allt skött.",
        featured: true,
        items: [
          "Löpande bokföring (upp till 75 verifikat/mån)",
          "Lön för upp till 3 anställda",
          "Moms- och arbetsgivardeklaration",
          "Bokslut och årsredovisning",
          "Inkomstdeklaration",
          "Prioriterad personlig support",
        ],
      },
      {
        name: "Premium",
        price: "4 995",
        desc: "För bolag med anställda, volym och höga krav.",
        featured: false,
        items: [
          "Obegränsad löpande bokföring",
          "Lön för upp till 10 anställda",
          "Bokslut, årsredovisning och deklarationer",
          "Löpande rapportering och rådgivning",
          "Myndighetskontakter ingår",
          "Dedikerad konsult med direktnummer",
        ],
      },
    ],
  },

  languages: {
    label: "Svenska · English · فارسی",
    h2a: "Ekonomi på ett språk som känns",
    h2b: "tydligt och tryggt.",
    text: "Vi hjälper företagare att förstå regler, ekonomi och myndighetskrav på svenska, engelska och persiska, حسابداری به زبان فارسی. Språket ska aldrig stå mellan dig och kontrollen över din ekonomi.",
  },

  process: {
    label: "Så kommer du igång",
    h2a: "Tre steg till",
    h2b: "ordning och reda.",
    sub: "Ingen startsträcka, inga pärmar. Vi tar dig från första samtal till en lösning som känns rätt.",
    cta: "Ta första steget",
    steps: [
      {
        title: "Hör av dig",
        text: "Skriv på WhatsApp eller ring. Kostnadsfritt och förutsättningslöst. Vi lär känna dig och ditt företag.",
      },
      {
        title: "Vi går igenom företagets behov",
        text: "Tillsammans kartlägger vi ekonomi, rutiner och vad som ska lyftas av dina axlar.",
      },
      {
        title: "Vi hittar en lösning du känner dig trygg med",
        text: "Ett upplägg anpassat efter just ditt företag, med tydliga rutiner, fast pris och full överblick från dag ett.",
      },
    ],
  },

  sweden: {
    label: "Digital redovisning i hela Sverige",
    h2a: "Var du än driver ditt företag.",
    h2b: "Vi finns nära.",
    tail: "· och hela Sverige, digitalt ·",
    cities: [
      "Stockholm",
      "Göteborg",
      "Malmö",
      "Uppsala",
      "Västerås",
      "Örebro",
      "Linköping",
      "Helsingborg",
      "Jönköping",
      "Norrköping",
      "Lund",
      "Umeå",
      "Gävle",
    ],
  },

  why: {
    label: "Varför Nordic Phoenix",
    h2a: "Din ekonomi.",
    h2b: "Tydligare. Tryggare. Smartare.",
    reasons: [
      {
        title: "Helt digitalt arbetssätt",
        text: "Molnbaserad redovisning utan pärmar, med full överblick var du än är.",
      },
      {
        title: "Hela Sverige",
        text: "Kunder från Kiruna till Malmö. Avstånd spelar ingen roll.",
      },
      {
        title: "Personligt stöd",
        text: "Du pratar alltid med någon som kan ditt företag, inte en växel.",
      },
      {
        title: "Tydlig kommunikation",
        text: "Vi översätter siffror och regler till besked du kan agera på.",
      },
      {
        title: "Tre språk",
        text: "Rådgivning på svenska, engelska eller persiska. Det som ger dig störst trygghet.",
      },
      {
        title: "Mer än bokföring",
        text: "Myndighetskontakter, tillstånd, registreringar och rådgivning.",
      },
      {
        title: "För nya företagare",
        text: "Vi förstår småföretagare, nyföretagare och internationell bakgrund.",
      },
      {
        title: "Långsiktigt partnerskap",
        text: "Noggrannhet, ansvar och transparens. Relationer som håller.",
      },
    ],
  },

  banner: {
    h2a: "Prata med oss",
    h2b: "vi hjälper dig.",
    text: "Skriv till oss på WhatsApp eller ring direkt. Kostnadsfri rådgivning på en tid som passar dig. Välkommen.",
    cta1: "Skriv på WhatsApp",
    cta2: "Ring oss direkt",
    portraitAlt: "Ali Nahroudi, Nordic Phoenix",
  },


  footer: {
    tagline: "Redovisning för företagare som vill växa med trygghet.",
    company: "Företaget",
    follow: "Följ oss",
    ready: "Redo att börja?",
    privacy: "Integritetspolicy",
    consentSettings: "Inställningar för mätning",
    seo: "Redovisningsbyrå Stockholm · Sollentuna · Hela Sverige digitalt",
    /* {från} och {till} fylls med klockslagen ur content/site.ts, så att
       sidfoten och företagsschemat aldrig kan säga olika. */
    hours: "Öppet alla dagar {från} till {till}",
    credit: "Designad och utvecklad av",
    /* Sidan om persisk redovisning finns på svenska och persiska men inte
       på engelska, därför är fältet valfritt. */
    persianLanding: "Persisk redovisningsbyrå" as string | undefined,
  },

  videoguider: {
    metaTitle: "Videoguider | Nordic Phoenix",
    metaDescription:
      "Korta videoguider om bokföring, skatt och företagande, med den skrivna versionen till varje klipp.",
    label: "Videoguider",
    h1a: "Se först,",
    h1b: "läs sedan.",
    intro:
      "Varje klipp tar en fråga som företagare ställer ofta. Till varje film finns samma sak i skrift, för den som hellre läser eller vill kunna söka i texten.",
    lasArtikeln: "Läs artikeln",
    foljText: "Nya klipp varje vecka på Instagram.",
    senaste: "Senaste videon",
    fler: "Fler videor",
    stang: "Stäng",
  },

  blog: {
    metaTitle: "Insikter | Nordic Phoenix",
    metaDescription:
      "Guider och insikter om bokföring, moms, Skatteverket, bolagsstart och företagsekonomi. Från Nordic Phoenix Redovisningsbyrå.",
    eyebrow: "Insikter · Guider för företagare",
    h1a: "Vi gör ekonomi",
    h1b: "begripligt.",
    intro:
      "Guider om bokföring, moms, Skatteverket och bolagsstart, skrivna för företagare och inte för revisorer.",
    featured: "Utvald",
    readArticle: "Läs artikeln →",
    backToAll: "← Alla artiklar",
    readingTime: "min läsning",
    checklistTitle: "Handlingschecklista",
    authorLabel: "Skribent",
    faqTitle: "Vanliga frågor",
    /* Rubriken över källraden sist i artikeln. */
    sourcesTitle: "Källor",
    tocTitle: "I den här guiden",
    seKlippet: "Se klippet på Instagram",
    ctaTitle: "Vill du ha hjälp med det här?",
    ctaButton: "Kontakta oss",
  },

  kontakt: {
    label: "Kontakt",
    heading: "Skriv till oss",
    text: "Berätta kort vad du behöver hjälp med så hör vi av oss. Du får en bekräftelse på mejlen direkt.",
    namn: "Namn",
    epost: "E-post",
    telefon: "Telefon",
    valfritt: "(valfritt)",
    meddelande: "Vad behöver du hjälp med?",
    sprak: "Vi kontaktar dig på",
    sprakSv: "Svenska",
    sprakFa: "Persiska",
    sprakEn: "Engelska",
    skicka: "Skicka",
    skickar: "Skickar…",
    integritet: "Uppgifterna används bara för att svara på din förfrågan.",
    integritetLank: "Läs vår integritetspolicy",
    fel: "Det gick inte att skicka just nu. Försök igen om en stund, eller skriv till oss på WhatsApp.",
    felWhatsapp: "Skriv på WhatsApp",
    tackRubrik: "Tack, vi har fått din förfrågan",
    tackText: "Vi hör av oss så snart vi kan. En bekräftelse är på väg till din e-post.",
  },

  privacy: {
    metaTitle: "Integritetspolicy | Nordic Phoenix",
    metaDescription:
      "Så behandlar Nordic Phoenix Redovisningsbyrå AB personuppgifter.",
    title: "Integritetspolicy",
    updated: "Senast uppdaterad",
    body: [
      {
        heading: "Personuppgiftsansvarig",
        text: "Nordic Phoenix Redovisningsbyrå AB, org.nr 559577-4232, Bollstanäsvägen 3, 192 78 Sollentuna, ansvarar för behandlingen av de personuppgifter som samlas in via den här webbplatsen.",
      },
      {
        heading: "Vilka uppgifter vi samlar in",
        text: "Vi samlar in de uppgifter du själv lämnar när du kontaktar oss via kontaktformuläret, chatt, WhatsApp, telefon eller mejl. Det kan vara namn, telefonnummer, e-postadress och det ärende du beskriver.",
      },
      {
        heading: "Varför vi behandlar uppgifterna",
        text: "Uppgifterna används för att besvara din förfrågan, lämna offert och vid ett eventuellt uppdrag fullgöra avtalet med dig. Den rättsliga grunden är berättigat intresse respektive fullgörande av avtal.",
      },
      {
        heading: "Hur länge vi sparar dem",
        text: "Kontaktförfrågningar som inte leder till uppdrag raderas senast tolv månader efter senaste kontakt. Uppdragsrelaterade uppgifter sparas så länge bokföringslagen kräver.",
      },
      {
        heading: "Mottagare",
        text: "Vi använder leverantörer för chattfunktion, kundregister, utskick av e-post och drift av webbplatsen, vilka behandlar uppgifter för vår räkning enligt personuppgiftsbiträdesavtal. Har du samtyckt till mätning delas uppgifter dessutom med Google och Meta enligt avsnittet nedan. Vi säljer aldrig dina uppgifter vidare.",
      },
      {
        heading: "Mätning och cookies",
        text: "Med ditt samtycke använder vi Google Analytics för att se hur webbplatsen används, och Meta Pixel för att kunna visa relevanta annonser på Facebook och Instagram. Båda lagrar uppgifter i din webbläsare och för över uppgifter till Google respektive Meta, som kan behandla dem utanför EU. Den rättsliga grunden är ditt samtycke. Säger du nej laddas ingen av dem över huvud taget, och webbplatsen fungerar likadant. Du kan ändra dig när som helst via Inställningar för mätning längst ner på sidan.",
      },
      {
        heading: "Dina rättigheter",
        text: "Du har rätt att begära utdrag, rättelse eller radering av dina uppgifter, samt att invända mot behandlingen. Kontakta oss på 072-008 40 00. Du kan också vända dig till Integritetsskyddsmyndigheten med klagomål.",
      },
    ],
  },

  consent: {
    title: "Cookies",
    /* En mening. Rutan ska gå att läsa på ett ögonkast, och detaljerna hör
       hemma i integritetspolicyn som ändå länkas intill.

       Marknadsföring måste nämnas. Vi laddar Meta Pixel, som är en annonspixel
       och inte ett analysverktyg. Ett samtycke gäller bara det besökaren
       faktiskt fått veta, så en text som bara säger "analysera" hade gjort
       samtycket ogiltigt för just den delen. */
    text: "Vi använder kakor för att analysera hur sajten används och för marknadsföring.",
    readMore: "Läs vår integritetspolicy.",
    accept: "Godkänn",
    decline: "Avböj",
  },

  preferredSource: {
    heading: "Vill du se fler guider från oss på Google?",
    text: "Lägg till oss som en föredragen källa på Google så blir det enklare att hitta våra nya guider och artiklar.",
    archiveHeading: "Följ våra guider via Google",
    archiveText:
      "Lägg till oss som en föredragen källa så kan Google prioritera våra guider när du söker inom våra ämnesområden.",
  },

  templates: {
    metaTitle: "Mallar och blanketter för företagare | Nordic Phoenix",
    metaDescription:
      "Ladda ner mallar och blanketter du behöver som företagare i Sverige. Kostnadsfritt och utan registrering, från Nordic Phoenix Redovisningsbyrå.",
    eyebrow: "Mallar · Blanketter",
    h1a: "Dokumenten du behöver,",
    h1b: "färdiga att fylla i.",
    intro:
      "Blanketter och mallar som återkommer i vardagen för dig som driver företag. Utan registrering och utan att du behöver lämna några uppgifter.",
    download: "Ladda ner",
    toIssuer: "Till blanketten",
    officialBadge: "Officiell blankett",
    publishedBy: "Utgiven av",
    disclaimer:
      "Mallarna är ett stöd och inte juridisk rådgivning. Officiella blanketter länkar vi till hos utgivaren i stället för att spara en kopia här, eftersom det alltid är utgivarens senaste version som gäller. Är du osäker på hur en blankett ska fyllas i, hör av dig så går vi igenom den tillsammans.",
    ctaHeading: "Hittar du inte den mall du söker?",
    ctaText:
      "Hör av dig så tar vi fram den åt dig. Vi hjälper också till med att fylla i blanketterna rätt första gången.",
    nav: "Mallar",
  },
};

/**
 * Formen härleds ur den svenska ordlistan. `as const` används medvetet inte:
 * en och fa ska matcha nycklarna, inte de svenska strängarna.
 */
export type Dictionary = typeof sv;
