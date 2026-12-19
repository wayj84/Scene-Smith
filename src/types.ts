/** Minimal slice of Home Assistant's `hass` object that the card uses. */
export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  user?: { id: string; is_admin?: boolean };
  [key: string]: unknown;
}

/** A Home Assistant visibility condition, plus `not` and `attribute` extensions. */
export interface Condition {
  condition?: "state" | "numeric_state" | "screen" | "user" | "time" | "location" | "and" | "or" | "not" | "device" | "sun" | "zone" | "template";
  entity?: string;
  entity_id?: string;
  attribute?: string;
  state?: string | number | (string | number)[];
  state_not?: string | number | (string | number)[];
  above?: number | string;
  below?: number | string;
  media_query?: string;
  users?: string[];
  after?: string;
  before?: string;
  weekdays?: string[];
  locations?: string[];
  away?: boolean;
  conditions?: Condition[];
  /** Device conditions (Home Assistant's "Device" choice): the device, its entity's registry id and what to check. */
  device_id?: string;
  domain?: string;
  type?: string;
  [extra: string]: unknown;
}

import type { Effect } from "./effects";
import type { Binding } from "./bind";
import type { GradientConfig, ShapeConfig } from "./shape";

export type Length = number | string;

export interface ShadowConfig {
  x?: Length;
  y?: Length;
  blur?: Length;
  color?: string;
}

/** Settings that can be overridden by conditional rules. */
export interface LayerSettings {
  /** Font for everything in the layer, the cards inside included (Google Fonts load by name). */
  font?: string;
  /** Text size inside the layer's card, 1 = as the card draws it. */
  font_scale?: number;
  x?: Length | Binding;
  y?: Length | Binding;
  width?: Length | Binding;
  height?: Length | Binding;
  rotation?: number | Binding;
  opacity?: number | Binding;
  background?: string | Binding;
  /** A gradient behind the layer's card (used instead of background). */
  background_gradient?: GradientConfig;
  /** A picture behind the layer's card, from a URL such as /local/photo.jpg. */
  background_image?: BackgroundImage;
  /** A video behind the layer's card. */
  background_video?: VideoConfig;
  /** Fades only the background (colour, gradient or picture), not the card's content. 0 to 1. */
  background_opacity?: number;
  /** Picks light or dark text from what is behind the layer. "difference" inverts against it instead. */
  auto_color?: boolean | "difference";
  /** A soft shadow behind text and icons so they stay readable on busy backgrounds. */
  text_shadow?: boolean;
  /** Mirrors the layer left to right (flip_x) or top to bottom (flip_y). Works with rotation and slant. */
  flip_x?: boolean;
  flip_y?: boolean;
  /** Free Transform: slant in degrees. */
  skew_x?: number;
  skew_y?: number;
  /** Free Transform: corner offsets [tlx, tly, trx, try, brx, bry, blx, bly] in % of the layer's size (perspective). */
  warp?: number[];
  /** Hides the edges of the layer, in % of its size. The layer keeps its size and position. */
  crop?: { top?: number; right?: number; bottom?: number; left?: number };
  /**
   * What a finished crop leaves: the layer's box is the cropped part, and its content reaches this far past each
   * edge (hidden), in % of the box. Opening Crop again shows it all.
   */
  bleed?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Text and icon colour, passed to the card through Home Assistant's theme variables. */
  color?: string | Binding;
  /** Recolours every visible pixel of the layer, keeping its transparency. Older form of a colour overlay effect. */
  tint?: string | Binding;
  /** Ordered effects stack, applied top to bottom. */
  effects?: Effect[];
  shadow?: ShadowConfig | string;
  blur?: Length;
  backdrop_blur?: Length;
  /** How the layer mixes with the layers under it (CSS mix-blend-mode), e.g. multiply, screen, overlay. */
  blend_mode?: string;
  /** Rounds the layer's corners and clips its content; a bare number is px. */
  radius?: Length;
  /**
   * Smooth changes: milliseconds for position, size, rotation, opacity and colour changes to ease in, or
   * { duration, easing, delay }. Set inside a state (override) it is how the layer animates into that state.
   */
  transition?: number | TransitionConfig;
  /**
   * The anchor point rotation, scaling, slant and loop animations turn around: "center" (default), "top left",
   * "bottom", … or "x% y%" measured from the layer's top-left corner.
   */
  origin?: string;
  /** A looping animation, such as a spinning fan or a pulsing alert. Make it conditional with an override. */
  animation?: AnimationConfig;
  /** Fades or cuts out part of the layer. */
  mask?: MaskConfig;
  interactive?: boolean;
  /** What happens when the card inside is bigger than the layer: visible (spills out), scroll or clip. */
  overflow?: "visible" | "scroll" | "clip";
  hidden?: boolean;
  /** Pin to screen: on a scrolling page the layer stays where it is on screen while the rest scrolls. */
  pinned?: boolean;
  css?: string;
}

