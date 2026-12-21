"use client";

import {
  type ComponentProps,
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
} from "react";
import { cn } from "@/lib/utils";

export interface DotPatternProps extends ComponentProps<"div"> {
  /**
   * The marks' color, any CSS color. A translucent one sits on any surface.
   *
   * @default "color-mix(in oklab, var(--muted-foreground) 50%, transparent)"
   */
  color?: string;
  /**
   * Which edges fade out to the surface: `radial` keeps the middle, the
   * others name the side that fades.
   *
   * @default "none"
   */
  fade?: "none" | "radial" | "top" | "bottom" | "left" | "right";
  /**
   * The space between two marks, in pixels.
   *
   * @default 22
   */
  gap?: number;
  /**
   * How many soft lights take turns under the marks, from 0 to 16; a little
   * over half of them show at a time. Each lights a few marks, fades, then
   * moves on.
   *
   * @default 6
   */
  glow?: number;
  /**
   * The color of the lit marks and of the light under the pointer, any CSS
   * color. A theme variable follows your theme.
   *
   * @default "var(--foreground)"
   */
  glowColor?: string;
  /**
   * Whether the marks near the pointer light up. Touch never lights them.
   *
   * @default true
   */
  interactive?: boolean;
  /**
   * How far the light under the pointer reaches, in pixels.
   *
   * @default 140
   */
  radius?: number;
  /**
   * Another layout of the lights, a whole number.
   *
   * @default 0
   */
  seed?: number;
  /**
   * What each mark is: a round dot, a square, or a small cross.
   *
   * @default "dot"
   */
  shape?: "dot" | "square" | "cross";
  /**
   * The size of one mark, in pixels: a dot's diameter, a square's side, a
   * cross's span.
   *
   * @default 2
   */
  size?: number;
  /**
   * How fast the lights come and go: 1 is normal, 0 holds them.
   *
   * @default 1
   */
  speed?: number;
  /**
   * When true, renders as a fixed full-viewport background layer and listens
   * to window pointer events so sticky elements remain unaffected.
   *
   * @default false
   */
  viewportBackground?: boolean;
}

const px = (value: number | undefined) =>
  value === undefined ? undefined : `${value}px`;

/** A number in [0, 1) for light `i`, spread evenly along `step`'s sequence. */
const spread = (i: number, step: number) =>
  ((0.5 + (i + 1) * step) % 1).toFixed(4);

/**
 * The lights: where each sits across the box (the R2 sequence, snapped to
 * a mark in CSS) and where it starts in the cycle. They start in turn, a
 * third of a cycle and one step apart, so the ones lit together are
 * neighbours in the sequence, which keeps them spread over the box.
 */
const lightsOf = (count: number, seed: number) => {
  const total = Math.max(0, Math.min(Math.round(count), 16));
  return Array.from({ length: total }).map((_, key) => ({
    key,
    style: {
      "--dot-pattern-phase": (
        (0.04 + (key * (total + 1)) / (3 * total)) %
        1
      ).toFixed(4),
      "--dot-pattern-u": spread(key + seed * 16, 0.754_877_666_2),
      "--dot-pattern-v": spread(key + seed * 16, 0.569_840_291),
    } as CSSProperties,
  }));
};

export const DotPattern = (props: DotPatternProps) => {
  const {
    color,
    fade = "none",
    gap,
    glow = 6,
    glowColor,
    interactive = true,
    radius,
    seed = 0,
    shape = "dot",
    size,
    speed,
    viewportBackground = false,
    onPointerLeave,
    onPointerMove,
    className,
    children,
    ...rest
  } = props;
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!viewportBackground || !interactive || typeof window === "undefined") {
      return;
    }

    const handleWindowMove = (event: globalThis.PointerEvent) => {
      const node = spot.current;
      if (!node || event.pointerType === "touch") {
        return;
      }
      node.style.setProperty("--dot-pattern-x", `${event.clientX}px`);
      node.style.setProperty("--dot-pattern-y", `${event.clientY}px`);
      node.dataset.pointer = node.dataset.pointer ? "move" : "enter";
    };

    const handleWindowLeave = () => {
      spot.current?.removeAttribute("data-pointer");
    };

    window.addEventListener("pointermove", handleWindowMove, { passive: true });
    document.addEventListener("mouseleave", handleWindowLeave);
    window.addEventListener("blur", handleWindowLeave);

    return () => {
      window.removeEventListener("pointermove", handleWindowMove);
      document.removeEventListener("mouseleave", handleWindowLeave);
      window.removeEventListener("blur", handleWindowLeave);
    };
  }, [viewportBackground, interactive]);

  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (viewportBackground) return;
    const node = spot.current;
    if (!node || event.pointerType === "touch") {
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    node.style.setProperty("--dot-pattern-x", `${event.clientX - box.left}px`);
    node.style.setProperty("--dot-pattern-y", `${event.clientY - box.top}px`);
    node.dataset.pointer = node.dataset.pointer ? "move" : "enter";
  };

  const pointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    if (viewportBackground) return;
    spot.current?.removeAttribute("data-pointer");
  };

  const layer = (
    <div
      aria-hidden="true"
      className={cn(
        "dot-pattern-layer pointer-events-none [content-visibility:auto]",
        viewportBackground
          ? "fixed inset-0 -z-10 overflow-hidden"
          : "absolute inset-0 -z-10"
      )}
      data-fade={fade}
      data-shape={shape}
      data-slot="dot-pattern-layer"
      style={
        {
          "--dot-pattern-color": color,
          "--dot-pattern-gap": px(gap),
          "--dot-pattern-glow": glowColor,
          "--dot-pattern-radius": px(radius),
          "--dot-pattern-size": px(size),
          "--dot-pattern-speed": speed,
        } as CSSProperties
      }
    >
      <div
        className="dot-pattern-dots absolute inset-0"
        data-slot="dot-pattern-dots"
      />
      <div
        className="dot-pattern-lit absolute inset-0"
        data-slot="dot-pattern-lit"
      >
        {lightsOf(glow, seed).map((light) => (
          <div
            className="dot-pattern-light animate-dot-pattern-light motion-reduce:[animation-play-state:paused]"
            data-slot="dot-pattern-light"
            key={light.key}
            style={light.style}
          />
        ))}
        {interactive ? (
          <div
            className="dot-pattern-glow"
            data-slot="dot-pattern-glow"
            ref={spot}
          />
        ) : null}
      </div>
    </div>
  );

  if (viewportBackground) {
    return layer;
  }

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      data-slot="dot-pattern"
      onPointerLeave={pointerLeave}
      onPointerMove={pointerMove}
      {...rest}
    >
      {layer}
      {children}
    </div>
  );
};
