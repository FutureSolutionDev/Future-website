import Link from "next/link";

type TArticleCardProps = {
  Href: string;
  Category: string;
  Title: string;
  Excerpt: string;
  PublishedAt?: string;
  DateLabel?: string;
};

export function ArticleCard({ Href, Category, Title, Excerpt, PublishedAt, DateLabel }: TArticleCardProps) {
  return (
    <Link href={Href} className="group block h-full rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent">
      <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px]">
        <span className="font-semibold text-accent-ink">{Category}</span>
        {DateLabel && (
          <time dateTime={PublishedAt} className="text-ink-soft">
            {DateLabel}
          </time>
        )}
      </span>
      <h3 className="mt-2 text-lg font-bold group-hover:text-accent-ink">{Title}</h3>
      <p className="mt-2 line-clamp-2 text-[15px] text-ink-muted">{Excerpt}</p>
    </Link>
  );
}
