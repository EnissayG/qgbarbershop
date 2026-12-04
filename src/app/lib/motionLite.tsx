import { createElement, type ComponentType } from "react";
import { motion as motionFull } from "motion/react";

/** Téléphone, tablette, ou préférence système : pas d'animation JS. */
export const MOTION_LITE_QUERY = "(max-width: 1023px), (prefers-reduced-motion: reduce)";

export function isMotionLite() {
  return typeof window !== "undefined" && window.matchMedia(MOTION_LITE_QUERY).matches;
}

const MOTION_PROPS = new Set([
  "initial",
  "animate",
  "exit",
  "transition",
  "variants",
  "viewport",
  "whileInView",
  "whileHover",
  "whileTap",
  "whileFocus",
  "whileDrag",
  "layout",
  "layoutId",
  "layoutDependency",
  "layoutScroll",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onViewportEnter",
  "onViewportLeave",
  "drag",
  "dragConstraints",
  "dragElastic",
  "dragMomentum",
  "dragPropagation",
  "custom",
  "transformTemplate",
]);

const cache = new Map<string, ComponentType<Record<string, unknown>>>();

function liteFactory(tag: string, Full: ComponentType<Record<string, unknown>>) {
  function LiteMotion(props: Record<string, unknown>) {
    if (isMotionLite()) {
      const domProps: Record<string, unknown> = {};
      for (const key of Object.keys(props)) {
        if (!MOTION_PROPS.has(key)) domProps[key] = props[key];
      }
      return createElement(tag, domProps);
    }
    return createElement(Full, props);
  }
  return LiteMotion;
}

/**
 * Même API que motion, mais sur mobile les props d'animation sont ignorées
 * et on rend une balise normale. Évite les sections bloquées à opacity: 0
 * et le jank de whileInView pendant le scroll.
 */
export const motion = new Proxy(motionFull, {
  get(target, prop, receiver) {
    if (typeof prop !== "string") return Reflect.get(target, prop, receiver);
    const cached = cache.get(prop);
    if (cached) return cached;
    const full = Reflect.get(target, prop, receiver);
    if (full == null) return full;
    const lite = liteFactory(prop, full as ComponentType<Record<string, unknown>>);
    cache.set(prop, lite);
    return lite;
  },
}) as typeof motionFull;
