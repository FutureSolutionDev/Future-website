import type { TBilingual } from "@/Lib/Seo";

export const PRICES_UPDATED = "2026";

export const PRICE_NOTE: TBilingual = {
  en: `Prices last updated: ${PRICES_UPDATED}. They are guide prices and change with the economy.`,
  ar: `آخر تحديث للأسعار: ${PRICES_UPDATED}. الأسعار استرشادية وتتأثر بتغيرات الاقتصاد.`,
};

export function WithPriceNote(Text: TBilingual): TBilingual {
  return { en: `${Text.en} ${PRICE_NOTE.en}`, ar: `${Text.ar} ${PRICE_NOTE.ar}` };
}
