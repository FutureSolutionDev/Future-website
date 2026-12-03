import { Cn } from "@/Lib/Cn";

type TDataTableProps = {
  Caption: string;
  Columns: string[];
  Rows: string[][];
  ClassName?: string;
};

const SHORT_CELL = 24;
const CELL = "px-4 text-start align-top sm:border-t sm:border-line sm:py-3.5";
const STACKED_LABEL =
  "max-sm:before:w-24 max-sm:before:shrink-0 max-sm:before:font-semibold max-sm:before:text-ink-soft max-sm:before:content-[attr(data-label)]";

function Fit(Text: string): string | false {
  return Text.length <= SHORT_CELL && "md:whitespace-nowrap";
}

export function DataTable({ Caption, Columns, Rows, ClassName }: TDataTableProps) {
  return (
    <div
      role="region"
      aria-label={Caption}
      tabIndex={0}
      className={Cn("overflow-x-auto rounded-lg border border-line bg-surface", ClassName)}
    >
      <table role="table" className="w-full border-collapse text-[15px] leading-relaxed max-sm:block sm:min-w-[520px]">
        <caption className="px-4 py-3.5 text-start text-sm font-semibold text-ink-soft max-sm:block">{Caption}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row">
            {Columns.map((Column, Index) => (
              <th key={Index} role="columnheader" scope="col" className={Cn(CELL, "bg-subtle font-semibold text-ink md:whitespace-nowrap")}>
                {Column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {Rows.map((Row, RowIndex) => (
            <tr key={RowIndex} role="row" className="max-sm:block max-sm:border-t max-sm:border-line max-sm:py-4">
              {Row.map((Cell, Index) =>
                Index === 0 ? (
                  <th key={Index} role="rowheader" scope="row" className={Cn(CELL, "font-semibold text-ink max-sm:block max-sm:pb-1.5 max-sm:text-base", Fit(Cell))}>
                    {Cell}
                  </th>
                ) : (
                  <td
                    key={Index}
                    role="cell"
                    data-label={Columns[Index]}
                    className={Cn(CELL, "text-ink-muted max-sm:flex max-sm:gap-3 max-sm:py-1.5", STACKED_LABEL, Fit(Cell))}
                  >
                    {Cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
