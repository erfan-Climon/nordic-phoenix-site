/**
 * Första meningen ur en text, med sitt eget skiljetecken kvar.
 *
 * Tar hela texten när den bara är en mening. Den tidigare varianten delade
 * på punkt och la till en ny, vilket gav två punkter i just det fallet.
 */
export function forstaMeningen(text: string): string {
  return text.split(/(?<=[.!?؟])\s+/)[0];
}
