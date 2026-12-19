<p align="center">
  <img src="https://raw.githubusercontent.com/wayj84/Scene-Smith/main/docs/images/scenesmith.svg" width="136" height="136" alt="SceneSmith anvil and hammer">
</p>
<h1 align="center">SceneSmith</h1>
<p align="center"><em>Forge your vision.</em></p>

[![Release](https://img.shields.io/github/v/release/wayj84/Scene-Smith)](https://github.com/wayj84/Scene-Smith/releases)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)
[![CI](https://github.com/wayj84/Scene-Smith/actions/workflows/ci.yml/badge.svg)](https://github.com/wayj84/Scene-Smith/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Build Home Assistant dashboards by arranging live controls, cards, text, pictures and video on a canvas. Link a record to your media player so it spins during playback, or turn a floor plan into a lighting remote.

**Upgrading from Layer Card?** SceneSmith replaces Layer Card in the same HACS repository. Keep your existing `custom:layer-card` YAML and design files. The download is still called `layer-card.js`. If you manage HACS resources manually, check the installed folder after the repository rename and keep only one resource entry. New dashboards use `custom:scene-smith`.

The version sequence restarts at **1.0.0**. If HACS shows no update, open the existing Layer Card entry, choose **Redownload** and select the latest SceneSmith release (1.0.3 or later). The older **v1.0.0** with a leading v belongs to Layer Card.

<p align="center">
  <img src="https://raw.githubusercontent.com/wayj84/Scene-Smith/main/docs/images/music-1.jpg" alt="A now-playing dashboard: album art hangs on the wall of a living-room photo, with volume and transport controls placed on the speaker and amplifier" width="49%">
  <img src="https://raw.githubusercontent.com/wayj84/Scene-Smith/main/docs/images/camera.jpg" alt="A wall-tablet dashboard over a live security camera: clock, weather forecast, thermostat and toggles floating on the video" width="49%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/wayj84/Scene-Smith/main/docs/images/record-desk.jpg" alt="Building a record-player dashboard in the workspace: a top-down desk with a turntable whose tone arm follows the music, lyrics in an open book, a brass Now Playing plaque, and the Navigator and Layers panels on the right" width="98%">
</p>

**Highlights**

- Any card as a layer, plus text with live values, shapes, gradients and adjustment layers.
- A Photoshop-style effects stack: shadows, glows, strokes, overlays, bevel, blur and blend modes.
- Visibility conditions and conditional overrides for every setting, and settings that follow entities.
- Folders, shared spaces, masks, Free Transform, transitions and loop animations.
- Design once at a screen size and scale as one piece, with separate layouts per device.
- A full-window visual editor with layers panel, zoom, grid, rulers, undo and redo.

> Configure it with the visual editor or YAML. See [docs/examples.md](docs/examples.md) for ready-made recipes: a wall tablet layout, a floor plan with glowing lights, a wind compass, a spinning fan, a pulsing alert and a battery bar. What changed in each version is in [CHANGELOG.md](CHANGELOG.md).

## New in SceneSmith 1.0

Open **File → AI Studio** to preview design changes, refine them and apply them in a single undoable step. [Explore AI Studio](docs/ai-studio.md).

Decorative layers now let taps reach controls underneath. Choose **Capture taps** for a popup backdrop that needs to block touches.

Open **Studio** in the visual editor to link layers, share colours, pin elements to edges, animate state changes and save recovery snapshots. [Try the two-light example and explore the Studio guide](docs/studio.md).

## Install with HACS

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=wayj84&repository=Scene-Smith&category=plugin)

Or add it by hand:

1. Open HACS (the Marketplace in Home Assistant 2026.11 and later), open the ⋮ menu and choose **Custom repositories**.
2. Add `https://github.com/wayj84/Scene-Smith` with the type **Dashboard**.
3. Find **SceneSmith**, download it, and refresh the browser when asked.

### SceneSmith missing from Add Card after upgrading?

The repository changed from `layer-card` to `Scene-Smith`. HACS can leave an old dashboard resource behind after uninstalling, especially if the folder name changed or you edited the URL manually. **Keep your dashboard cards and YAML.**

1. In HACS, download SceneSmith **1.0.3 or later**. Version 1.0.2 could hide the picker entry even when manual cards worked.
2. Open **Settings → Dashboards → ⋮ → Resources** and search for `layer-card.js`. Copy the existing URLs before changing them.
3. Keep one working **JavaScript module** for SceneSmith. Prefer the HACS entry if it loads. Open its URL on your Home Assistant server in a new tab to verify that it returns JavaScript. Remove only stale or duplicate entries for this card.
4. If the URL returns 404, check the folder containing `layer-card.js` under `www/community/`. For example, if the file is in `www/community/layer-card/`, the corresponding local URL is `/local/community/layer-card/layer-card.js`. Match the folder's exact spelling and case. Changing only `?v=` refreshes the browser cache and does not install a new version.
5. Hard-refresh the dashboard (Ctrl+Shift+R or Cmd+Shift+R) and search **Add Card** for **SceneSmith**. If needed, use **Manual** to test the card without saving.

```yaml
type: custom:scene-smith
layers: []
```

## Install manually

1. Copy `dist/layer-card.js` to `/config/www/layer-card.js`.
2. In Home Assistant go to **Settings → Dashboards → ⋮ → Resources → Add resource**, enter `/local/layer-card.js?v=1` and choose **JavaScript module**. Bump `?v=` each time you replace the file.
3. Refresh the browser, then add a card with `type: custom:scene-smith`.

## Visual editor

Add the card from the card picker (search for **SceneSmith**). Home Assistant's card editor shows the card as it will
look on the dashboard, with the canvas outlined, and a single **Edit** button. **Edit** opens the workspace, a
Photoshop-style editor that fills the window:

![The full-window editor: a living-room photo with glass status pills placed on the fan, TV, wall light and door, a control panel on the floor, and the layers panel and settings on the right](https://raw.githubusercontent.com/wayj84/Scene-Smith/main/docs/images/editor.jpg)

- **Simulate** opens a separate, read-only preview from the bottom bar or **View → Simulate entities**. Try switching a light on, moving its brightness slider or setting a media player to `playing`. Watch visibility rules, text and automatic scenes respond. Type any state, including `unavailable`. Use **Add entity** for missing IDs or **Attributes** for a JSON object such as `{"temperature": 22}`.
- **Use live values** removes one override. **Reset all** clears all overrides. Untouched fields continue to follow live updates. Closing the simulator discards the session without changing YAML, drafts or history. Server-rendered templates can only show cached live results. Cards that require a backend connection may have limited functionality. The regular **Preview** remains interactive and can operate real devices.
- **Find commands and settings** in **View**, or press **Ctrl+K** (**⌘K** on Mac) outside a text field. Search for a menu command or card setting. Select a layer first to find settings such as opacity, motion or tap actions. Use the arrow keys and Enter to choose, or Esc to close.

- **Tools bar (left):** Move (V), Hand (H) and Zoom (Z, Alt zooms out). Hold Space to pan with any tool.
- **Options bar (top):** undo and redo, zoom out and in, Fit (Ctrl+0) and 100% (Ctrl+1). Ctrl+wheel zooms around the pointer; the wheel scrolls.
- **Canvas:** the chosen screen size is outlined and labelled. Anything outside it shows dimmed on the pasteboard, and on the dashboard only what is inside the frame shows. Only the selected layer shows handles: drag to move, corners and edges resize (Shift keeps the shape), the round handle rotates (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the selected layers, arrow keys nudge.
- **Right side:** canvas settings, device layouts, grid and rulers, the layers panel (top first: drag to reorder or onto a folder, show/hide, lock, lock scale, thumbnails), and the selected layer's settings. Drag the panel's left edge to make it wider. **⤢** on the card settings, the layers panel or a layer's tab pops it out into its own window: drag it by its title, resize it from its corner, and **⤡ Pop in** puts it back. Each window shows whichever layer is selected, and sizes and places are remembered.
- **+ Add** opens a menu: **Card…** opens a roomy pop-up with two tabs, **By entity** (your areas, devices and entities with search; tick entities and pick from live previews of suggested cards) and **By card** (every card type and Home Assistant's card gallery). The menu also adds text, shapes (rectangle, ellipse, line, triangle, polygon, star, gradient panel), adjustment layers and folders.
- **Card layers:** the **Card** tab shows Home Assistant's own editor for the layer's card; pop it out for more room. **Big editor with preview…** opens it beside a preview at the layer's size, and **Change card…** opens the card gallery.
- **Layers under others:** the selected layer can always be dragged, even where others cover it. Alt+click picks the next layer down under the pointer, right-click lists every layer under it, and locked layers let clicks through.
- **Right-click** a layer for its menu: edit or change card, duplicate, delete, arrange, folder, share space, lock scale, lock, hide, Free Transform, crop, copy and paste layers or styles.
- **?** shows every keyboard shortcut.
- **Conditions switch (top right of the canvas):** on, layers show and hide by their visibility conditions as on the dashboard, and so do HA conditional cards and per-card visibility inside a layer's card, at any depth (stacks included); off, every layer and sub-card shows so you can edit them all. HA's small preview follows the same switch. The dashboard is never affected.

**Free Transform (T, or Ctrl+T where the browser allows it):** drag the corner squares for perspective and the edge dots to slant. **Crop (C):** drag the four edges in; the layer keeps its size and position. Enter or Esc finishes. Both are also in the layer's **Transform and crop** settings.

**Gradient handles:** every gradient can be edited on the canvas: shape fills, layer backgrounds, gradient overlay effects (while the effect is open) and the card's background (while no layer is selected). Linear and radial gradients show a line: drag an end to turn it (Shift snaps to 15°), drag a colour along the line, click the line to add a colour, drag a colour off the line to remove it. Angle gradients show a ring with the colours on it and a handle that turns it.

**Tap handling** defaults to Automatic. Pictures, shapes and text let taps and drags reach controls beneath them, even across folders. They still respond to tap, hold and double-tap actions, tap-triggered timelines, hover and pressed styles, and manual text scrolling. Embedded cards and controls keep their own interactions. If a popup backdrop should block taps, choose **Capture taps** on the backdrop layer. Choose **Pass taps through** to ignore a layer even when it has an action.

**Folders:** select layers and press **Folder** (or right-click › Put in a folder). A folder's opacity, blend mode, effects and visibility apply to everything in it. An adjustment layer inside a folder only changes that folder. Click the folder in the list to select and move everything in it.

**Shared space:** select layers and press **Share space**. They become one box on the canvas; its ⚙ button opens the options: side by side, stacked, grid or take turns, the gap, the order, and for each member a simple *show when an entity is on*. Hidden members give their space to the others, so the dishwasher and the deep fryer can share one spot and split it when both are on.

**Adjustment layers** change the colours of everything under them, inside their box: hue shift, colorize, saturation, black and white, invert, sepia, brightness and contrast.

**Text layers** have a word-processor editor: select any part of the text and make it bold, italic, underlined or struck through, or change its font, size or colour, value blocks included; with nothing selected they apply to all the text. Left, centre and right align whole paragraphs. Line height and letter spacing are set for the whole layer. **＋ Value** inserts a live value from an entity as a block: pick the entity, then the value (its state or any attribute, each shown with what it holds now), and how to show it (rounding, unit, upper or lower case, what to show when there is nothing). Click a block later to change it. The font menu offers popular Google Fonts with previews, or type any Google Font name; these load from the internet on each device. **</>** shows the source, which stays readable: a small set of HTML tags around `{{ sensor.lounge_temperature | round(1) | unit }}` values. Plain text from older versions keeps working.

**Starter designs:** an empty card opens a gallery of ready-made designs (room photo with status pills, music player, weather, blinds, cameras and security), also in **+ Add › Starter design** and the Card tab. Search by name, pack or entity type (try `media_player`). Each tile lists the entity types it uses. Previews use your own entities. Pick one, check which of your entities it uses (it suggests them) and add your own photos; optional entities left empty leave their layers out. On a card that has layers already, a design goes on top in its own folder, or replaces the card. New designs come from the repository's [templates](templates/) folder without a card update.

**Your first design** — Open **+ Add › Starter design**, search for `weather`, select **Weather**, then choose your weather entity. Check the preview before applying it. If you already have layers, add the design as a folder to keep them. Save the card in Home Assistant when you finish.

**Draft recovery** — If the editor closes unexpectedly, reopen the same card in the same browser, dashboard view and Home Assistant account. Choose **Restore** to recover a draft or **Discard** to remove it. The browser keeps the five most recent drafts for up to a week. Storage limits can prevent recovery. For identical cards on one view, give each a different top-level `draft_id` in YAML (for example, `draft_id: kitchen-left` and `draft_id: kitchen-right`) before editing. Otherwise they share a draft. Older drafts used only the starting configuration and may appear on another matching card until restored or discarded.

**Cold War control panel pack:** five starter designs drawn as vintage hardware: a climate station, a lighting board,
a perimeter annunciator, a presence radar and a power console. Needles follow your sensors, nixie tubes glow with
your numbers, lamps light, switches flip and the alarm's arm switch has a red cover to lift first.

<img src="https://raw.githubusercontent.com/wayj84/Scene-Smith/main/docs/images/coldwar-climate.jpg" width="49%"> <img src="https://raw.githubusercontent.com/wayj84/Scene-Smith/main/docs/images/coldwar-radar.jpg" width="49%">

**Design files:** **⤓ Export design** in the Card tab saves the whole card in one file, with the pictures and videos you uploaded to Home Assistant packed inside. **⤒ Import design** opens one on any Home Assistant: it asks which entities to use and uploads the pictures again. A plain SceneSmith YAML-as-JSON config opens too.

**Video:** **+ Add › Video** plays a file or link (MP4, WebM, transparent WebM too), a video you upload to Home Assistant's media, YouTube, a camera entity (Home Assistant's own stream, which is how RTSP cameras get in: browsers can't play `rtsp://`) or a WebRTC/go2rtc page. Loop or play once, sound, controls, tap to play or pause, play only while conditions pass, trim, speed, fit and a poster. **Green screen** makes green, blue or red see-through. Videos pause off screen. The card and any layer can have a video background too.

**Controls:** **+ Add** has controls the card draws itself, each with a **Style** menu:
- **Slider** (Classic, Pill, Flat, Neon, Line), **Knob** (Arc, Ring, Dial, Segments, Neon) and **Stepper** (Pill, Buttons, Minimal) change a value: brightness for lights, speed for fans, position for covers, volume for media players, temperature for climate, the value for numbers. Drag them with the mouse button held, scroll the wheel over them, or tap − and +.
- **Toggle** (Switch, iOS, Square, Label, Checkbox, Neon) turns things on and off.
- **Button** (Round, Pill, Square, Glass, Neon, Flat) toggles, runs a scene or script, presses a button entity, or does any action; it has its own text and an icon picked from a searchable grid of every Material Design icon, or an emoji, and lights up while its entity is on.
- **Choice** (Pill, Tabs, Chips, Dropdown) picks one option: input selects, thermostat modes, fan presets, media sources, light effects.
- **Gauge** (Bar, Ring, Speedometer, Battery) shows a value from any sensor, with a lowest and highest.
Colours, thickness, direction, arc and a value label are settable.

**Light-on photos:** take two photos of the room from the same spot, one with a light on. Put the off photo in the background and add the on photo with **+ Add › Light-on photo**: it fades in with the light's brightness.

**Clipping masks:** as in Photoshop, Alt+click a layer in the layers list (or press its ⬎ button, or right-click › Create clipping mask) to show it only inside the shape, text or picture under it, such as a photo inside big letters or a gradient inside a star. Clipped layers are indented with ↳ and the layer they clip to is underlined. Alt+click again to release. The same switch is in the layer's settings.

**Pop-out sections:** the Position, Transform, Motion, Effects, Visibility and Overrides sections of a layer each have **⤢** to open them in their own window, which follows the selected layer.

**Pictures from entities:** any picture field (picture layers, backgrounds) has **◉ From entity**, which uses a picture an entity provides, like a media player's album art (`{{ media_player.living_room.entity_picture }}`). It changes when the song does.

**Device layouts:** add a Phone or Tablet layout (or your own media query). While a layout is picked, moving, resizing, rotating and hiding change that layout only; the dashboard switches automatically.

**Several layers at once:** Shift or Ctrl click layers on the canvas or the list to select several. Drag one to move them all, or use the arrange buttons to align edges and centres or spread them out evenly.

**Grid and rulers:** turn on a grid (5 to 50 px) and rulers above the preview. Layers snap to the grid while it shows, and a readout shows the position, size or angle while you drag. These are saved in your browser, not in the card.

**Copy and paste:** Copy and Paste (Ctrl+C, Ctrl+V) move layers within a card or into another SceneSmith. Ctrl+D duplicates. **Styles** copies a layer's look (opacity, background, colour, effects, radius, blend mode, mask and motion) onto other layers, and saved styles stay in your browser for every SceneSmith.

**Undo** and **Redo** buttons (or Ctrl+Z, and Ctrl+Shift+Z or Ctrl+Y) step back and forward through your changes. A whole drag counts as one step.

## Example

```yaml
type: custom:scene-smith
aspect_ratio: 16:9
layers:
  - name: Floor plan
    card:
      type: picture
      image: /local/floorplan.png
    x: 0
    y: 0
    width: 100
    height: 100
  - name: Lounge light
    card:
      type: tile
      entity: light.lounge
    x: 62%
    y: 40%
    width: 180px
    height: auto
    background: transparent
    shadow: { x: 0, y: 4, blur: 12, color: "rgba(0,0,0,0.4)" }
    overrides:
      - name: Off
        conditions:
          - condition: state
            entity: light.lounge
            state: "off"
        set:
          opacity: 0.4
          blur: 2
          transition: { duration: 400, easing: ease-in-out }
```

## Card options

| Option | Default | Description |
| --- | --- | --- |
| `layers` | required | List of layers, bottom first. The last layer is drawn in front. |
| `aspect_ratio` | `16:9` | Canvas shape, such as `16:9`, `4/3` or `1.5`. |
| `height` | | Fixed canvas height in px, such as `320px`. Overrides `aspect_ratio`. |
| `design` | | Design the card at a fixed screen size and scale it as one piece, so nothing slides around. `preset` is one of `iphone`, `iphone_max`, `ipad_97`, `ipad_102`, `ipad_11`, `ipad_pro_13`, `hd_16_9`, `4_3`; `orientation` is `portrait` or `landscape`; `width` and `height` are the design size in px (set these alone for a custom size). |
| `fit` | `width` | With `design`: `width` scales to the card's width, `screen` also keeps the whole card on screen. |
| `show_outside` | `false` | `true` lets layers show past the frame on the dashboard; by default they are cut off at the edge. |
| `design.pages` | `1` | Scrolling pages: the canvas is this many screens tall (`design.height` is one screen). Set per device layout too. In the editor: ＋ Add page under the canvas. |
| `background` | `default` | The canvas background: `default`, `transparent` or a CSS colour. |
| `background_gradient` | | A gradient behind the whole card (see the layer option). |
| `background_image` | | A picture behind the whole card: `{ url, fit, position, refresh }` (see the layer option). |
| `background_opacity` | `1` | Fades the card's own background only. |
| `scenes` | | Magic Move scenes: a list of `{ id, name, when }`. A scene shows while all its `when` conditions pass, or when a tap picks it. Each layer keeps what changes per scene (`x`, `y`, `width`, `height`, `rotation`, `opacity`, `hidden`, `background`, `color`, `radius`, `blur`) in its own `scenes`. |
| `magic_move` | | How layers move between scenes: `duration` (ms, default 700), `easing` (a CSS easing) and `stagger` (ms between one layer and the next). |
| `layouts` | | Device layouts: a list of `{ id, name, media, design }`. The first whose `media` query matches is used, with its own `design` size if set. Each layer keeps its position and size per layout in `layouts`. |

## Layer options

Lengths: a bare number or `NN%` is a percentage of the canvas; `NNpx` is pixels. Blur and shadow sizes are always px.

| Option | Default | Description |
| --- | --- | --- |
| `card` | | Any card config, built-in or custom. A layer has a `card`, `shape`, `text`, `picture`, `adjust`, `folder` or `share`. |
| `video` | | A video layer: `{ source: url/youtube/camera/webrtc, url, entity, loop, sound, controls, tap: toggle/none, play_when, start, end, speed, fit, position, poster, chroma: { color: green/blue/red, strength } }`. `url` can be a file, a `media-source://` address or a live value. |
| `control` | | A control layer: `{ type: slider/knob/toggle/button/stepper/select/gauge, style, entity, attribute, min, max, step, vertical, color, track, thumb, thickness, start_angle, sweep, label, text, icon, action, options }`. What it changes is picked from the entity's kind when `attribute` is left out. `style` is one of the looks listed above; `action` (buttons) is a Home Assistant action; `options` (choice) limits which options show. |
| `clip_to_below` | `false` | Clipping mask: shows the layer only inside the shape, text or picture of the layer below it. |
| `picture` | | A picture layer: `{ url, fit, position, fade_with }`; `url` can also be a `media-source://` address (Home Assistant's media), where dropped or uploaded SVGs are kept so they stay sharp vectors; `fade_with` fades it in with a light's brightness (or fully when an entity is on); `url` can be a live value such as `{{ media_player.x.entity_picture }}`; `fit` is `contain` (default), `cover` or `stretch`. Transparent PNGs keep their see-through parts, so shadows, glows and strokes follow the outline. In the editor, **⤒ Upload** next to any picture field sends a picture from your device to Home Assistant and fills in its address. |
| `text` | | A text layer: `{ content, line_height, letter_spacing, padding, padding_x, padding_y }` (`padding_x` and `padding_y` set the sides and the top and bottom over `padding`; give the layer `width: auto` and the box hugs the words, so a pill with a `background` and `radius` is one layer and a long value never overflows) (older `size`, `weight`, `font`, `align`, `valign` and `color` still work as defaults). `content` is plain text or a safe subset of HTML (`b`, `i`, `u`, `s`, `span` and `div` with font, size, colour and alignment styles). Google Fonts named in `font` or the content load automatically. `content` can hold live values: `{{ sensor.x }}`, `{{ light.x.brightness }}`, `{{ sensor.x.last_changed }}`, `{{ now }}`, with filters (see [Values in text](#values-in-text)), or any Home Assistant template. |
| `adjust` | | An adjustment layer: `{ type, amount, color }`; `type` is `hue` (degrees), `colorize` (with `color`), `saturation`, `grayscale`, `invert`, `sepia`, `brightness` or `contrast` (%). |
| `folder` | | Makes this layer a folder (give it an `id`). Layers with `parent: <id>` sit inside it. A folder's `rotation`, `skew_x`, `skew_y` and `warp` turn, slant and add perspective to everything inside as one, around the area its layers fill (select the folder and press T). |
| `share` | | Makes this layer a shared space (give it an `id`): `{ arrange: row/column/grid/turns, gap, interval, align }`. Members have `parent: <id>`. |
| `id`, `parent` | | A folder's or shared space's id, and the container a layer sits in. |
| `name` | | Label used in the editor. |
| `x`, `y` | `0` | Position of the top-left corner. |
| `width` | `100%` | Layer width. Text layers can use `auto`: as wide as the words plus padding (**Width fits text** in the Text tab). |
| `height` | `auto` | Layer height, or `auto` to use the card's natural height. |
| `rotation` | `0` | Degrees, around the layer's centre. Sliders and other controls in a rotated, slanted or perspective layer follow the new direction. |
| `opacity` | `1` | 0 to 1. |
| `background` | `default` | `transparent` removes the child card's background, border and shadow; or any CSS colour or gradient. Shape, text, picture, control and video layers draw it behind their content, with the layer's `radius`. |
| `effects` | | Ordered list of effects, applied top to bottom. Each has a `type` and its settings, plus `enabled: false` to hide it. Types: `drop_shadow`, `inner_shadow`, `outer_glow`, `inner_glow`, `stroke`, `color_overlay`, `dominant_color`, `gradient_overlay`, `bevel_emboss`, `blur`, `backdrop_blur`, `brightness`, `contrast`, `saturation`, `hue_rotate`, `grayscale`, `invert`, `sepia`. A gradient overlay takes `gradient` (same as a shape's) and `opacity`. `dominant_color` fills the layer with the strongest colour of the picture it shows (its own picture, the biggest picture its card draws, such as album art, or its entity's picture); `fallback` is the colour until it is known. Colour and gradient overlays, inner shadow, inner glow and bevel also take a `blend` mode (multiply, screen, overlay and the rest); so do drop shadow, outer glow and stroke on shape, text, picture and control layers. Drop shadow, inner shadow, outer and inner glow and stroke take an `opacity`. |
| `color` | | Text and icon colour, such as `"#ffd600"`. Works with cards that use Home Assistant's theme colours. |
| `tint` | | Recolours everything visible in the layer, keeping its transparency. Best on layers with a transparent background, such as a clock. Works with `effects` (it is applied first, as a colour overlay at the top of the stack) and can follow an entity, thresholds and colour scales included. |
| `shadow` | | `{ x, y, blur, color }`, a CSS drop-shadow string, or `none`. Follows the card's shape. |
| `blur` | `0` | Blurs the layer itself, in px. |
| `backdrop_blur` | `0` | Frosted-glass blur of the layers behind, in px. |
| `radius` | | Corner radius in px (or any CSS length). Clips the layer's content to rounded corners. |
| `blend_mode` | `normal` | How the layer mixes with what is under it: `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `hue`, `saturation`, `color`, `luminosity`. |
| `mask` | | Fade or cut out part of the layer. `type`: `linear` (with `angle`), `radial`, `circle`, `ellipse` or `image` (with `url`). `start` and `end` set where the fade runs, in %. `x`, `y` move the centre (% of the layer); `width`, `height` size a radial fade or ellipse (% of the layer), `width` a circle (% of the layer's shorter side) or the picture; `feather` softens a circle or ellipse's edge (px); `density` (%) lets the hidden part show through faintly; `fit` (`stretch`, `contain`, `cover`) places a mask picture. `invert: true` swaps the parts. As in Photoshop, the layer's effects and shadow follow the masked shape. On the canvas, drag the mask's centre and size handles. |
| `transition` | | How changes ease in, such as a value from an entity or a state switching on: milliseconds, or `{ duration, easing, delay }` (ms). `easing` is `ease`, `ease-in-out`, `ease-out`, `ease-in`, `linear`, `spring`, `snappy`, `bounce` or any CSS easing. Inside a state it is how the layer animates into that state (and back out, when the layer has no `transition` of its own). |
| `origin` | middle | The anchor point rotation, slant and animations (spin, pulse, wobble) turn and scale around: `top left`, `top`, `bottom right`… or `"25% 80%"` from the layer's top-left corner. In the editor, ⊕ Adjust moves it on the canvas; ✓ confirms. |
| `animation` | | A loop: `type` is `spin`, `spin_reverse`, `pulse`, `breathe`, `float`, `bounce`, `shake`, `wobble`, `blink`, `glow`, `ring` or `move`; `duration` is seconds per loop; `x`/`y` (% distance), `scale`, `angle` (degrees), `fade` (lowest opacity), `brightness`, `glow_size`, `glow_color`, `delay` (s), `easing` (`linear`, `ease-in-out`, `spring`, `steps`…), `direction` (`reverse`, `alternate`) and `repeat` (times; empty is forever) tune it; `when` is a list of conditions it plays under (motion, the doorbell, an alarm). |
| `group` | | Older form of grouping: layers with the same group name are selected and moved together in the editor. Folders replace it. |
| `shape` | | Instead of `card`: a drawn shape. `type` is `rectangle`, `ellipse`, `line`, `triangle`, `polygon`, `star` or `path`; `fill` a colour (or a value that follows an entity), or `gradient: { type: linear/radial/conic, angle, colors: [...], stops: [...] }` (`stops` are each colour's position in %); `stroke`, `stroke_width`, `radius` (rectangle) and `sides` (polygon, star). A `path` draws SVG path data `d` (an L-shaped bench: `M0 0 H100 V40 H40 V100 H0 Z`) in 0 to 100 across and down the layer, or in your own `view_box` (`"0 0 400 300"`, so a `d` copied from an SVG file works as it is); `keep_aspect: true` stops it stretching and `fill_rule: evenodd` cuts holes. |
| `background_gradient` | | Gradient behind the layer's card: `{ type: linear/radial/conic, angle, colors: [...] }`. |
| `background_video` | | Video behind the layer's card (or the whole card, at card level): the same options as a `video` layer. |
| `background_image` | | Picture behind the layer's card: `{ url, fit: cover/contain/stretch/tile, position, refresh }`. `refresh` loads it again every N minutes and fades to the new one, for random or changing pictures. |
| `background_opacity` | `1` | Fades only the background (colour, gradient or picture), not the card's content. |
| `auto_color` | | `true` picks light or dark text from what is behind the layer (colours, gradients, and pictures whose server allows it). `difference` inverts the layer against what is behind it. |
| `text_shadow` | | `true` adds a soft shadow behind text and icons for readability. |
| `skew_x`, `skew_y` | | Free Transform slant, in degrees. |
| `flip_x`, `flip_y` | `false` | Mirrors the layer left to right or top to bottom, in its own frame, so it works with `rotation` and slant. In the editor: Flip in Free Transform (T), the Transform section or the right-click menu. |
| `warp` | | Free Transform perspective: corner offsets `[tlx, tly, trx, try, brx, bry, blx, bly]` in % of the layer's size. |
| `crop` | | `{ top, right, bottom, left }` in % hidden from each edge. Effects and shadow follow the cropped edge, as in Photoshop. Finishing Crop on the canvas shrinks the layer's box to what shows and stores the rest as `bleed`; ✂ Crop to content crops a picture to its non-transparent part. |
| `bleed` | | Set by a finished crop: how far the content reaches past each edge of the box, hidden (`{ top, right, bottom, left }` in % of the box). Opening Crop again shows it all. |
| `tap_action`, `hold_action`, `double_tap_action` | | Home Assistant actions (toggle, more-info, navigate, url, perform-action, assist) that make any layer a button. They take over from the card's own taps. `entity` sets the entity they use. `action: layer-card` works inside the card instead (see [Popups, tabs and pages](#popups-tabs-and-pages)). |
| `lock_scale` | | `{ width, height }` base size in px. The card is laid out at that size and zoomed to fill the layer, so resizing makes its contents bigger or smaller. Toggle it with ⤡ in the layers panel. |
| `live_in_editor` | `false` | Camera cards (built-in, WebRTC, Frigate) show a still snapshot while any SceneSmith editor is open, and every camera layer pauses while the card is off screen or the tab is hidden. `true` keeps the live video in the editor. |
| `interactive` | Automatic | Omit for automatic handling. Set `true` to capture taps or `false` to pass them through to layers below. |
| `overflow` | `visible` | When the card inside is bigger than the layer (say a calendar on a busy week): `visible` lets it spill out, `scroll` scrolls inside the layer, `clip` cuts it off. |
| `hidden` | `false` | Hides the layer. |
| `pinned` | `false` | On a scrolling page (`design.pages` above 1), the layer stays put on screen while the rest scrolls. |
| `locked` | `false` | Editor only: stops the layer being dragged, and clicks on the canvas go through it to the layers under it (pick it in the layers panel). A locked folder locks everything in it. |
| `css` | | Extra CSS declarations for the layer wrapper. |
| `visibility` | | Conditions that must all pass for the layer to show. |
| `overrides` | | States: a list of `{ name, conditions, set }`. While a state's conditions pass, its `set` settings replace the layer's own; for each setting the first matching state wins. A state can also change a layer's `shape`, `text` or `picture`: give only what changes, such as `shape: { fill: red }` or `text: { content: Open }`, and the rest stays. Give the state (or the layer) a `transition` and the layer animates between states; give the state an `animation` with `repeat: 1` to play it once as the state starts. In the editor, ✎ Edit on canvas shows a state so you can move, resize, turn, recolour or fade the layer into it. |

## Values in text

Text layers (and picture and video addresses) can show live values. The card works these out itself:

| Write | Shows |
| --- | --- |
| `{{ sensor.power }}`, `{{ light.lounge.brightness }}` | The state, or an attribute |
| `{{ binary_sensor.door.last_changed \| ago }}` | How long ago: "5 minutes ago" |
| `{{ now \| time }}`, `{{ now \| date('long') }}` | A clock or today's date (`short`, `medium`, `long`, `full`) |
| `{{ sensor.next_alarm \| datetime }}` | A date and time from a state |
| `{{ sensor.power \| number(1) }}` | A number in your language: 1,234.5 or 1.234,5 |
| `{{ sensor.power \| divide(1000) \| round(2) }} kW` | Maths: `multiply`, `divide`, `add`, `subtract`, `abs` |
| `{{ sensor.temp \| multiply(10) \| digit(1) }}` | One digit of the whole number, counted from the right (0 = units), blank past the number's start: one layer per nixie tube or odometer wheel |
| `{{ cover.garage \| map('open', 'Open!', 'closed', 'Shut') }}` | Other words for states (a last odd value is the fallback) |
| `{{ sensor.x \| round(1) \| unit }}`, `upper`, `lower`, `title`, `default('n/a')`, `replace('a', 'b')` | As before |

In the text editor, a value block's **Show as** menu sets these. Anything else, such as
`{{ states('sensor.a') | float + states('sensor.b') | float }}` or text with `{% if %}` blocks, is sent to Home
Assistant and kept up to date, so any template that works in Home Assistant works here.

## Popups, tabs and pages

A tap can show, hide or toggle layers inside the card, with no helper entity in Home Assistant. In **Tap actions**
(or a button control's **When tapped**) pick **Show or hide layers**, then choose what happens to each layer. Layers are
named by their `id` (folders have one) or their name.

```yaml
# A popup: a hidden folder, a button that opens it and a close button inside it
- name: Lights button
  card: { type: tile, entity: light.lounge }
  tap_action: { action: layer-card, show: lights_popup }
- name: Lights popup
  id: lights_popup
  folder: {}
  hidden: true
- name: Close
  parent: lights_popup
  shape: { type: ellipse, fill: "#0008" }
  tap_action: { action: layer-card, hide: lights_popup }
```

`show`, `hide` and `toggle` take one name or a list, so tabs are a button that shows one folder and hides the
others. `page: 2` scrolls a scrolling design (`design.pages`) to that page. `reset_after: 10` restores the affected layers’ visibility
after 10 seconds. Repeating the action restarts its countdown. Other layers keep their own timers, and a
later permanent action on the same layer cancels its countdown. What a tap shows or hides lasts until the page is reloaded.

## Magic Move: scenes

A scene is another arrangement of the same layers: day and night, movie mode, someone arriving. In the editor open
**View › Scenes (Magic Move)**, add a scene and move, resize, recolour, fade or hide layers while it's picked. On the
dashboard every layer glides to its new place when the scene changes; layers the scene hides fade out, and layers it
shows fade in.

```yaml
scenes:
  - id: movie
    name: Movie
    when: [{ condition: state, entity: media_player.tv, state: playing }]
magic_move: { duration: 800, stagger: 40 }
layers:
  - name: Lights panel
    shape: { type: rectangle, fill: "#0006", radius: 20 }
    x: 5
    y: 10
    width: 40
    height: 60
    scenes:
      movie: { x: 5, y: 80, height: 15, opacity: 0.6 }
```

A tap can switch scene too: **Show or hide layers › Switch scene** (`tap_action: { action: layer-card, scene: movie }`;
`scene: ""` goes back to the base, `scene: next` goes round them all).

## Building faster

- **New card**: File › New picks a screen size, movement, background and what to start from.
- **[AI Studio](docs/ai-studio.md)** opens from File › AI Studio. Create layers, edit a selection, improve a layout or diagnose issues. Compare the proposed design with your current card, refine it, then apply it in one undoable step. Uses Home Assistant's [AI Task](https://www.home-assistant.io/integrations/ai_task/).
- **Photoshop and Figma**: File › Photoshop or Figma (PSD, SVG). Every layer of the file becomes a layer in the same
  place; groups become folders; Photoshop text stays editable text. From Figma, select a frame and Export › SVG
  (untick "Outline text" to keep text editable). Pictures are uploaded to Home Assistant. The PSD reader
  ([ag-psd](https://github.com/Agamnentzar/ag-psd), MIT) loads from cdn.jsdelivr.net the first time it's used.
- **Drag pictures in from anywhere**: drop picture files from your computer or another app, or drag a picture
  straight out of a web page, onto the workspace. Each becomes a picture layer where you let go. Ctrl+V pastes a
  copied picture the same way, and dropping onto any picture field fills that field. Pictures are uploaded to Home
  Assistant (WebP, AVIF, SVG and the like become PNG, and huge ones are made smaller, since Home Assistant takes
  only PNG, JPEG and GIF up to 10 MB). A picture from a site that doesn't allow copying is linked by its address
  instead. Dropping a PSD or a design file (.json) opens its import.
- **Remove background**: a picture layer's Picture tab has ✂ Remove background. *Auto: anything* (BiRefNet lite,
  115 MB the first time) and *Auto: people and pets* (MODNet, 26 MB) are AI cut-outs that run in your browser
  through [Transformers.js](https://github.com/huggingface/transformers.js), loaded from cdn.jsdelivr.net and
  huggingface.co. *Solid colour* takes out a plain background instantly and offline. The result is uploaded to Home
  Assistant as a transparent PNG; Undo brings the old picture back. Over plain http (not https) the browser can't
  use the graphics card for this, so the AI cut-out is slower there.
- **On a phone**: the editor turns into a full-screen canvas with tabs along the bottom (Move, Layers, Add,
  Settings, View). Layers and settings slide up as sheets; pinch to zoom, drag the empty background to pan, hold a
  layer for its menu, and use the ✥ nudge pad for exact moves.

## Values from entities

`x`, `y`, `width`, `height`, `rotation`, `opacity`, `background`, `color` and `tint` can follow an entity instead of
holding a fixed value, and so can a shape's `fill` and `stroke` and a text layer's `color`. In the editor, press 🔗
next to the setting.

```yaml
# Turn a compass needle with the wind bearing
rotation:
  entity: sensor.wind
  attribute: bearing
# Fade a layer in as the battery fills: 0–100 % becomes opacity 0.2–1
opacity:
  entity: sensor.phone_battery
  min: 0
  max: 100
  from: 0.2
  to: 1
# Slide a marker across the card (unit: px for pixels)
x:
  entity: sensor.progress
  min: 0
  max: 100
  from: 5
  to: 90
# Pick a colour from the state
color:
  entity: light.lounge
  map:
    "on": "#ffc107"
    "off": "#9e9e9e"
    default: white
# Colour by temperature in steps: the first step the value is below wins; the last has no limit
tint:
  entity: sensor.lounge_temperature
  thresholds:
    - { below: 20, value: "#3b82c4" }
    - { below: 26, value: "#2f9e6e" }
    - { below: 30, value: "#d9822b" }
    - { value: "#d64545" }
# A smooth colour scale (a heatmap): 15 °C is blue, 30 °C is red, blended in between
background:
  entity: sensor.lounge_temperature
  min: 15
  max: 30
  from: "#3b82c4"
  to: "#d64545"
  # or colors: ["#3b82c4", "#2f9e6e", "#d64545"] for more than two
```

With `thresholds` the first step whose `below` (and `above`, if given) the number fits is used. With `min` and `max`
the number is mapped onto `from`..`to` and kept inside that range; when `from` and `to` (or `colors`) are colours
they blend. With `map` the state is looked up. Otherwise the value is used as it is. `default` is used while the entity is missing or not a number.
While a setting follows an entity, dragging in the preview leaves it alone.

## Linked copies

Right-click a layer and choose **Duplicate as linked copy** (or Studio › Components › Create linked instance). The copy
shows the original's look and follows every change made to it, keeping its own name, position and size. In Studio ›
Components each copy can swap the original's entities for its own (a temperature pill for every room from one
original) and keep chosen fields, such as `text` or `width`, as its own. In YAML a copy is
`instance: { source: <original's id>, entities: { sensor.lounge: sensor.kitchen }, local: [width] }`.
Copies are single layers; a folder can't be an original yet.

## Conditions

The same format as Home Assistant's card visibility conditions:

- `state`: `entity`, `state` or `state_not` (a value or a list)
- `numeric_state`: `entity`, `above`, `below` (numbers or other entity ids)
- `screen`: `media_query`, such as `"(min-width: 1024px)"`
- `user`: `users`, a list of user ids
- `time`: `after`, `before` (HH:MM, browser time), `weekdays`
- `location`: `locations`, zones of the current user's person; or `target` (zones by `entity_id`, `area_id`, `floor_id`, `label_id`) with `match_mode` (`any_zone` or `active_zone`), and `away`
- `zone`: `entity_id` (people or trackers) and `zone`
- `sun`: `after`, `before` (`sunrise` or `sunset`), `after_offset`, `before_offset` (`-01:00:00`)
- `template`: `value_template`, worked out by Home Assistant and updated live
- `device`: Home Assistant's Device choice (is on, is playing, is open, motion, positions and the rest)
- `and`, `or`, `not`: nested `conditions`

`state` and `numeric_state` also accept `attribute`.

## Development

```sh
npm install
npm run typecheck
npm test
npm run build   # writes dist/layer-card.js
npm run e2e     # browser tests of the built card (needs Playwright's Chromium: npx playwright install chromium)
```

For a repeatable performance check, run `node tools/profile-updates.mjs` after building. Pass a previous bundle path as the first argument to compare builds. The script uses Playwright Chromium with 4× CPU throttling and reports median time in milliseconds for 10,000 unrelated Home Assistant updates across three shape-only cards of 50 and 100 layers each. It measures synchronous update work. Frame rates and touch latency require separate device testing. For system Chromium, set `CHROMIUM_PATH` to its executable.

Source is in `src/` (Lit + TypeScript), tests in `test/` (Vitest). `npm run watch` rebuilds on save; copy
`dist/layer-card.js` to your Home Assistant's `/config/www/` to try it.

To release, add a section for the new version to `CHANGELOG.md`, bump `version` in `package.json` and
`CARD_VERSION` in `src/layer-card.ts`, run `npm run build`, and push to `main`. GitHub Actions tests, builds and
publishes a GitHub release with `layer-card.js` attached and the changelog section as its notes, which HACS installs.

## Contributing and support

Bug reports and ideas are welcome in [Issues](https://github.com/wayj84/Scene-Smith/issues): please include your card
YAML, SceneSmith and Home Assistant versions, and any browser console errors. Pull requests are welcome too; run
`npm run typecheck && npm test` first.

## License

[MIT](LICENSE)

## Keyboard and screen readers

Sliders, knobs and steppers take the arrow keys, Page Up and Down, Home and End. Toggles switch with Space or Enter.
Layers with tap actions can be reached with Tab and pressed with Enter. Controls are announced with their entity's
name and value. Loop animations stop when the device is set to reduce motion.

## Browser support

Tested in Chrome (desktop and the Home Assistant app on Android) and in Safari and the Home Assistant app on iOS.
The Dropper button only shows in browsers that have an eyedropper (Chrome and Edge); Safari's own colour picker has
one built in. Please open an issue if something looks wrong in your browser.