/** How a layer animates when its settings change (entering or leaving a state). */
export interface TransitionConfig {
  /** Milliseconds. */
  duration?: number;
  /** ease, linear, ease-in, ease-out, ease-in-out, spring, snappy, bounce or any CSS easing. */
  easing?: string;
  /** Milliseconds to wait before it starts. */
  delay?: number;
}

export interface AnimationConfig {
  type: "spin" | "spin_reverse" | "pulse" | "breathe" | "float" | "bounce" | "shake" | "blink" | "wobble" | "glow" | "ring" | "move" | "none";
  /** Seconds for one loop. */
  duration?: number;
  /** Sideways and up/down distance, in % of the layer's size (negative y is up). */
  x?: number;
  y?: number;
  /** Size at the peak (1 = unchanged, 1.1 = 10% bigger). */
  scale?: number;
  /** Tilt at the peak, in degrees. */
  angle?: number;
  /** Opacity at the faintest point (0 to 1). */
  fade?: number;
  /** Glow: brightness at the peak, halo size in px and halo colour. */
  brightness?: number;
  glow_size?: number;
  glow_color?: string;
  /** Seconds to wait before the first loop. */
  delay?: number;
  /** auto, linear, ease, ease-in, ease-out, ease-in-out, spring or steps. */
  easing?: string;
  direction?: "normal" | "reverse" | "alternate";
  /** Loops to play; empty or 0 means forever. */
  repeat?: number;
  /** Plays only while all of these pass (motion, doorbell, alarm…). */
  when?: Condition[];
}

export interface MaskConfig {
  /** linear: fade along a direction; radial: fade from the centre out; circle/ellipse: cut to that shape; image: use a picture's transparency. */
  type: "linear" | "radial" | "circle" | "ellipse" | "image";
  /** Direction for linear, in degrees (180 = fades towards the bottom). */
  angle?: number;
  /** Where the fade starts and ends, in % (default 50 and 100). */
  start?: number;
  end?: number;
  /** Swap the shown and hidden parts. */
  invert?: boolean;
  url?: string;
  /** Centre of the circle, ellipse, radial fade or picture, in % of the layer (default 50, 50). */
  x?: number;
  y?: number;
  /** Size in %: the ellipse or radial fade's width and height (of the layer's), the circle's diameter (of its shorter side) or the picture's size. Default 100. */
  width?: number;
  height?: number;
  /** Soft edge for a circle or ellipse, in px. */
  feather?: number;
  /** How much the hidden part hides, in % (default 100; lower lets it show through faintly). */
  density?: number;
  /** Picture mask: stretch (default), contain or cover. */
  fit?: "stretch" | "contain" | "cover";
}

/** Settings after bindings have been replaced by their current values. */
export type ResolvedSettings = Omit<LayerSettings, "x" | "y" | "width" | "height" | "rotation" | "opacity" | "background" | "color" | "tint"> & {
  tint?: string;
  x?: Length;
  y?: Length;
  width?: Length;
  height?: Length;
  rotation?: number;
  opacity?: number;
  background?: string;
  color?: string;
};

export interface BackgroundImage {
  url: string;
  /** cover fills and crops, contain fits inside, stretch distorts to fill, tile repeats. */
  fit?: "cover" | "contain" | "stretch" | "tile";
  /** CSS background-position, e.g. "center" or "top left". */
  position?: string;
  /** Loads the picture again every N minutes (for random or changing pictures), fading to the new one. */
  refresh?: number;
}

/** A Home Assistant action, as in tap_action. */
export interface ActionConfig {
  action: "none" | "toggle" | "more-info" | "navigate" | "url" | "perform-action" | "call-service" | "assist" | "layer-card";
  /** `layer-card` actions work inside the card, without Home Assistant: layers (by id or name) to show, hide or toggle. */
  show?: string | string[];
  hide?: string | string[];
  toggle?: string | string[];
  /** `layer-card`: scroll to this page of a scrolling design (1 is the top). */
  page?: number;
  /** `layer-card`: put the layers back as they were after this many seconds (a popup that closes itself). */
  reset_after?: number;
  entity?: string;
  navigation_path?: string;
  url_path?: string;
  perform_action?: string;
  data?: Record<string, unknown>;
  target?: Record<string, unknown>;
  confirmation?: unknown;
  [k: string]: unknown;
}

