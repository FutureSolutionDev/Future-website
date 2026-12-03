"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { IsProjectPage, LabelFor, ShouldMorph, TransitionTarget, TrimPath } from "./Routes";

const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const OUT = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const COVER_MS = 650;
const PANEL_GAP_MS = 90;
const HOLD_MS = 260;
const UNCOVER_MS = 720;
const NAVIGATION_TIMEOUT_MS = 3000;
const MORPH_PRELOAD_MS = 700;

type TPageTransitionProps = {
  Labels: Record<string, string>;
  Fallback: string;
};

function Animate(Element: Element, Frames: Keyframe[], Options: KeyframeAnimationOptions): Promise<unknown> {
  return Element.animate(Frames, { fill: "both", easing: EASE, ...Options }).finished.catch(() => undefined);
}

function Wait(Ms: number): Promise<void> {
  return new Promise((Resolve) => window.setTimeout(Resolve, Ms));
}

const PRELOADED = new Map<string, Promise<unknown>>();

function Preload(Anchor: HTMLAnchorElement): Promise<unknown> {
  const Source = Anchor.querySelector<HTMLImageElement>("img[data-morph]")?.src;
  if (!Source) return Promise.resolve();
  const Known = PRELOADED.get(Source);
  if (Known) return Known;
  const Loader = new window.Image();
  Loader.src = Source;
  const Ready = Loader.decode().catch(() => undefined);
  PRELOADED.set(Source, Ready);
  return Ready;
}

function Reveal(Delay: number, Soft = false): void {
  const Main = document.getElementById("main");
  if (!Main) return;
  const Limit = window.innerHeight;
  const Visible = (Element: Element) => Element.getBoundingClientRect().top < Limit;
  const Heading = Main.querySelector("h1");
  if (Soft) {
    Array.from(Main.children)
      .filter((Item) => Visible(Item) && !Item.contains(Heading) && !Item.querySelector("[data-morph]"))
      .slice(0, 6)
      .forEach((Item, Index) =>
        Animate(
          Item,
          [
            { opacity: 0, transform: "translateY(18px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 500, delay: Delay + Index * 60, easing: OUT, fill: "backwards" },
        ),
      );
    return;
  }
  if (Heading && Visible(Heading)) {
    Animate(
      Heading,
      [
        { clipPath: "inset(0 0 100% 0)", transform: "translateY(0.6em)" },
        { clipPath: "inset(0 0 -0.2em 0)", transform: "none" },
      ],
      { duration: 700, delay: Delay, easing: OUT, fill: "backwards" },
    );
  }
  const Blocks = [
    ...(Heading?.parentElement ? Array.from(Heading.parentElement.children).filter((Item) => Item !== Heading) : []),
    ...Array.from(Main.children).slice(1),
  ].filter((Item) => Visible(Item) && !Item.querySelector("[data-morph]"));
  Blocks.slice(0, 8).forEach((Item, Index) =>
    Animate(
      Item,
      [
        { opacity: 0, transform: "translateY(28px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 650, delay: Delay + 180 + Index * 70, easing: OUT, fill: "backwards" },
    ),
  );
}

export function PageTransition({ Labels, Fallback }: TPageTransitionProps) {
  const Router = useRouter();
  const Pathname = usePathname();
  const OverlayRef = useRef<HTMLDivElement>(null);
  const LabelRef = useRef<HTMLSpanElement>(null);
  const BusyRef = useRef(false);
  const ArrivalRef = useRef<{ Path: string; Resolve: () => void } | null>(null);
  const AbortRef = useRef(false);
  const FirstRef = useRef(true);
  const CurtainRef = useRef(false);

  useEffect(() => {
    if (FirstRef.current) {
      FirstRef.current = false;
      return;
    }
    if (ArrivalRef.current?.Path === TrimPath(Pathname)) {
      ArrivalRef.current.Resolve();
      ArrivalRef.current = null;
      return;
    }
    if (!CurtainRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) Reveal(150, true);
  }, [Pathname]);

  useEffect(() => {
    const Overlay = OverlayRef.current;
    const Title = LabelRef.current;
    if (!Overlay || !Title) return;
    const [Back, Front] = Array.from(Overlay.children);

    const Run = async (Href: string, Path: string) => {
      BusyRef.current = true;
      CurtainRef.current = true;
      Title.textContent = LabelFor(Path, Labels, Fallback);
      Overlay.hidden = false;
      AbortRef.current = false;
      const Arrived = new Promise<void>((Resolve) => {
        ArrivalRef.current = { Path, Resolve };
      });
      try {
        Animate(Back, [{ transform: "translateY(100%)" }, { transform: "none" }], { duration: COVER_MS });
        await Animate(Front, [{ transform: "translateY(100%)" }, { transform: "none" }], {
          duration: COVER_MS,
          delay: PANEL_GAP_MS,
        });
        Animate(Title, [{ transform: "translateY(110%)" }, { transform: "none" }], { duration: 550, easing: OUT });
        const HasHash = Href.includes("#");
        if (!AbortRef.current) {
          Router.push(Href, { scroll: HasHash });
          await Promise.race([Arrived, Wait(NAVIGATION_TIMEOUT_MS)]);
          if (!HasHash) window.scrollTo({ top: 0, behavior: "instant" });
        }
        ArrivalRef.current = null;
        await Wait(HOLD_MS);
        Animate(Title, [{ transform: "none" }, { transform: "translateY(-110%)" }], { duration: 420, easing: "ease-in" });
        if (!AbortRef.current) Reveal(380);
        Animate(Front, [{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: UNCOVER_MS, delay: 120 });
        await Animate(Back, [{ transform: "none" }, { transform: "translateY(-100%)" }], {
          duration: UNCOVER_MS,
          delay: 230,
        });
      } catch {
        window.location.assign(Href);
      } finally {
        ArrivalRef.current = null;
        Overlay.hidden = true;
        [Back, Front, Title].forEach((Element) => Element.getAnimations().forEach((Item) => Item.cancel()));
        BusyRef.current = false;
        CurtainRef.current = false;
      }
    };

    const OnClick = (Event: MouseEvent) => {
      if (Event.defaultPrevented || Event.button !== 0) return;
      if (Event.metaKey || Event.ctrlKey || Event.shiftKey || Event.altKey) return;
      const Anchor = (Event.target as Element | null)?.closest?.("a[href]");
      if (!(Anchor instanceof HTMLAnchorElement)) return;
      const Target = TransitionTarget(Anchor, window.location);
      if (!Target) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Event.preventDefault();
      if (BusyRef.current) return;
      const From = window.location.pathname;
      const HasMorphImage = Boolean(Anchor.querySelector("img[data-morph]"));
      if (ShouldMorph(From, Target.Path) && (HasMorphImage || IsProjectPage(From))) {
        BusyRef.current = true;
        void Promise.race([Preload(Anchor), Wait(MORPH_PRELOAD_MS)]).then(() => {
          Router.push(Target.Href);
          BusyRef.current = false;
        });
        return;
      }
      void Run(Target.Href, Target.Path);
    };

    const OnHover = (Event: PointerEvent) => {
      const Anchor = (Event.target as Element | null)?.closest?.("a[href]");
      if (Anchor instanceof HTMLAnchorElement) void Preload(Anchor);
    };

    const OnHistory = () => {
      if (BusyRef.current) AbortRef.current = true;
    };

    window.addEventListener("click", OnClick, true);
    window.addEventListener("pointerover", OnHover, { passive: true });
    window.addEventListener("popstate", OnHistory);
    return () => {
      window.removeEventListener("click", OnClick, true);
      window.removeEventListener("pointerover", OnHover);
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
