import { html, svg, type TemplateResult } from "lit";

/** A drawn shape instead of a card: a colour or gradient panel, an ellipse, a line, a star... */
export interface ShapeConfig {
  type: "rectangle" | "ellipse" | "line" | "triangle" | "polygon" | "star" | "path";
  /** Fill: a colour, or a gradient (overrides fill). */
  fill?: string;
  gradient?: GradientConfig;
  stroke?: string;
  stroke_width?: number;
  /** Corner radius for rectangles, in px. */
  radius?: number;
  /** Sides for polygons, points for stars. */
  sides?: number;
  /** Path: SVG path data, such as "M0 0 H60 V40 H100 V100 H0 Z". */
  d?: string;
  /** Path: the coordinates the path is drawn in, "minX minY width height" (default "0 0 100 100", % of the layer). */
  view_box?: string;
  /** Path: keep the drawing's proportions instead of stretching it to the layer. */
  keep_aspect?: boolean;
  /** Path: how overlapping parts fill ("evenodd" cuts holes). */
  fill_rule?: "nonzero" | "evenodd";
}

export interface GradientConfig {
  type?: "linear" | "radial" | "conic";
  angle?: number;
  /** Colours from start to end, evenly spaced unless stops are given. */
  colors: string[];
  /** Position of each colour along the gradient, 0 to 100. */
  stops?: number[];
}

export const SHAPES: Record<ShapeConfig["type"], string> = {
  rectangle: "Rectangle",
  ellipse: "Ellipse",
  line: "Line",
  triangle: "Triangle",
  polygon: "Polygon",
  star: "Star",
  path: "Path (SVG)",
};

/** An L shape, the starting drawing of a new path. */
export const DEFAULT_PATH = "M0 0 H100 V40 H40 V100 H0 Z";

/** A path's view box, checked: four numbers with a positive size, else 0 0 100 100. */
export function viewBoxOf(s: ShapeConfig): string {
  const n = String(s.view_box ?? "").trim().split(/[\s,]+/).map(Number);
  return n.length === 4 && n.every(Number.isFinite) && n[2] > 0 && n[3] > 0 ? n.join(" ") : "0 0 100 100";
}

/** Path data with anything that isn't path syntax taken out (it ends up in markup and data addresses). */
export function pathData(d: string | undefined): string {
  return String(d ?? "").replace(/[^MmLlHhVvCcSsQqTtAaZz0-9eE.,+\-\s]/g, "").trim();
}

/** A path as a stand-alone SVG, for masks. */
export function pathSvg(s: ShapeConfig, fill = "#000", w?: number, h?: number): string {
  const size = w && h ? ` width='${w}' height='${h}'` : "";
  return `<svg xmlns='http://www.w3.org/2000/svg'${size} viewBox='${viewBoxOf(s)}' preserveAspectRatio='${s.keep_aspect ? "xMidYMid meet" : "none"}'><path d='${pathData(s.d)}' fill='${fill}' fill-rule='${s.fill_rule === "evenodd" ? "evenodd" : "nonzero"}'/></svg>`;
}

/** A colour faded to an opacity (0 to 1). */
export function fade(c: string, opacity: number | undefined): string {
  if (opacity === undefined || opacity >= 1) return c;
  return `color-mix(in srgb, ${c} ${Math.round(Math.max(0, opacity) * 1000) / 10}%, transparent)`;
}

export function gradientCss(g: GradientConfig | undefined, opacity?: number): string | undefined {
  const cols = (g?.colors ?? []).filter(Boolean).map((c) => fade(c, opacity));
  if (!g || cols.length === 0) return undefined;
  if (cols.length === 1) return cols[0];
  const st = g.stops;
  const list = cols.map((c, i) => (st && typeof st[i] === "number" ? `${c} ${st[i]}%` : c)).join(", ");
  if (g.type === "radial") return `radial-gradient(circle, ${list})`;
  if (g.type === "conic") return `conic-gradient(from ${Number(g.angle ?? 0)}deg, ${list})`;
  return `linear-gradient(${Number(g.angle ?? 180)}deg, ${list})`;
}

/** Points of a regular polygon or star in a 0..100 box. */
export function shapePoints(s: ShapeConfig): string {
  if (s.type === "triangle") return "50,0 100,100 0,100";
  const n = Math.max(3, Math.min(24, Math.round(Number(s.sides ?? (s.type === "star" ? 5 : 6)))));
  const pts: string[] = [];
  const count = s.type === "star" ? n * 2 : n;
  for (let i = 0; i < count; i++) {
    const r = s.type === "star" && i % 2 ? 20 : 50;
    const a = (Math.PI * 2 * i) / count - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

let gid = 0;

/** Renders a shape filling its layer box. */
export function renderShape(s: ShapeConfig): TemplateResult {
  const fill = gradientCss(s.gradient) ?? s.fill ?? "#03a9f4";
  const sw = Math.max(0, Number(s.stroke_width ?? 0));
  const stroke = s.stroke ?? "transparent";
  if (s.type === "rectangle" || s.type === "ellipse") {
    const radius = s.type === "ellipse" ? "50%" : `${Number(s.radius ?? 0)}px`;
    return html`<div class="shape" style="background:${fill};border-radius:${radius};${sw ? `border:${sw}px solid ${stroke};` : ""}"></div>`;
  }
  if (s.type === "line") {
    return html`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1, sw || 2)}px;background:${s.gradient ? fill : s.stroke ?? s.fill ?? "#fff"};border-radius:${Math.max(1, sw || 2)}px"></div></div>`;
  }
  if (s.type === "path") {
    const par = s.keep_aspect ? "xMidYMid meet" : "none";
    if (s.gradient) {
      // A gradient fills the box and the path cuts it out.
      const m = `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(pathSvg(s))}") 0 0 / 100% 100% no-repeat`;
      return html`<div class="shape" style="background:${fill};-webkit-mask:${m};mask:${m}"></div>`;
    }
    return html`<svg class="shape" viewBox=${viewBoxOf(s)} preserveAspectRatio=${par} style="overflow:visible">
      ${svg`<path d=${pathData(s.d)} fill=${fill} fill-rule=${s.fill_rule === "evenodd" ? "evenodd" : "nonzero"} stroke=${stroke} stroke-width=${sw} vector-effect="non-scaling-stroke" stroke-linejoin="round"></path>`}
    </svg>`;
  }
  // Polygons are drawn in SVG; a gradient fill uses the layer's CSS background clipped to the shape.
  const pts = shapePoints(s);
  if (s.gradient) {
    const clip = pts.split(" ").map((p) => p.split(",").map((n) => `${n}%`).join(" ")).join(", ");
    return html`<div class="shape" style="background:${fill};clip-path:polygon(${clip})"></div>`;
  }
  const id = `lc-shape-${++gid}`;
  return html`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${id}>
    ${svg`<polygon points=${pts} fill=${fill} stroke=${stroke} stroke-width=${sw} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`;
}