/** Native text, with live values: {{ sensor.x }}, {{ sensor.x.attribute }}, filters | round(1), | unit, | upper. */
export interface TextConfig {
  content: string;
  size?: number;
  weight?: number | string;
  font?: string;
  align?: "left" | "center" | "right" | "justify";
  /** With justify: how the last line of each paragraph sits ("justify" spreads it too). */
  align_last?: "left" | "center" | "right" | "justify";
  /** Paragraphs: indents and spacing in px, like Photoshop's Paragraph panel. */
  indent_left?: number;
  indent_right?: number;
  /** First line of each paragraph (negative hangs it out). */
  indent_first?: number;
  space_before?: number;
  space_after?: number;
  /** Breaks long words at line ends with a hyphen. */
  hyphenate?: boolean;
  /** Long text in columns. */
  columns?: number;
  column_gap?: number;
  /** A thin line between columns. */
  column_rule?: boolean;
  /** Text longer than its box scrolls: up and down, or sideways (one line, or columns side by side). */
  scroll?: "vertical" | "horizontal";
  /** Scrolls by itself, round and round like a ticker: seconds for one pass. */
  scroll_auto?: number;
  valign?: "top" | "middle" | "bottom";
  color?: string;
  line_height?: number;
  /** px between letters (kerning). */
  letter_spacing?: number;
  /** Capitals: UPPER, lower or Each Word. */
  transform?: "uppercase" | "lowercase" | "capitalize";
  /** px of space inside the box. */
  padding?: number;
  /** px of space at the left and right, and at the top and bottom (each over `padding`). */
  padding_x?: number;
  padding_y?: number;
  /**
   * fit: the text grows or shrinks (size, line spacing and letter spacing together) to fill its box.
   * shrink (older cards): the same, but never bigger than `size`.
   */
  fit?: "fit" | "shrink";
  /** With fit: lines may re-flow to fill the box (default). false keeps the lines as typed and only scales. */
  fit_wrap?: boolean;
  /** With fit: the smallest and largest font size it may use, px. */
  fit_min?: number;
  fit_max?: number;
}

export interface AdjustConfig {
  type: "hue" | "colorize" | "saturation" | "grayscale" | "invert" | "sepia" | "brightness" | "contrast";
  /** Degrees for hue, % for the rest. */
  amount?: number;
  /** Colour for colorize. */
  color?: string;
}

export interface ShareConfig {
  min_cell?: number;
  /** row: side by side, column: stacked, grid, turns: one at a time. */
  arrange?: "row" | "column" | "grid" | "turns";
  gap?: number;
  /** Seconds each member shows when taking turns. */
  interval?: number;
  align?: "stretch" | "start" | "center" | "end";
}

export interface LayoutDef {
  id: string;
  name?: string;
  /** CSS media query that picks this layout on the dashboard, e.g. (max-width: 600px). */
  media?: string;
  design?: LayerCardConfig["design"];
}

export type LayoutGeometry = Pick<LayerSettings, "x" | "y" | "width" | "height" | "rotation" | "hidden">;

/** A scene (Magic Move): a named arrangement of the layers, shown when its conditions pass or a tap picks it. */
export interface SceneDef {
  id: string;
  name?: string;
  /** Shows by itself while all of these pass (sun down, a media player playing…). Empty: only a tap picks it. */
  when?: Condition[];
}

/** What a scene can change on a layer; the layers glide between scenes. */
export type SceneSettings = Pick<LayerSettings, "x" | "y" | "width" | "height" | "rotation" | "opacity" | "hidden" | "background" | "color" | "radius" | "blur">;

/** A state (conditional override): while its conditions pass, its settings replace the layer's own. */
export interface Override {
  /** A name for the state, shown in the editor. */
  name?: string;
  conditions: Condition[];
  set: LayerSettings & StateContent;
}

/**
 * A state can also change a shape, text or picture layer's own settings: only the parts given change
 * (for example `shape: { fill: red }` keeps the shape's type and outline).
 */
export interface StateContent {
  shape?: Partial<ShapeConfig>;
  text?: Partial<TextConfig>;
  picture?: Partial<PictureConfig>;
}

