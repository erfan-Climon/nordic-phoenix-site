import type { Article } from "@/content/blog";

/**
 * Artiklarna som hör till de korta klippen på Instagram.
 *
 * De är skrivna direkt på persiska och finns inte på svenska. Se
 * `endastSprak` i `blog.ts` för varför det är tillåtet här men inte annars.
 * Varje text är den skrivna versionen av vad som sägs i klippet, inte en
 * fristående guide som råkar ligga nära ämnet, och `klipp` pekar ut filmen
 * så att den visas högt upp i artikeln.
 *
 * Bara klipp som redan ligger ute på Instagram står här, av samma skäl som
 * i `klipp.ts`: sajten ska inte publicera före kontot. Datumet är klippets
 * publiceringsdatum på Instagram.
 *
 * Bilden till varje artikel är en stillbild ur artikelns eget klipp,
 * beskuren till 3:2. Ingen artikel läggs in utan bild.
 *
 * Sakuppgifterna är kontrollerade mot Skatteverket och Bokföringsnämnden i
 * november 2026. Där klippet förenklar följer texten myndigheten, inte
 * klippet. Det gäller särskilt räkneexemplet för preliminärskatt. De tre
 * artiklarna från slutet av november och december är kontrollerade den
 * 19 december 2026. I arkivklippet sägs att Skatteverket kan gå sju år
 * tillbaka. Sju år är tiden underlagen ska sparas; efterbeskattning går
 * högst sex år, och det är så texten säger.
 */
