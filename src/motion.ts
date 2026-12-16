import type { Hass, LayerConfig } from "./types";
import { activeState } from "./edithelp";

export interface Frame {
  at: number;
  x?: number;
  y?: number;
  rotation?: number;
  scale?: number;
  opacity?: number;
  blur?: number;
  color?: string;
}
export interface Timeline {
  frames: Frame[];
  duration?: number;
  delay?: number;
  easing?: "linear" | "ease" | "ease-in" | "ease-out" | "ease-in-out";
  trigger?: "load" | "tap" | "entity" | "scene";
  entity?: string;
  loop?: boolean;
}
export type VisualState = "hover" | "pressed" | "active" | "unavailable" | "disabled" | "loading";
export type Responses = Partial<Record<VisualState, { opacity?: number; scale?: number; color?: string }>>;

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
export function keyframes(t: Timeline): Keyframe[] {
  return [...t.frames].sort((a,b) => a.at - b.at).map(f => {
    const k: Keyframe = { offset: clamp(f.at,0,100) / 100 };
    if (f.x !== undefined || f.y !== undefined || f.rotation !== undefined || f.scale !== undefined) {
      k.transform = `translate(${f.x ?? 0}px,${f.y ?? 0}px) rotate(${f.rotation ?? 0}deg) scale(${f.scale ?? 1})`;
    }
    if (f.opacity !== undefined) k.opacity = clamp(f.opacity,0,1);
    if (f.blur !== undefined) k.filter = `blur(${Math.max(0,f.blur)}px)`;
    if (f.color) k.backgroundColor = f.color;
    return k;
  });
}

export function animateTimeline(el: HTMLElement, t: Timeline, preview = false): Animation | undefined {
  if (!Array.isArray(t.frames) || t.frames.length < 2 || !el.animate) return;
  const frames = keyframes(t);
  // Keep the layer's own rotation and effects while animating a relative transform.
  const base = el.style.transform;
  const filter = el.style.filter;
  for (const frame of frames) {
    if (base && base !== "none" && frame.transform) frame.transform = base + " " + frame.transform;
    if (filter && filter !== "none" && frame.filter) frame.filter = filter + " " + frame.filter;
  }
  return el.animate(frames, {
    duration: Math.max(1, t.duration ?? 800), delay: preview ? 0 : Math.max(0,t.delay ?? 0),
    easing: t.easing ?? "ease-in-out", iterations: t.loop && !preview ? Infinity : 1,
    fill: preview ? "both" : "backwards",
  });
}

export function motionEntity(l: LayerConfig): string {
  return String(l.timeline?.entity || l.entity || l.control?.entity || l.card?.entity || "");
}

export function visualState(id: string, state?: string): VisualState | undefined {
  if (!id) return;
  if (!state || state === "unknown" || state === "loading" || state === "buffering") return "loading";
  if (state === "disabled" || state === "unavailable") return state;
  if (state === activeState(id)) return "active";
}

/** Own only our animations. Child cards and Magic Move have their own lifetimes. */
export class MotionPlayer {
  private tracks = new Map<HTMLElement, { animation?: Animation; scene?: string; state?: string; abort: AbortController }>();
  private suspended = false;

  pause(flag: boolean): void {
    this.suspended = flag;
    for (const {animation} of this.tracks.values()) {
      if (flag && animation?.playState === "running") animation.pause();
      else if (!flag && animation?.playState === "paused") animation.play();
    }
  }

  clear(): void {
    for (const [el,track] of this.tracks) {
      for (const name of ["hover","pressed","state"]) for (const key of ["scale","opacity","color"]) {
        el.removeAttribute("data-lc-" + name + "-" + key);
        el.style.removeProperty("--lc-" + name + "-" + key);
      }
      track.animation?.cancel();
      track.abort.abort();
    }
    this.tracks.clear();
  }

  sync(root: DocumentFragment | HTMLElement, layers: LayerConfig[], hass: Hass | undefined, scene?: string): void {
    for (const [el,track] of this.tracks) if (!root.contains(el)) {
      track.animation?.cancel();
      track.abort.abort();
      this.tracks.delete(el);
    }
    root.querySelectorAll<HTMLElement>(".layer[data-layer]").forEach(el => {
      const layer = layers[Number(el.dataset.layer)];
      if (!layer?.timeline && !layer?.interactions) return;
      const id = motionEntity(layer);
      const state = hass?.states[id]?.state;
      const t = layer.timeline;
      const prev = this.tracks.get(el);
      const track = prev ?? { abort:new AbortController(), state, scene, animation:undefined };
      const play = () => {
        if (!t || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        track.animation?.cancel();
        track.animation = animateTimeline(el,t);
        if (this.suspended) track.animation?.pause();
      };
      if (!prev) {
        this.tracks.set(el,track);
        if (t?.trigger === "tap") el.addEventListener("click", play, { capture:true, signal:track.abort.signal });
        if (t && (!t.trigger || t.trigger === "load")) play();
      } else if ((t?.trigger === "entity" && state !== prev.state) || (t?.trigger === "scene" && scene !== prev.scene)) play();
      track.state = state;
      track.scene = scene;
      const active = visualState(id,state);
      for (const name of ["hover","pressed","state"] as const) {
        const response = layer.interactions?.[name === "state" ? active ?? "active" : name];
        const enabled = !!response && (name !== "state" || !!active);

        for (const key of ["opacity","scale","color"] as const) {
          const v = enabled ? response?.[key] : undefined;
          el.toggleAttribute("data-lc-" + name + "-" + key, v !== undefined);
          const property = "--lc-" + name + "-" + key;
          if (v === undefined) el.style.removeProperty(property);
          else el.style.setProperty(property,String(v));
        }
      }
    });
  }
}
