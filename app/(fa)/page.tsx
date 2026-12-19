import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { buildMetadata } from "@/lib/metadata";

/**
 * Startsidans egen persiska title och description.
 *
 * Fram till 2026-12-19 stod den gamla sajtens strängar kvar ordagrant, för
 * att rankingen inte skulle tappas vid lanseringen 2026-08-24. De var 88 och
 * 185 tecken och kapades i Googles träfflista. De nya är kortade på Erfans
 * begäran.
 *
 * Titeln nämner både Sverige och Stockholm. Sidan låg etta på
 * حسابدار ایرانی در سوئد och حسابدار فارسی زبان استکهلم den 2026-11-21, så
 * följ de fraserna i placeringskontrollen. Den tidigare titeln var:
 * حسابدار ایرانی در سوئد | حسابدار فارسی‌زبان در استکهلم | Nordic Phoenix Redovisningsbyrå
 */
export const metadata: Metadata = buildMetadata({
  locale: "fa",
  path: "/",
  title: "حسابدار ایرانی در سوئد و استکهلم | Nordic Phoenix",
  description:
    "حسابدار فارسی‌زبان در استکهلم برای bokföring، moms، lön، bokslut و deklaration. با Nordic Phoenix Redovisningsbyrå تماس بگیرید.",
});

export default function Page() {
  return <HomePage locale="fa" />;
}
