"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { IsProjectPage, LabelFor, MORPH_COVER_SIZES, ShouldMorph, TransitionTarget, TrimPath } from "./Routes";

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const OUT = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const COVER_MS = 320;
const PANEL_GAP_MS = 40;
const TITLE_IN_MS = 260;
const TITLE_DELAY_MS = 60;
const SETTLE_MS = 40;
const UNCOVER_MS = 420;
const NAVIGATION_TIMEOUT_MS = 3000;
const MORPH_PRELOAD_MS = 900;
const UP: Keyframe[] = [{ transform: "translateY(100%)" }, { transform: "none" }];
const AWAY: Keyframe[] = [{ transform: "none" }, { transform: "translateY(-100%)" }];

type TPageTransitionProps = {
  Labels: Record<string, string>;
  Fallback: string;
};

const PRELOADED = new Map<string, Promise<unknown>>();

function Animate(Element: Element, Frames: Keyframe[], Options: KeyframeAnimationOptions): Promise<unknown> {
  return Element.animate(Frames, { fill: "both", easing: EASE, ...Options }).finished.catch(() => undefined);
}

function Wait(Ms: number): Promise<void> {
  return new Promise((Resolve) => window.setTimeout(Resolve, Ms));
}

function ReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Preload(Anchor: HTMLAnchorElement): Promise<unknown> {
  const Source = Anchor.querySelector<HTMLImageElement>("img[data-morph]");
  if (!Source) return Promise.resolve();
  const Key = Source.srcset || Source.src;
  const Known = PRELOADED.get(Key);
  if (Known) return Known;
  const Loader = new window.Image();
  Loader.sizes = MORPH_COVER_SIZES;
  Loader.srcset = Source.srcset;
  Loader.src = Source.src;
  const Ready = Loader.decode().catch(() => undefined);
  PRELOADED.set(Key, Ready);
  return Ready;
}

function Reveal(Delay: number): void {
  const Main = document.getElementById("main");
  if (!Main) return;
  const Limit = window.innerHeight;
  const Heading = Main.querySelector("h1");
  const Blocks = [
    ...(Heading ? [Heading] : []),
    ...(Heading?.parentElement ? Array.from(Heading.parentElement.children).filter((Item) => Item !== Heading) : []),
    ...Array.from(Main.children).filter((Item) => !Item.contains(Heading)),
  ].filter((Item) => Item.getBoundingClientRect().top < Limit);
  Blocks.slice(0, 8).forEach((Item, Index) =>
    Animate(
      Item,
      [
        { opacity: 0, transform: "translateY(24px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 520, delay: Delay + Index * 55, easing: OUT, fill: "backwards" },
    ),
  );
}

export function PageTransition({ Labels, Fallback }: TPageTransitionProps) {
  const Router = useRouter();
  const Pathname = usePathname();
  const OverlayRef = useRef<HTMLDivElement>(null);
  const LabelRef = useRef<HTMLSpanElement>(null);
  const BusyRef = useRef(false);
  const AbortRef = useRef(false);
  const ArrivalRef = useRef<{ Path: string; Resolve: () => void } | null>(null);
  const FirstRef = useRef(true);

  useEffect(() => {
    if (FirstRef.current) {
      FirstRef.current = false;
      return;
    }
    document.documentElement.dataset.navigated = "";
    if (ArrivalRef.current?.Path === TrimPath(Pathname)) {
      ArrivalRef.current.Resolve();
      ArrivalRef.current = null;
    }
  }, [Pathname]);

  useEffect(() => {
    const Overlay = OverlayRef.current;
    const Title = LabelRef.current;
    if (!Overlay || !Title) return;
    const [Back, Front] = Array.from(Overlay.children);

    const Run = async (Href: string, Path: string) => {
      BusyRef.current = true;
      AbortRef.current = false;
      Router.prefetch(Href);
      Title.textContent = LabelFor(Path, Labels, Fallback);
      Overlay.hidden = false;
      const Arrived = new Promise<void>((Resolve) => {
        ArrivalRef.current = { Path, Resolve };
      });
      try {
        Animate(Back, UP, { duration: COVER_MS });
        await Promise.all([
          Animate(Front, UP, { duration: COVER_MS, delay: PANEL_GAP_MS }),
          Animate(Title, [{ transform: "translateY(110%)" }, { transform: "none" }], {
            duration: TITLE_IN_MS,
            delay: TITLE_DELAY_MS,
            easing: OUT,
          }),
        ]);
        const HasHash = Href.includes("#");
        if (!AbortRef.current) {
          Router.push(Href, { scroll: HasHash });
          await Promise.race([Arrived, Wait(NAVIGATION_TIMEOUT_MS)]);
          if (!HasHash) window.scrollTo({ top: 0, behavior: "instant" });
        }
        await Wait(SETTLE_MS);
        Animate(Title, [{ transform: "none" }, { transform: "translateY(-110%)" }], { duration: 240, easing: "ease-in" });
        if (!AbortRef.current) Reveal(160);
        Animate(Front, AWAY, { duration: UNCOVER_MS });
        await Animate(Back, AWAY, { duration: UNCOVER_MS, delay: 60 });
      } catch {
        window.location.assign(Href);
      } finally {
        ArrivalRef.current = null;
        Overlay.hidden = true;
        [Back, Front, Title].forEach((Element) => Element.getAnimations().forEach((Item) => Item.cancel()));
        BusyRef.current = false;
      }
    };

    const Morph = async (Anchor: HTMLAnchorElement, Href: string) => {
      BusyRef.current = true;
      await Promise.race([Preload(Anchor), Wait(MORPH_PRELOAD_MS)]);
      BusyRef.current = false;
      Router.push(Href);
    };

    const OnClick = (Event: MouseEvent) => {
      if (Event.defaultPrevented || Event.button !== 0) return;
      if (Event.metaKey || Event.ctrlKey || Event.shiftKey || Event.altKey) return;
      const Anchor = (Event.target as Element | null)?.closest?.("a[href]");
      if (!(Anchor instanceof HTMLAnchorElement)) return;
      const Target = TransitionTarget(Anchor, window.location);
      if (!Target || ReducedMotion()) return;
      Event.preventDefault();
      if (BusyRef.current) return;
      const From = window.location.pathname;
      const HasMorphImage = Boolean(Anchor.querySelector("img[data-morph]"));
      if (ShouldMorph(From, Target.Path) && (HasMorphImage || IsProjectPage(From))) {
        void Morph(Anchor, Target.Href);
        return;
      }
      void Run(Target.Href, Target.Path);
    };

    const OnPointer = (Event: PointerEvent) => {
      const Anchor = (Event.target as Element | null)?.closest?.("a[href]");
      if (Anchor instanceof HTMLAnchorElement) void Preload(Anchor);
    };

    const OnHistory = () => {
      if (BusyRef.current) AbortRef.current = true;
    };

    window.addEventListener("click", OnClick, true);
    window.addEventListener("pointerover", OnPointer, { passive: true });
    window.addEventListener("pointerdown", OnPointer, { passive: true });
    window.addEventListener("popstate", OnHistory);
    return () => {
      window.removeEventListener("click", OnClick, true);
      window.removeEventListener("pointerover", OnPointer);
      window.removeEventListener("pointerdown", OnPointer);
      window.removeEventListener("popstate", OnHistory);
    };
  }, [Router, Labels, Fallback]);

  return (
    <div ref={OverlayRef} hidden aria-hidden="true" className="page-curtain">
      <div className="page-curtain-back" />
      <div className="page-curtain-front">
        <p className="page-curtain-title">
          <span ref={LabelRef} />
        </p>
      </div>
    </div>
  );
}
