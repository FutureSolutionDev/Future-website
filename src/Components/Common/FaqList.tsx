type TFaqListProps = { Items: { Question: string; Answer: string }[] };

export function FaqList({ Items }: TFaqListProps) {
  return (
    <div className="mt-8 grid gap-3">
      {Items.map((Faq, Index) => (
        <details key={Faq.Question} open={Index === 0} className="group rounded-lg border border-line bg-surface p-5 open:shadow-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {Faq.Question}
            <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-accent transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-ink-muted">{Faq.Answer}</p>
        </details>
      ))}
    </div>
  );
}
