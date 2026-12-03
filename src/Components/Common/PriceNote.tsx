import { PRICE_NOTE } from "@/Data/Pricing";
import { Cn } from "@/Lib/Cn";
import type { Lang } from "@/Lib/Seo";

export function PriceNote({ Language, ClassName }: { Language: Lang; ClassName?: string }) {
  return <p className={Cn("border-s-2 border-line-strong ps-4 text-sm text-ink-soft", ClassName)}>{PRICE_NOTE[Language]}</p>;
}
