import { Cn } from "@/Lib/Cn";
import type { Lang, TBilingual } from "@/Lib/Seo";

type TUpcomingListProps = {
  Items: TBilingual[];
  Language: Lang;
  SoonLabel: string;
  ClassName?: string;
};

export function UpcomingList({ Items, Language, SoonLabel, ClassName }: TUpcomingListProps) {
  return (
    <ul className={Cn("flex flex-wrap gap-3", ClassName)}>
      {Items.map((Item) => (
        <li key={Item.en} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-2 ps-4 pe-2 text-sm font-semibold">
          {Item[Language]}
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs text-accent-ink">{SoonLabel}</span>
        </li>
      ))}
    </ul>
  );
}