export interface PictureConfig {
  url: string;
  /** contain (whole picture, default), cover (fill and crop) or stretch. */
  fit?: "contain" | "cover" | "stretch";
  position?: string;
  /** Fades the picture in with an entity: a light's brightness, or fully on when the entity is on. */
  fade_with?: string;
  /** Recolour: hue turn in degrees, saturation and lightness in % (-100 to 100). */
  hue?: number;
  saturation?: number;
  lightness?: number;
  /** Paints the picture in one colour, keeping its light and dark ("theme" = the dashboard's main colour). */
  tint?: string;
  /** How strongly the tint shows, 0 to 1 (default 1). */
  tint_amount?: number;
  /** Cuts off see-through edges every time the picture changes, then places it with fit and position. */
  trim?: boolean;
  /** Loads the picture again every N minutes (for a fixed address whose picture changes). */
  refresh?: number;
}

/** A video: file, link, Home Assistant media, YouTube, a camera, or a WebRTC / go2rtc page. */
export interface VideoConfig {
  source?: "url" | "youtube" | "camera" | "webrtc";
  /** File or page address; media-source:// for Home Assistant media; can hold {{ }} values. */
  url?: string;
  /** The camera, for source camera. */
  entity?: string;
  /** Loops (default) or plays once. */
  loop?: boolean;
  sound?: boolean;
  controls?: boolean;
  /** toggle: tapping plays or pauses. */
  tap?: "toggle" | "none";
  /** Plays only while all of these pass. */
  play_when?: Condition[];
  /** Seconds to start from and stop (or loop back) at. */
  start?: number;
  end?: number;
  speed?: number;
  fit?: "contain" | "cover" | "stretch";
  position?: string;
  poster?: string;
  /** WebRTC stream name: how the WebRTC Camera card connects (webrtc, mse, hls, mjpeg or a list). */
  mode?: string;
  /** Keep cameras and streams running while the layer is hidden or off screen (instant switching, more load). */
  keep_streaming?: boolean;
  /** Shows a still picture (a camera's snapshot, or the poster) until tapped; then the stream connects. */
  still_until_tap?: boolean;
  /** Green screen: makes one colour see-through. */
  chroma?: { color?: "green" | "blue" | "red" | "none"; strength?: number };
}

/** A control drawn by the card that changes an entity directly: a slider, a round knob or a toggle. */
export interface ControlConfig {
  type: "slider" | "knob" | "toggle" | "button" | "stepper" | "select" | "gauge";
  /** The look: each type has its own set (see CONTROL_STYLES). */
  style?: string;
  /** Button: its words, and an emoji or mdi: icon. */
  text?: string;
  icon?: string;
  /** Button: what a tap does instead of the default (toggle, run a scene or script, press a button). */
  action?: ActionConfig;
  /** Choice: only these options, in this order. */
  options?: string[];
  entity: string;
  /** What it changes; picked from the entity's kind when left out. */
  attribute?: string;
  min?: number;
  max?: number;
  step?: number;
  /** Slider direction. */
  vertical?: boolean;
  /** Colour of the filled part (and the toggle when on). */
  color?: string;
  /** Colour of the empty track. */
  track?: string;
  /** Colour of the handle. */
  thumb?: string;
  /** Thickness of the track, px. */
  thickness?: number;
  /** Knob: where the arc starts (degrees, 0 = up, clockwise) and how far it goes round. */
  start_angle?: number;
  sweep?: number;
  /** Shows the value in the middle (knob) or beside the handle (slider). */
  label?: boolean;
  /** Shows only the icon: no words or numbers (the icon takes the value's place). */
  icon_only?: boolean;
  /** Pictures for the control's parts, by part (see CONTROL_PARTS): a picture takes the place of that part's colour or drawing. */
  images?: Record<string, string>;
  /** Size of a handle picture, as a share of the control's height (sliders) or width (knobs), 0.05 to 1. */
  image_size?: number;
}