export const klippartiklar: Article[] = [
  {
    /* Filmen publicerades på Instagram den 20 december 2026:
       https://www.instagram.com/nordic.phoenix.redovisning/reel/DhK9vvqqo64/
       Originalfilen har inte kommit in. Tills dess saknas `klipp`, och
       artikeln står i blogglistan i stället för på videosidan. När filen
       finns: lägg posten i klipp.ts, sätt `klipp` här och ta om stillbilden
       ur originalet.

       bokslut-checklista går igenom hela bokslutet. Den här håller sig till
       de tre sakerna i filmen, alltså det som ska göras före årsskiftet. */
    slug: "payan-sal-mali-31-december",
    endastSprak: "fa",
    tag: "پایان سال مالی",
    date: "دسامبر ۲۰۲۶",
    published: "2026-12-20",
    readingMinutes: 4,
    title: "پایان سال مالی در سوئد: سه کار پیش از ۳۱ دسامبر",
    titleLead: "پایان سال مالی در سوئد:",
    titleAccent: "سه کار پیش از ۳۱ دسامبر",
    excerpt:
      "برای بیشتر شرکت‌ها سال مالی ۳۱ دسامبر تمام می‌شود. سه کار ساده پیش از پایان سال: رسیدها، فاکتورهای ۲۰۲۶ و تطبیق بانک با دفاتر.",
    intro:
      "۳۱ دسامبر نزدیک است و برای بیشتر شرکت‌ها سال مالی همان روز تمام می‌شود. اگر پیش از آن سه کار را انجام دهید، بستن حساب‌ها در ژانویه بسیار ساده‌تر می‌شود: رسیدها را جمع کنید، فاکتورهای ۲۰۲۶ را بررسی کنید و بانک را با دفاتر تطبیق دهید.",
    image: "/assets/blogg/payan-sal-mali-31-december.webp",
    imageAlt:
      "تصویر کارتونی از علی نهرودی که با نگرانی به تقویم پایان سال اشاره می‌کند",
    metaTitle: "پایان سال مالی در سوئد: سه کار پیش از ۳۱ دسامبر | Nordic Phoenix",
    metaDescription:
      "سال مالی شرکت شما ۳۱ دسامبر تمام می‌شود؟ رسیدها را جمع کنید، فاکتورهای ۲۰۲۶ را بررسی کنید و بانک را با دفاتر تطبیق دهید. راهنمای کوتاه فارسی.",
    blocks: [
      { type: "heading", text: "آیا سال مالی شما ۳۱ دسامبر تمام می‌شود؟" },
      {
        type: "paragraph",
        text: "در enskild firma سال مالی همان سال تقویمی است و ۳۱ دسامبر تمام می‌شود. تنها استثنا سال شروع کار است که می‌تواند کوتاه‌تر یا طولانی‌تر باشد، اما نه بیشتر از ۱۸ ماه.",
      },
      {
        type: "paragraph",
        text: "aktiebolag می‌تواند سال مالی دیگری داشته باشد که به آن brutet räkenskapsår می‌گویند، مثلاً از ۱ ژوئیه تا ۳۰ ژوئن. اگر مطمئن نیستید، در اساسنامه شرکت (bolagsordning) نگاه کنید. سال مالی شما آنجا نوشته شده است.",
      },

      { type: "heading", text: "۱. رسیدها را جمع‌آوری کنید" },
      {
        type: "paragraph",
        text: "هر ثبت حسابداری باید سند داشته باشد. پیدا کردن رسیدی که هفته پیش گرفته‌اید آسان است، اما پیدا کردن همان رسید در ماه مارس نه. این جاها را بگردید:",
      },
      {
        type: "list",
        items: [
          "ایمیل‌ها: فاکتور و رسید اشتراک‌ها، بلیت‌ها و خریدهای اینترنتی.",
          "کیف پول، ماشین و جیب کت: رسید پارکینگ، بنزین و ناهار کاری.",
          "کارت شخصی: خریدهایی که با پول خودتان برای شرکت کرده‌اید.",
          "فروشگاه‌ها و تأمین‌کنندگان: اگر رسیدی گم شده، همین حالا نسخه دوباره بخواهید.",
        ],
      },
      {
        type: "paragraph",
        text: "از ۱ ژوئیه ۲۰۲۴ لازم نیست رسید کاغذی را بعد از اسکن نگه دارید، به شرط آنکه نسخه دیجیتال در برنامه حسابداری ذخیره شده باشد و قابل تغییر یا حذف نباشد.",
      },

      { type: "heading", text: "۲. فاکتورهای ۲۰۲۶ را بررسی کنید" },
      {
        type: "list",
        items: [
          "کار انجام‌شده: آیا برای همه کارهایی که در سال ۲۰۲۶ تمام شده فاکتور فرستاده‌اید؟",
          "فاکتورهای پرداخت‌نشده مشتریان: فهرست کنید چه کسی هنوز پول نداده و یادآوری بفرستید.",
          "فاکتورهای دریافتی: آیا همه فاکتورهای تأمین‌کنندگان رسیده و ثبت شده است؟",
        ],
      },
      {
        type: "paragraph",
        text: "یک اشتباه رایج درباره روش نقدی (kontantmetoden) است. در طول سال، خرید و فروش را وقتی ثبت می‌کنید که پول جابه‌جا می‌شود. اما در پایان سال مالی باید همه طلب‌ها و بدهی‌های پرداخت‌نشده را هم ثبت کنید. پس فاکتوری که در دسامبر فرستاده‌اید و در ژانویه پرداخت می‌شود، در حساب‌های ۲۰۲۶ می‌آید.",
      },

      { type: "heading", text: "۳. بانک را با دفاتر تطبیق دهید" },
      {
        type: "paragraph",
        text: "مانده حساب بانکی در ۳۱ دسامبر باید با مانده همان حساب در دفاتر یکی باشد. اگر یکی نیست، معمولاً یکی از این‌ها دلیل آن است:",
      },
      {
        type: "list",
        items: [
          "خریدی که ثبت نشده، چون رسید آن نرسیده است.",
          "پرداختی که دو بار ثبت شده است.",
          "پولی که بین حساب شخصی و حساب شرکت جابه‌جا شده است.",
          "کارمزد بانک یا بهره‌ای که فراموش شده است.",
        ],
      },
      {
        type: "paragraph",
        text: "حساب مالیاتی شرکت (skattekonto) را هم به همین شکل کنترل کنید. نگاه کردن به آن چند دقیقه طول می‌کشد و اختلاف‌ها را زود نشان می‌دهد.",
      },

      { type: "heading", text: "بعد از ۳۱ دسامبر چه تاریخ‌هایی مهم است؟" },
      {
        type: "paragraph",
        text: "اگر سال مالی شما ۳۱ دسامبر ۲۰۲۶ تمام می‌شود، این تاریخ‌ها را در تقویم بنویسید:",
      },
      {
        type: "list",
        items: [
          "برای enskild firma: اظهارنامه با ضمیمه NE تا ۳ مه ۲۰۲۷، و moms سالانه تا ۱۲ مه ۲۰۲۷ اگر با کشورهای دیگر اتحادیه اروپا تجارت ندارید.",
          "برای aktiebolag: گزارش سالانه (årsredovisning) باید در مدت هفت ماه از پایان سال مالی به Bolagsverket برسد. جریمه اولین تأخیر ۷٬۵۰۰ کرون است.",
          "برای aktiebolag: اظهارنامه Inkomstdeklaration 2 تا ۲ اوت ۲۰۲۷.",
          "اگر aktiebolag شما باید بیش از ۳۰٬۰۰۰ کرون مالیات اضافه بپردازد: با واریز تا ۱۲ فوریه ۲۰۲۷ به skattekonto می‌توان از بهره (kostnadsränta) جلوگیری کرد. برای مبالغ کمتر، تاریخ ۳ مه ۲۰۲۷ است.",
        ],
      },
    ],
    checklist: [
      "رسیدهای ایمیل، کیف پول و ماشین را جمع و ثبت کنید.",
      "برای همه کارهای تمام‌شده سال ۲۰۲۶ فاکتور بفرستید.",
      "فهرست طلب‌ها و بدهی‌های پرداخت‌نشده در ۳۱ دسامبر را تهیه کنید.",
      "مانده بانک و skattekonto را با دفاتر مقایسه کنید.",
      "تاریخ‌های سال ۲۰۲۷ را در تقویم بنویسید.",
    ],
    faq: [],
    cta: "مطمئن نیستید حساب‌های سال ۲۰۲۶ آماده است؟ به فارسی با ما صحبت کنید. گفت‌وگوی اول رایگان است.",
    kallor: [
      {
        titel: "Skatteverket, Bokföring, vad kräver lagen?",
        url: "https://www.skatteverket.se/foretag/drivaforetag/bokforingochbokslut/bokforingvadkraverlagen.4.18e1b10334ebe8bc80005195.html",
      },
      {
        titel: "Skatteverket, Deklarera enskild näringsverksamhet",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraenskildnaringsverksamhet.4.133ff59513d6f9ee2ebf00.html",
      },
      {
        titel:
          "Skatteverket, Deklarera åt ett aktiebolag eller en ekonomisk förening",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraatettaktiebolagellerenekonomiskforening.4.46ae6b26141980f1e2d1261.html",
      },
      {
        titel: "Bolagsverket, Ändra räkenskapsår för aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/drivaaktiebolag/andrarakenskapsarforaktiebolag.581.html",
      },
      {
        titel: "Bolagsverket, Årsredovisningsguiden för aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag/arsredovisningsguidenforaktiebolag.5550.html",
      },
    ],
  },
  {
    slug: "bayegani-madarek-hesabdari",
    endastSprak: "fa",
    klipp: "spara-underlagen-sju-ar",
    tag: "حسابداری",
    date: "دسامبر ۲۰۲۶",
    published: "2026-12-07",
    readingMinutes: 4,
    title: "بایگانی مدارک حسابداری: چرا باید رسیدها را هفت سال نگه دارید",
    titleLead: "بایگانی مدارک حسابداری:",
    titleAccent: "چرا باید رسیدها را هفت سال نگه دارید",
    excerpt:
      "Skatteverket می‌تواند سال‌ها بعد درباره moms و هزینه‌های شرکت سؤال کند. ببینید چه مدارکی را، چطور و تا چه زمانی باید نگه دارید.",
    intro:
      "«من که یادم نمیاد هفت سال پیش چیکار کردم!» درست است، و دقیقاً به همین دلیل باید مدارک را نگه دارید. وقتی Skatteverket سال‌ها بعد سؤال می‌کند، حافظه شما کافی نیست؛ سند لازم است.",
    image: "/assets/blogg/bayegani-madarek-hesabdari.webp",
    imageAlt:
      "علی نهرودی از ققنوس شمالی درباره بایگانی مدارک حسابداری توضیح می‌دهد",
    metaTitle: "بایگانی مدارک حسابداری در سوئد: قانون هفت سال | Nordic Phoenix",
    metaDescription:
      "رسیدها و فاکتورهای شرکت را در سوئد چند سال باید نگه داشت؟ قانون هفت سال، نگهداری دیجیتال یا کاغذی و شماره verifikation به زبان ساده.",
    blocks: [
      { type: "heading", text: "مدارک را چند سال باید نگه داشت؟" },
      {
        type: "paragraph",
        text: "طبق قانون حسابداری سوئد (bokföringslagen) مدارک حسابداری باید تا هفت سال پس از پایان سال تقویمی‌ای که سال مالی در آن تمام شده نگهداری شوند. مثال: اگر سال مالی شما ۳۱ دسامبر ۲۰۲۴ تمام شده باشد، مدارک آن سال را باید تا پایان سال ۲۰۳۱ نگه دارید.",
      },
      { type: "heading", text: "Skatteverket چه سؤالی ممکن است بپرسد؟" },
      {
        type: "paragraph",
        text: "فرض کنید سال ۲۰۳۰ است و Skatteverket درباره سال ۲۰۲۴ از شما سؤال می‌کند. اگر اطلاعات نادرستی داده شده باشد، Skatteverket می‌تواند تا شش سال بعد مالیات را اصلاح کند. سؤال‌ها معمولاً از این جنس هستند:",
      },
      {
        type: "list",
        items: [
          "درآمد مشمول مالیات و moms را چطور حساب کرده‌اید؟",
          "مبلغ moms که از Skatteverket پس گرفته‌اید مربوط به کدام خریدهاست؟",
          "کدام هزینه‌ها را در شرکت ثبت کرده‌اید و سند آن‌ها کجاست؟",
        ],
      },
      {
        type: "paragraph",
        text: "اگر نتوانید سند را نشان دهید، ممکن است کسر هزینه یا moms پذیرفته نشود و علاوه بر مالیات، جریمه مالیاتی (skattetillägg) هم بپردازید. بی‌توجهی جدی به حسابداری می‌تواند پیامد حقوقی هم داشته باشد.",
      },
      { type: "heading", text: "دیجیتال یا کاغذی، هر دو ممکن است" },
      {
        type: "list",
        items: [
          "دیجیتال: در نرم‌افزارهایی مثل Fortnox یا Visma سند را مستقیم به ثبت حسابداری (verifikation) وصل کنید.",
          "کاغذی: شماره verifikation را روی هر رسید بنویسید و آن‌ها را به ترتیب بایگانی کنید.",
          "رسید دیجیتال، مثلاً فاکتور PDF، باید به همان شکل دیجیتال که دریافت شده نگهداری شود. چاپ کردن آن کافی نیست.",
        ],
      },
      { type: "heading", text: "آیا می‌توان رسید کاغذی را دور انداخت؟" },
      {
        type: "paragraph",
        text: "از اول ژوئیه ۲۰۲۴ بله، به شرط اینکه رسید را اسکن یا عکس‌برداری کرده باشید و مطمئن باشید اطلاعات آن تغییر نمی‌کند و از بین نمی‌رود. قبل از دور انداختن نگاه کنید که تاریخ، مبلغ، moms و نام فروشنده در تصویر خوانا باشد.",
      },
      { type: "heading", text: "یک عادت ساده" },
      {
        type: "paragraph",
        text: "رسید را همان روز خرید ثبت کنید. هر سندی که امروز به شماره verifikation وصل شود، چند سال دیگر در چند ثانیه پیدا می‌شود.",
      },
    ],
    checklist: [],
    faq: [],
    cta: "مطمئن نیستید مدارک شرکتتان کامل است؟ با ما تماس بگیرید تا بایگانی شما را با هم بررسی کنیم.",
    kallor: [
      {
        titel: "Skatteverket, Bokföring, vad kräver lagen?",
        url: "https://www.skatteverket.se/foretag/drivaforetag/bokforingochbokslut/bokforingvadkraverlagen.4.18e1b10334ebe8bc80005195.html",
      },
      {
        titel: "Bokföringsnämnden, Arkivering",
        url: "https://www.bfn.se/fragor-och-svar/arkivering/",
      },
      {
        titel: "Skatteverket, Rätta oriktig uppgift på eget initiativ, för företag",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/skattetillaggforforetag/sjalvrattelseavdeklarationforetag.4.2cf1b5cd163796a5c8bc43e.html",
      },
    ],
  },

  {
    slug: "hadiye-krismas-karkonan",
    endastSprak: "fa",
    klipp: "julgava-till-personalen",
    tag: "کارفرما",
    date: "نوامبر ۲۰۲۶",
    published: "2026-11-30",
    readingMinutes: 3,
    title: "هدیه کریسمس به کارمندان: تا ۶۰۰ کرون بدون مالیات",
    titleLead: "هدیه کریسمس به کارمندان:",
    titleAccent: "تا ۶۰۰ کرون بدون مالیات",
    excerpt:
      "هدیه کریسمس تا سقف ۶۰۰ کرون با moms برای کارمند بدون مالیات است. ببینید چرا یک کرون بیشتر همه چیز را عوض می‌کند.",
    intro:
      "می‌خواهید امسال به کارمندانتان هدیه کریسمس (julgåva) بدهید؟ خبر خوب این است که شرکت می‌تواند آن را هزینه کند و کارمند مالیاتی نمی‌پردازد. فقط باید سقف مبلغ و نوع هدیه را رعایت کنید.",
    image: "/assets/blogg/hadiye-krismas-karkonan.webp",
    imageAlt:
      "علی نهرودی از ققنوس شمالی درباره هدیه کریسمس به کارمندان توضیح می‌دهد",
    metaTitle: "هدیه کریسمس به کارمندان در سوئد (Julgåva) | Nordic Phoenix",
    metaDescription:
      "هدیه کریسمس به کارمندان تا ۶۰۰ کرون با moms بدون مالیات است. شرایط، هدیه نقدی، کارت هدیه و ثبت هزینه در شرکت به زبان فارسی.",
    blocks: [
      { type: "heading", text: "قانون ۶۰۰ کرون" },
      {
        type: "paragraph",
        text: "اگر ارزش هدیه برای هر کارمند حداکثر ۶۰۰ کرون با احتساب moms باشد:",
      },
      {
        type: "list",
        items: [
          "کارمند برای آن مالیات نمی‌دهد.",
          "شرکت برای آن arbetsgivaravgift نمی‌پردازد.",
          "شرکت می‌تواند آن را به عنوان هزینه ثبت کند و moms خرید را هم کسر کند.",
        ],
      },
      {
        type: "paragraph",
        text: "هزینه‌های اداری و ارسال هدیه جزو این ۶۰۰ کرون حساب نمی‌شود.",
      },
      { type: "heading", text: "اگر هدیه ۶۵۰ کرون شد چه؟" },
      {
        type: "paragraph",
        text: "در این صورت فقط ۵۰ کرون اضافه مشمول مالیات نمی‌شود، بلکه کل هدیه از اولین کرون مشمول مالیات است. کارمند باید برای تمام ارزش آن مالیات بدهد و شرکت هم arbetsgivaravgift بپردازد. پس قیمت را همیشه با moms حساب کنید.",
      },
      { type: "heading", text: "هدیه نباید پول باشد" },
      {
        type: "list",
        items: [
          "پول نقد یا واریز به حساب: بدون مالیات نیست و مثل حقوق حساب می‌شود.",
          "کارت هدیه‌ای که بتوان آن را با پول عوض کرد: مثل پول نقد است.",
          "یک کالا، مثلاً سبد خوراکی یا وسیله خانه: تا ۶۰۰ کرون مشکلی ندارد.",
        ],
      },
      { type: "heading", text: "هدیه برای همه، نه فقط یک نفر" },
      {
        type: "paragraph",
        text: "هدیه کریسمس باید به همه کارمندان یا به گروه بزرگی از آن‌ها داده شود. اگر فقط به یک نفر از میان چند کارمند هدیه بدهید، ممکن است بدون مالیات حساب نشود.",
      },
      { type: "heading", text: "قبل از خرید" },
      {
        type: "paragraph",
        text: "قیمت هر هدیه را با moms کنترل کنید، رسید را نگه دارید و روی آن بنویسید که هدیه کریسمس برای چه کسانی بوده است.",
      },
    ],
    checklist: [],
    faq: [],
    cta: "درباره هدیه یا مزایای کارمندان سؤال دارید؟ قبل از خرید با ما تماس بگیرید.",
    kallor: [
      {
        titel: "Skatteverket, Gåvor till anställda",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/lonochersattning/formaner/gavor.4.5b35a6251761e691420c9e.html",
      },
    ],
  },

  {
    slug: "vaxa-stod-estekhdam",
    endastSprak: "fa",
    klipp: "vaxa-stod-vid-anstallning",
    tag: "کارفرما",
    date: "نوامبر ۲۰۲۶",
    published: "2026-11-23",
    readingMinutes: 4,
    title: "Växa-stöd: کمک دولت سوئد برای استخدام کارمند اول و دوم",
    titleLead: "Växa-stöd:",
    titleAccent: "کمک دولت سوئد برای استخدام کارمند اول و دوم",
    excerpt:
      "با Växa-stöd سهم شما از حق بیمه کارفرما به جای ۳۱٫۴۲٪ می‌تواند ۱۰٫۲۱٪ باشد. ببینید چه شرکت‌هایی و چطور می‌توانند درخواست بدهند.",
    intro:
      "در سوئد شرکت دارید و می‌خواهید اولین یا دومین کارمندتان را استخدام کنید؟ دولت با Växa-stöd (وکسا استود) بخشی از هزینه را برمی‌گرداند تا شرکت‌های کوچک بتوانند رشد کنند.",
    image: "/assets/blogg/vaxa-stod-estekhdam.webp",
    imageAlt:
      "علی نهرودی از ققنوس شمالی درباره Växa-stöd و استخدام توضیح می‌دهد",
    metaTitle: "Växa-stöd به فارسی: کمک استخدام در سوئد | Nordic Phoenix",
    metaDescription:
      "Växa-stöd چیست؟ شرایط، سقف حقوق ۳۵ هزار کرون، مدت ۲۴ ماه و روش درخواست ماهانه از Skatteverket برای کارمند اول و دوم، به زبان فارسی.",
    blocks: [
      { type: "heading", text: "Växa-stöd چیست؟" },
      {
        type: "paragraph",
        text: "کارفرما علاوه بر حقوق، ۳۱٫۴۲٪ arbetsgivaravgift می‌پردازد. با Växa-stöd هزینه نهایی شما برای کارمند اول و دوم فقط ۱۰٫۲۱٪ است. این کمک برای حقوق تا سقف ۳۵ هزار کرون در ماه و حداکثر برای ۲۴ ماه پشت سر هم داده می‌شود.",
      },
      { type: "heading", text: "یک مثال با دو کارمند" },
      {
        type: "list",
        items: [
          "حقوق هر کارمند: ۳۵ هزار کرون در ماه.",
          "بازپرداخت برای هر کارمند: ۲۱٫۲۱٪ از حقوق، یعنی حدود ۷٬۴۰۰ کرون در ماه.",
          "برای دو کارمند: نزدیک به ۱۵ هزار کرون در ماه.",
        ],
      },
      { type: "heading", text: "شرایط اصلی" },
      {
        type: "list",
        items: [
          "شرکت از اول ژانویه ۲۰۲۴ هیچ کارمندی نداشته یا فقط یک کارمند داشته است.",
          "اگر از قبل یک کارمند داشته‌اید، می‌توانید فقط برای یک نفر دیگر کمک بگیرید.",
          "استخدام باید حداقل سه ماه پشت سر هم و حداقل ۲۰ ساعت در هفته باشد.",
          "مالک و مدیر شرکت و بستگان نزدیک آن‌ها شامل این کمک نمی‌شوند.",
        ],
      },
      { type: "heading", text: "از سال ۲۰۲۶ باید برای هر ماه درخواست بدهید" },
      {
        type: "paragraph",
        text: "روش کار عوض شده است. قبلاً کاهش مستقیم در اظهارنامه انجام می‌شد، اما از دوره ژانویه ۲۰۲۶ به این ترتیب است:",
      },
      {
        type: "list",
        items: [
          "اول arbetsgivardeklaration همان ماه را می‌فرستید و حق بیمه کامل را می‌پردازید.",
          "بعد درخواست بازپرداخت را در سرویس اینترنتی Skatteverket ثبت می‌کنید.",
          "اگر درخواست تأیید شود، مبلغ به skattekonto شرکت واریز می‌شود.",
        ],
      },
      {
        type: "paragraph",
        text: "مهلت درخواست یک سال پس از همان ماه است. حسابدار شما هم می‌تواند این کار را انجام دهد، اما باید در Skatteverket برای Växa-stöd به عنوان نماینده (ombud) ثبت شده باشد. نمایندگی معمولی برای اظهارنامه کافی نیست.",
      },
      { type: "heading", text: "قبل از امضای قرارداد بررسی کنید" },
      {
        type: "paragraph",
        text: "Skatteverket می‌تواند بعداً هم درخواست را کنترل کند و برای اطلاعات نادرست جریمه بگیرد. بهتر است شرایط شرکت و کارمند را پیش از استخدام بررسی کنید و بودجه را طوری بچینید که پرداخت حق بیمه کامل در ابتدا برایتان مشکلی نسازد.",
      },
    ],
    checklist: [],
    faq: [],
    cta: "می‌خواهید بدانید شرکت شما شامل Växa-stöd می‌شود یا نه؟ قبل از استخدام با ما تماس بگیرید.",
    kallor: [
      {
        titel: "Skatteverket, Regler för växa-stöd",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/vaxastod/reglerforvaxastod.4.361dc8c15312eff6fd37447.html",
      },
      {
        titel: "Skatteverket, Ansök om växa-stöd",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/vaxastod/ansokomvaxastod.4.4a54dc8b19aa6175a151f63.html",
      },
    ],
  },

  {
    slug: "kharid-ba-kart-sherkat",
    endastSprak: "fa",
    klipp: "kop-med-foretagskort",
    tag: "هزینه شرکت",
    date: "نوامبر ۲۰۲۶",
    published: "2026-11-16",
    readingMinutes: 3,
    title: "خرید با کارت شرکت: کدام هزینه‌ها را می‌توان در شرکت ثبت کرد",
    titleLead: "خرید با کارت شرکت:",
    titleAccent: "کدام هزینه‌ها را می‌توان در شرکت ثبت کرد",
    excerpt:
      "پرداخت با کارت شرکت به معنی هزینه شرکت نیست. ببینید کدام خریدها را می‌توانید bokföra کنید و کدام را نه.",
    intro:
      "چندی پیش یکی از مشتریان با ما تماس گرفت و گفت: «چون یک مسافرت را با کارت شرکت خریدم، پس باید آن را در شرکت bokföra کنید.» این یکی از رایج‌ترین اشتباهات صاحبان شرکت است، بنابراین خواستیم موضوع را برای همه روشن کنیم.",
    image: "/assets/blogg/kharid-ba-kart-sherkat.webp",
    imageAlt: "خرید با کارت شرکت و ثبت هزینه در حسابداری",
    metaTitle: "خرید با کارت شرکت: کدام هزینه‌ها قابل ثبت است | Nordic Phoenix",
    metaDescription:
      "پرداخت با کارت شرکت به معنی هزینه شرکت نیست. ببینید کدام خریدها را می‌توانید bokföra کنید و کدام را نه.",
    blocks: [
      {
        type: "heading",
        text: "قانون اصلی: هزینه باید به فعالیت شرکت مربوط باشد",
      },
      {
        type: "paragraph",
        text: "فقط هزینه‌هایی را می‌توانید در شرکت به عنوان هزینه ثبت و از مالیات کسر کنید که برای فعالیت و کسب درآمد شرکت لازم هستند. اینکه پرداخت با کارت شرکت یا از حساب شرکت انجام شده، هیچ تغییری در این قانون نمی‌دهد. مهم نیست با کدام کارت پرداخت کرده‌اید؛ مهم این است که کالا یا خدمتی که خریده‌اید با بیزینس شما همخوانی داشته باشد.",
      },
      { type: "heading", text: "دو مثال از ویدیو" },
      {
        type: "list",
        items: [
          "سفر خانوادگی: اگر شرکت تاکسی دارید و یک سفر خانوادگی را با کارت شرکت می‌خرید، این سفر هزینه شرکت نیست و نمی‌توان آن را bokföra کرد.",
          "غذای شخصی: اگر شرکت ساختمانی دارید و سر پروژه گرسنه‌تان می‌شود و در مک‌دونالد غذا می‌خورید، این غذا هزینه شخصی است. داشتن رسید آن را به هزینه شرکت تبدیل نمی‌کند. برای سفرهای کاری و پذیرایی از مشتریان (representation) قوانین جداگانه‌ای وجود دارد.",
        ],
      },
      { type: "heading", text: "اگر خرید شخصی را با کارت شرکت انجام دادید" },
      {
        type: "paragraph",
        text: "این اتفاق می‌افتد، اما آن را به عنوان هزینه شرکت ثبت نکنید.",
      },
      {
        type: "list",
        items: [
          "در aktiebolag: مبلغ را به شرکت برگردانید. در غیر این صورت ممکن است وام ممنوع (förbjudet lån) یا مزیت مشمول مالیات (förmån) حساب شود.",
          "در enskild firma: مبلغ به عنوان برداشت شخصی (eget uttag) ثبت می‌شود، نه هزینه.",
        ],
      },
      { type: "heading", text: "یک سؤال ساده قبل از هر خرید" },
      {
        type: "paragraph",
        text: "از خودتان بپرسید: آیا این خرید به بیزینس من مربوط است؟ اگر جواب نه است، آن را از حساب شخصی پرداخت کنید. اگر مطمئن نیستید، قبل از ثبت با ما تماس بگیرید.",
      },
    ],
    checklist: [],
    faq: [],
    cta: "مطمئن نیستید یک خرید هزینه شرکت حساب می‌شود یا نه؟ قبل از ثبت با ما تماس بگیرید.",
    kallor: [
      {
        titel: "Skatteverket, Avdrag för företag",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/avdragforforetag.4.3152d9ac158968eb8fd54b.html",
      },
    ],
  },

  {
    slug: "pool-dar-hesab-ya-sood",
    endastSprak: "fa",
    klipp: "pengar-pa-kontot-eller-vinst",
    tag: "حسابداری",
    date: "نوامبر ۲۰۲۶",
    published: "2026-11-10",
    readingMinutes: 4,
    title: "پول در حساب بانکی یا سود شرکت: چرا این دو یکی نیستند",
    titleLead: "پول در حساب بانکی یا سود شرکت:",
    titleAccent: "چرا این دو یکی نیستند",
    excerpt:
      "موجودی حساب بانکی نشان نمی‌دهد شرکت سودده است یا ضررده. ببینید چرا ممکن است پول نداشته باشید ولی سود کرده باشید.",
    intro:
      "«پول تو حسابم ندارم، پس چرا می‌گید سود کردم؟» این سؤال را زیاد می‌شنویم. جواب در تفاوت بین موجودی حساب بانکی و حسابداری شرکت است. این دو عدد تقریباً هیچ‌وقت یکی نیستند.",
    image: "/assets/blogg/pool-dar-hesab-ya-sood.webp",
    imageAlt: "موجودی حساب بانکی در برابر سود شرکت",
    metaTitle: "پول در حساب بانکی یا سود شرکت | Nordic Phoenix",
    metaDescription:
      "موجودی حساب بانکی نشان نمی‌دهد شرکت سودده است یا ضررده. ببینید چرا ممکن است پول نداشته باشید ولی سود کرده باشید.",
    blocks: [
      { type: "heading", text: "موجودی بانک برابر با سود نیست" },
      {
        type: "paragraph",
        text: "موجودی حساب بانکی فقط نشان می‌دهد امروز چقدر پول نقد دارید. اینکه شرکت شما سودده است یا ضررده، رشد می‌کند یا به سمت منفی می‌رود، از دو گزارش حسابداری مشخص می‌شود:",
      },
      {
        type: "list",
        items: [
          "resultatrapport (صورت سود و زیان): همه درآمدها و هزینه‌های یک دوره و نتیجه آن، یعنی سود یا زیان.",
          "balansrapport (ترازنامه): دارایی‌ها، بدهی‌ها و سرمایه شرکت در یک تاریخ مشخص؛ از جمله طلب از مشتریان و بدهی به Skatteverket.",
        ],
      },
      { type: "heading", text: "مثال اول: پول در حساب هست، اما مال شما نیست" },
      {
        type: "paragraph",
        text: "ممکن است ۲۰۰ هزار کرون در حساب بانکی داشته باشید، اما چند روز بعد بخشی از آن را بابت arbetsgivaravgift، مالیات حقوق کارمندان و moms به Skatteverket بپردازید. این پول در حساب شماست، اما در حسابداری به عنوان بدهی ثبت شده است.",
      },
      { type: "heading", text: "مثال دوم: حساب خالی، اما شرکت سودده" },
      {
        type: "paragraph",
        text: "ممکن است حسابتان خالی باشد، ولی چهار فاکتور برای مشتریان فرستاده باشید که هنوز پرداخت نشده‌اند. با روش فاکتور (faktureringsmetoden) این فاکتورها از همان لحظه صدور جزو درآمد شما حساب می‌شوند، حتی اگر پولی به حساب نیامده باشد. شرکت‌های کوچکی که از روش نقدی (kontantmetoden) استفاده می‌کنند، درآمد را در طول سال هنگام دریافت پول ثبت می‌کنند، اما در پایان سال مالی فاکتورهای پرداخت‌نشده هم وارد حسابداری می‌شوند.",
      },
      { type: "heading", text: "نتیجه: سود بدون پول در حساب" },
      {
        type: "paragraph",
        text: "به همین دلیل ممکن است حسابدار بگوید امسال ۵۰۰ هزار کرون سود (vinst) داشته‌اید، در حالی که حساب بانکی‌تان نزدیک صفر است. این اشتباه نیست؛ مالیات بر اساس سود محاسبه می‌شود، نه بر اساس موجودی بانک. پس برای پرداخت مالیات آینده از قبل برنامه‌ریزی کنید.",
      },
    ],
    checklist: [],
    faq: [],
    cta: "با ما تماس بگیرید تا resultatrapport و balansrapport شرکت شما را با هم مرور کنیم.",
  },

  {
    slug: "maliat-alalhesab-preliminarskatt",
    endastSprak: "fa",
    klipp: "preliminarskatt",
    tag: "مالیات",
    date: "نوامبر ۲۰۲۶",
    published: "2026-11-02",
    readingMinutes: 4,
    title: "مالیات علی‌الحساب (Preliminärskatt) چیست و چطور محاسبه می‌شود",
    titleLead: "مالیات علی‌الحساب (Preliminärskatt)",
    titleAccent: "چیست و چطور محاسبه می‌شود",
    excerpt:
      "Skatteverket مالیات سال بعد شرکت شما را تخمین می‌زند و ماهانه می‌گیرد. ببینید چطور کار می‌کند و چطور می‌توانید آن را تغییر دهید.",
    intro:
      "مالیات علی‌الحساب یا Preliminärskatt مالیاتی است که شرکت شما پیشاپیش و به صورت ماهانه می‌پردازد. بسیاری از صاحبان شرکت نمی‌دانند این مبلغ چطور تعیین می‌شود و اینکه می‌توانند آن را تغییر دهند.",
    image: "/assets/blogg/maliat-alalhesab-preliminarskatt.webp",
    imageAlt: "مالیات علی‌الحساب شرکت در سوئد",
    metaTitle: "مالیات علی‌الحساب (Preliminärskatt) چیست | Nordic Phoenix",
    metaDescription:
      "Skatteverket مالیات سال بعد شرکت شما را تخمین می‌زند و ماهانه می‌گیرد. ببینید چطور کار می‌کند و چطور می‌توانید آن را تغییر دهید.",
    blocks: [
      { type: "heading", text: "مالیات علی‌الحساب چیست؟" },
      {
        type: "paragraph",
        text: "شرکت‌هایی که F-skatt دارند، چه enskild firma و چه aktiebolag، مالیات سال جاری را از قبل و ماه به ماه به skattekonto پرداخت می‌کنند. این پیش‌پرداخت debiterad preliminärskatt نام دارد.",
      },
      { type: "heading", text: "مبلغ چطور تعیین می‌شود؟" },
      {
        type: "paragraph",
        text: "Skatteverket معمولاً بر اساس آخرین مالیات نهایی شرکت شما، یا بر اساس پیش‌بینی‌ای که خودتان ارسال کرده‌اید، مالیات سال بعد را تخمین می‌زند و آن را به پرداخت‌های ماهانه تقسیم می‌کند.",
      },
      { type: "heading", text: "اگر مالیات نهایی فرق کند" },
      {
        type: "paragraph",
        text: "در پایان سال مالی، مالیات واقعی بر اساس سود واقعی محاسبه می‌شود و با پیش‌پرداخت‌ها مقایسه می‌شود:",
      },
      {
        type: "list",
        items: [
          "اگر کم پرداخت کرده باشید: مثلاً در طول سال ۱۲ هزار کرون پیش‌پرداخت کرده‌اید ولی مالیات نهایی ۱۰۰ هزار کرون شده است؛ در این صورت ۸۸ هزار کرون باقی‌مانده را باید بپردازید.",
          "اگر زیاد پرداخت کرده باشید: مثلاً ۱۲ هزار کرون پرداخت کرده‌اید ولی مالیات نهایی فقط ۳ هزار کرون است؛ مبلغ اضافه به skattekonto شما برمی‌گردد.",
        ],
      },
      {
        type: "paragraph",
        text: "اگر مبلغ باقی‌مانده زیاد باشد، Skatteverket روی آن بهره (kostnadsränta) هم می‌گیرد. به همین دلیل بهتر است پیش‌پرداخت تا حد ممکن به مالیات واقعی نزدیک باشد.",
      },
      { type: "heading", text: "می‌توانید مبلغ ماهانه را تغییر دهید" },
      {
        type: "paragraph",
        text: "اگر امسال سود شرکت شما کمتر یا بیشتر از پیش‌بینی است، لازم نیست منتظر پایان سال بمانید. با ارسال یک اظهارنامه پیش‌بینی جدید (preliminär inkomstdeklaration) از طریق سرویس اینترنتی Skatteverket، مبلغ ماهانه کمتر یا بیشتر می‌شود.",
      },
      {
        type: "list",
        items: [
          "می‌توانید در طول سال چند بار این کار را انجام دهید.",
          "اگر اختلاف بین پیش‌پرداخت و مالیات واقعی زیاد باشد، ارسال اظهارنامه جدید الزامی است.",
          "حسابدار شما می‌تواند به نمایندگی از شما (ombud) این کار را انجام دهد؛ خودتان هم می‌توانید.",
        ],
      },
    ],
    checklist: [],
    faq: [],
    cta: "می‌خواهید بدانید مالیات علی‌الحساب شما درست تنظیم شده است؟ با ما تماس بگیرید.",
    kallor: [
      {
        titel: "Skatteverket, Preliminärskatt för företag och föreningar",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/preliminarskattforforetagochforeningar.4.233f91f71260075abe8800010616.html",
      },
    ],
  },

  {
    slug: "bardasht-pool-az-aktiebolag",
    endastSprak: "fa",
    klipp: "ta-ut-pengar-ur-ab",
    tag: "aktiebolag",
    date: "اکتبر ۲۰۲۶",
    published: "2026-10-27",
    readingMinutes: 4,
    title: "برداشت پول از aktiebolag: سه راه قانونی",
    titleLead: "برداشت پول از aktiebolag:",
    titleAccent: "سه راه قانونی",
    excerpt:
      "شرکت شماست، اما پولش نه. ببینید با سه راه قانونی چطور از aktiebolag پول برداشت کنید و فرق آن با enskild firma چیست.",
    intro:
      "«شرکت خودمه، دلم می‌خواد ازش پول بردارم!» این سؤال را مرتب از صاحبان aktiebolag می‌شنویم: چطور می‌توانم درآمد شرکتم را برداشت کنم و از آن استفاده کنم؟ پاسخ کوتاه این است که فقط سه راه قانونی وجود دارد.",
    image: "/assets/blogg/bardasht-pool-az-aktiebolag.webp",
    imageAlt: "برداشت پول از شرکت سهامی در سوئد",
    metaTitle: "برداشت پول از aktiebolag: سه راه قانونی | Nordic Phoenix",
    metaDescription:
      "شرکت شماست، اما پولش نه. ببینید با سه راه قانونی چطور از aktiebolag پول برداشت کنید و فرق آن با enskild firma چیست.",
    blocks: [
      { type: "heading", text: "فرق enskild firma و aktiebolag" },
      {
        type: "paragraph",
        text: "در enskild firma، شرکت و صاحب آن از نظر قانونی یک شخص هستند. سود شرکت پس از پرداخت مالیات و هزینه‌های اجتماعی (egenavgifter) مال خود شماست و می‌توانید آزادانه از آن استفاده کنید، مثلاً برای خرید خانه.",
      },
      {
        type: "paragraph",
        text: "اما aktiebolag یک شخصیت حقوقی مستقل با organisationsnummer خودش است. پول شرکت مال شرکت است، نه مال صاحب سهام؛ حتی اگر شما تنها مالک آن باشید. برداشت پول بدون پشتوانه قانونی می‌تواند به عنوان وام ممنوع (förbjudet lån) یا درآمد مشمول مالیات در نظر گرفته شود و بعداً دردسر بزرگی برایتان درست کند.",
      },
      { type: "heading", text: "راه اول: حقوق (lön)" },
      {
        type: "paragraph",
        text: "شرکت به شما حقوق می‌دهد. شرکت روی حقوق ۳۱٫۴۲٪ arbetsgivaravgift می‌پردازد و از حقوق شما مالیات بر درآمد کسر می‌شود؛ این مالیات بسته به کمون محل سکونت معمولاً حدود ۳۰ درصد است و برای حقوق‌های بالاتر مالیات دولتی هم اضافه می‌شود. به همین دلیل بخش بزرگی از هزینه حقوق به Skatteverket می‌رسد. حقوق برای شرکت هزینه قابل کسر است.",
      },
      { type: "heading", text: "راه دوم: بازپرداخت وامی که به شرکت داده‌اید" },
      {
        type: "paragraph",
        text: "اگر هنگام شروع کار یا بعداً از پول شخصی‌تان به شرکت قرض داده‌اید، می‌توانید آن را به مرور پس بگیرید. مثال: اگر ۲۰۰ هزار کرون در شرکت گذاشته‌اید، می‌توانید این ماه ۲۰ هزار و ماه بعد ۳۰ هزار کرون برداشت کنید، تا زمانی که کل ۲۰۰ هزار کرون به شما برگردد. بازپرداخت اصل وام مشمول مالیات نیست، چون پول خودتان است؛ به شرط اینکه وام در حسابداری شرکت درست ثبت شده باشد.",
      },
      { type: "heading", text: "راه سوم: سود سهام (utdelning)" },
      {
        type: "paragraph",
        text: "اگر شرکت سود کرده باشد، می‌توانید بخشی از آن را به صورت utdelning برداشت کنید. شرایط مهم:",
      },
      {
        type: "list",
        items: [
          "utdelning فقط از سرمایه آزاد شرکت (fritt eget kapital) مجاز است. شرکتی که سود ندارد، نمی‌تواند سود سهام بپردازد.",
          "تصمیم به utdelning در مجمع سهامداران (bolagsstämma) گرفته می‌شود.",
          "شرکت باید پس از پرداخت همچنان توان مالی کافی داشته باشد.",
          "در شرکت‌های کوچک با چند مالک (fåmansföretag) مالیات utdelning قوانین خاصی دارد (قوانین ۳:۱۲) که بهتر است با حسابدار بررسی کنید.",
        ],
      },
      { type: "heading", text: "راه قانونی دیگری وجود ندارد" },
      {
        type: "paragraph",
        text: "غیر از این سه راه، برداشت پول از aktiebolag قانونی نیست. اینکه کدام راه یا کدام ترکیب برای شما بهتر است، به سود شرکت، درآمد شخصی و برنامه‌های آینده‌تان بستگی دارد.",
      },
    ],
    checklist: [],
    faq: [],
    cta: "ما کمکتان می‌کنیم بهترین ترکیب حقوق و utdelning را پیدا کنید و همه چیز قانونی ثبت شود.",
  },
];
