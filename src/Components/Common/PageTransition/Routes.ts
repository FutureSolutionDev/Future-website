const LANG_PREFIX = /^\/(en|ar)(?=\/|$)/;
const PROJECT_PAGE = /^\/(en|ar)\/portfolio\/[^/]+$/;
const PORTFOLIO_OR_HOME = /^\/(en|ar)(\/portfolio)?$/;
const FILE_PATH = /\.[a-z0-9]+$/i;

export const MORPH_COVER_SIZES = "(min-width: 1280px) 1200px, 100vw";

export type TTransitionTarget = { Href: string; Path: string };

export function TrimPath(Path: string): string {
  return Path.length > 1 ? Path.replace(/\/+$/, "") : Path;
}

export function TransitionTarget(
  Anchor: HTMLAnchorElement,
  Current: { origin: string; pathname: string },
): TTransitionTarget | null {
  const Target = Anchor.getAttribute("target");
  if ((Target && Target !== "_self") || Anchor.hasAttribute("download")) return null;
  if (Anchor.dataset.transition === "none") return null;
  const Url = new URL(Anchor.href, Current.origin);
  if (Url.origin !== Current.origin) return null;
  const Path = TrimPath(Url.pathname);
  const From = TrimPath(Current.pathname);
  if (Path === From || FILE_PATH.test(Path)) return null;
  const ToLang = Path.match(LANG_PREFIX)?.[1];
  const FromLang = From.match(LANG_PREFIX)?.[1];
  if (!ToLang || ToLang !== FromLang) return null;
  return { Href: `${Url.pathname}${Url.search}${Url.hash}`, Path };
}

export function IsProjectPage(Path: string): boolean {
  return PROJECT_PAGE.test(TrimPath(Path));
}

export function ShouldMorph(From: string, To: string): boolean {
  const Source = TrimPath(From);
  const Destination = TrimPath(To);
  return PROJECT_PAGE.test(Destination) || (PROJECT_PAGE.test(Source) && PORTFOLIO_OR_HOME.test(Destination));
}

export function LabelFor(Path: string, Labels: Record<string, string>, Fallback: string): string {
  let Rest = TrimPath(Path).replace(LANG_PREFIX, "");
  while (true) {
    const Label = Labels[Rest];
    if (Label) return Label;
    if (!Rest) return Fallback;
    Rest = Rest.slice(0, Rest.lastIndexOf("/"));
  }
}