export interface LayerConfig extends LayerSettings {
  timeline?: import("./motion").Timeline;
  interactions?: import("./motion").Responses;
  constraints?: import("./responsive").Constraints;
  instance?: import("./components").Instance;
  links?: Partial<Record<import("./components").Field, string>>;
  name?: string;
  /** Clipping mask: show this layer only inside the shape, text or picture of the layer below it. */
  clip_to_below?: boolean;
  /** A video layer. */
  video?: VideoConfig;
  /** A native control layer. */
  control?: ControlConfig;
  /** The card shown in this layer. A layer has a card or a shape. */
  card?: Record<string, unknown> & { type: string };
  /** Analyze card: tweaks to parts inside the card (hide, colour, size, font, nudge). */
  analyze?: import("./analyze").AnalyzeConfig;
  /** A drawn shape instead of a card. */
  shape?: ShapeConfig;
  locked?: boolean;
  /** Camera cards show a still snapshot while editing; true keeps the live stream in the editor. */
  live_in_editor?: boolean;
  /** Id of a folder or shared space this layer sits in. */
  parent?: string;
  /** Id other layers use to sit inside this one (folders and shared spaces). */
  id?: string;
  /** A folder: holds other layers; its opacity, effects, blend and visibility apply to all of them. */
  folder?: { collapsed?: boolean };
  /** A shared space: its members share this box and hidden members give up their space. */
  share?: ShareConfig;
  /** An adjustment layer: changes the colours of everything under it. */
  adjust?: AdjustConfig;
  /** A text layer. */
  text?: TextConfig;
  /** A picture layer: any image, transparent PNGs, SVGs and GIFs included. */
  picture?: PictureConfig;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
  /** Entity the actions use when they don't name one. */
  entity?: string;
  /** Position and size per device layout, keyed by layout id. */
  layouts?: Record<string, LayoutGeometry>;
  /** Position, size, colour… per scene (Magic Move). */
  scenes?: Record<string, SceneSettings>;
  /**
   * Lock scale: the card is laid out at this base size (px) and zoomed to fill the layer, like a picture,
   * so resizing the layer makes the card's contents bigger or smaller instead of reflowing them.
   */
  lock_scale?: { width: number; height: number };
  /** Layers with the same group name are selected and moved together. */
  group?: string;
  visibility?: Condition[];
  overrides?: Override[];
}

export interface MapConfig {
  /** Zoom range in %, 100 = the card fits. */
  min_zoom?: number;
  max_zoom?: number;
  /** Where it starts: fit (the whole canvas) or the centre at 100%. */
  start?: "fit" | "center";
  double_tap?: "zoom" | "reset" | "none";
  /** Seconds before it springs back to the start; 0 or left out never. */
  spring_back?: number;
  minimap?: "none" | "bottom-right" | "bottom-left" | "top-right" | "top-left";
}

export interface LayerCardConfig {
  variables?: import("./components").Variables;
  /** Distinguishes otherwise identical cards for local draft recovery. */
  draft_id?: string;
  /** The global light: angle (0 = from the right, 90 = from above) and altitude, for effects that use it. */
  light?: { angle: number; altitude: number };
  type: string;
  /** Let layers show past the canvas edge on the dashboard (by default anything outside the frame is cut off). */
  show_outside?: boolean;
  aspect_ratio?: string | number;
  height?: Length;
  /**
   * Fixed design size. When set, the canvas is always laid out at width × height px and the whole
   * result is scaled as one piece, so layers keep their relationships on every screen.
   */
  design?: {
    preset?: string;
    orientation?: "portrait" | "landscape";
    width: number;
    height: number;
    /** Screens stacked downward (vertical scroll) or rows of screens (horizontal scroll with several rows). */
    pages?: number;
    /** Screens side by side, for horizontal scroll. */
    pages_across?: number;
  };
  /**
   * How the card moves on the dashboard: static (fits, no movement), vertical (pages scroll down),
   * horizontal (pages swipe sideways) or map (pinch, zoom and drag anywhere). Left out: vertical when
   * there is more than one page, otherwise static.
   */
  movement?: "static" | "vertical" | "horizontal" | "map";
  /** Wall tablets: pause animations, videos and blurs when nobody has touched the screen for a while or the battery is low. */
  low_power?: { idle?: number; battery?: number };
  /** Scrolling: settle on whole pages like phone home screens, and where the page dots go. */
  pages_snap?: boolean;
  page_dots?: "none" | "bottom" | "top" | "right";
  /** Map style. */
  map?: MapConfig;
  /** With a design size: "width" fills the card's width, "screen" also fits the screen height. */
  fit?: "width" | "screen";
  /** Background of the layer card itself: "default", "transparent" or any CSS colour. */
  background?: string;
  background_gradient?: GradientConfig;
  background_image?: BackgroundImage;
  background_video?: VideoConfig;
  background_opacity?: number;
  /** Extra layouts, such as phone and tablet; the first whose media query matches is used. */
  layouts?: LayoutDef[];
  /** Scenes the layers glide between (Magic Move). */
  scenes?: SceneDef[];
  /** How the layers move between scenes. */
  magic_move?: { duration?: number; easing?: string; stagger?: number };
  layers: LayerConfig[];
}

export interface LovelaceCard extends HTMLElement {
  hass?: Hass;
  preview?: boolean;
  setConfig?(config: unknown): void;
  getCardSize?(): number | Promise<number>;
}
