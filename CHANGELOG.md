# Changelog

SceneSmith release notes and Layer Card history. Versions follow [semantic versioning](https://semver.org/).

## 1.0.5

**Fixes**

- A `background` on shape, text, picture, control and video layers now draws, with the layer's corner radius. Before, only cards showed it.
- `tint` works together with `effects`. A tinted layer with a drop shadow no longer loses its tint.

**New**

- Thresholds and colour scales for values from entities: `thresholds: [{ below: 20, value: blue }, …]` picks a step, and `min`/`max` with colours in `from`/`to` (or `colors`) blends them for heatmaps. `tint`, a shape's `fill` and `stroke` and a text layer's `color` can now follow entities too.
- States (overrides) can change a layer's `shape`, `text` and `picture`, giving only what changes. Editing a state on the canvas stores only the differences.
- Text that sizes itself: `width: auto` (**Width fits text**) makes the box hug the words, with `padding_x` and `padding_y`. A pill is now one layer.
- `flip_x` and `flip_y`, in Free Transform, the Transform section and the right-click menu.
- Path shapes: `shape.type: path` with SVG path data `d`, an optional `view_box`, `keep_aspect` and `fill_rule`.
- SVGs stay vectors: dropped or uploaded SVGs are kept in Home Assistant's media instead of being turned into PNGs, and pictures can use `media-source://` addresses. Optimise offers to move SVG drawings pasted into the settings to media.
- **Duplicate as linked copy** in the layer menu makes a copy that follows the original (see [Linked copies](https://github.com/wayj84/Scene-Smith#linked-copies)).

## 1.0.4

- Fixed a workspace issue where raised canvas elements could intercept clicks on top menu items.
- Added [upgrade and recovery instructions](https://github.com/wayj84/Scene-Smith#scenesmith-missing-from-add-card-after-upgrading) for missing or duplicate dashboard resources after the Layer Card rename. Existing dashboard YAML can stay as it is.

## 1.0.3

- Keep Home Assistant's shared custom-card registry intact while registering SceneSmith.

## 1.0.2

- Fix SceneSmith registration in the card picker when the legacy Layer Card element is already loaded.

## 1.0.1

- Updated the HACS install link, documentation, template gallery and icon downloads to use [wayj84/Scene-Smith](https://github.com/wayj84/Scene-Smith).
- Existing dashboard YAML and the `layer-card.js` filename remain unchanged.

## 1.0.0

**SceneSmith replaces Layer Card.** This stable release includes both 2.1 beta updates. Existing dashboards, design files and the HACS repository continue to work.

- Open **File → AI Studio** to create, edit, enhance or diagnose a design. Review proposals before applying them. Enhance accepts more AI Task response formats and keeps your existing layers. [AI Studio guide](https://github.com/wayj84/Scene-Smith/blob/main/docs/ai-studio.md)
- Decorative layers now pass taps through to controls below. For a backdrop that should block taps, select **Capture taps**.
- Look for **SceneSmith** in the card picker. New cards use `custom:scene-smith`. Keep `custom:layer-card` in existing dashboards.
- The version sequence restarts at 1.0.0. If HACS does not offer the update, use **Redownload** and select **1.0.0** without a leading v. The older v1.0.0 belongs to Layer Card.

AI Task testing used simulated responses. Live provider and reference image compatibility may vary.

## 2.1.0-beta.2

- AI Studio accepts more AI Task reply formats, including lists of edits and nested JSON responses.
- Enhance now sends text and colour settings in the same format it expects back and rejects replacement layers.
- Clearer errors identify malformed edits and incompatible layer settings.

Tested with simulated AI Task replies. Live Gemini compatibility still needs confirmation.

## 2.1.0-beta.1

This is a public test build. Install it through HACS on a test instance or back up your dashboard first. Installing it replaces the Layer Card version for that Home Assistant instance.

- Open **File → AI Studio** to create, edit, enhance or diagnose a design. Compare previews and refine a proposal before applying it. [Read the AI Studio guide](https://github.com/wayj84/Scene-Smith/blob/v2.1.0-beta.1/docs/ai-studio.md).
- Decorative pictures, text and shapes now let taps reach controls underneath. Choose **Capture taps** for overlays that should block touches.
- AI Task calls were tested with simulated responses. Provider compatibility and optional reference images still need live testing. Sending a reference saves it in Home Assistant Media and shares it with the selected provider.

To roll back, redownload v2.0.0 in HACS and refresh the browser.

## 2.0.0

- Open Studio from the workspace toolbar. Switch between light and dark editing themes without changing your dashboard.
- Filter community designs by pack, save browser-local favourites and download individual designs. Try Stereo pulse and Room switches in Studio essentials.
- Keep component references, entity mappings and variables independent when importing multiple copies of a design.
- Let hand-written instances inherit their source shape or card without repeating it in YAML. Ignore incompatible variable bindings for layer dimensions.

See the [Studio guide](docs/studio.md) for a working example and the features developed through the 1.12–1.16 milestones.

## 1.16.0

- Add named recovery snapshots, live frame sampling and optional timeline optimisation.

## 1.15.0

- Add keyframes, a scrubber, motion triggers and interaction styles.

## 1.14.0

- Add pixel insets, edge and centre anchors, aspect ratios and adaptive grid columns.

## 1.13.0

- Add reusable linked layer instances and card-wide variables to Design studio.

## 1.12.0

- Simulate entity states, brightness and attributes in a separate read-only workspace preview.
- Search commands and card or layer settings from the View menu or with Ctrl+K / ⌘K.

## 1.11.0

- Cancel interrupted presses and pending taps when leaving the dashboard.
- Update automatic scenes on entity, screen and clock changes.
- Restart popup countdowns without leaving repeated popups open or undoing unrelated changes.
- Separate new recovery drafts by view and user. Use distinct `draft_id` values for duplicate cards.
- Search saved and starter designs by name, pack or entity type.
- Skip decorative layers when forwarding entity updates to child cards.

## 1.10.1

- Changing the canvas size (width, height, device preset, orientation, pages, or a device layout's own canvas) no
  longer moves or stretches layers: every layer keeps its place and size in px, measured from the top-left corner.
  This covers states, scenes, layers in folders and device layouts; layers arranged by a shared space stay as they are.

## 1.10.0

- Performance page: **⚡ Optimise**. Lists the fixes it can make, with ticks, and shows the score before and after.
  All ticked fixes are made as one step, so one Undo puts everything back. Each heavy layer in the list also gets a
  **Fix** button.
  - Big pictures are made smaller (to about twice the size the card shows them) and uploaded again. Looks the same.
  - Low-power mode is turned on (rest after 5 minutes without a touch) when the card has animations or videos.
  - Streams kept running while hidden are set to stop while hidden.
  - Not ticked at first, because they change the look: background blur swapped for a see-through colour, and
    cameras and streams shown as a still picture until tapped.
- Video layers (camera, stream, YouTube): new **Still picture until tapped** option. Shows the camera's snapshot
  (or the poster or YouTube thumbnail) with a play mark; a tap connects the stream.

## 1.9.4

- Picture layers: new **Crop to content on every change** switch. Each time the picture changes (for example a band
  logo that follows the playing song), its see-through edges are cut off and it is placed with Fit and Position. Works
  for pictures served by Home Assistant (entity pictures, /local) and sites that allow it; others show uncropped. The
  previous picture stays up while the next one is trimmed.
- Picture layers: **Load a new picture every N minutes**, for a fixed address whose picture changes.

## 1.9.3

- **Clicking on the canvas follows the Layers list**: a layer whose folders are open (▾) is picked by itself; a layer inside a closed folder (▸) picks that folder, the outermost closed one when folders are nested, so a drag moves the whole folder. Alt+click still cycles through everything under the pointer, and double-click goes inside a folder.
- Fixed: once a folder was selected, its box covered everything in it, so clicking a layer on the canvas picked the whole folder again even when it was open.
- Picture layers show nothing when their picture doesn't resolve: no 🖼 placeholder for an empty address, nothing for an entity value like "unknown" or "unavailable", and no broken-picture icon when the address fails to load. The picture appears as soon as it does.

## 1.9.2

- **Tools for long text** (Text tab › Paragraphs, columns and scrolling), like Photoshop's Paragraph panel:
  - Align now has **Justify** with the last line left, centred or right, and **Justify all**.
  - **Indent left**, **Indent right** and **First line** indent (negative hangs the first line out), **Space before** and **Space after** each paragraph, and **Hyphenate**.
  - **Columns** with a gap and an optional divider line.
  - **Scrolling**: text longer than its box scrolls **up and down** or **sideways** with a finger, the mouse wheel or the scroll bar. Sideways with columns lays the columns out past the box's edge. **Auto-scroll** runs it round by itself like a news ticker, at a set number of seconds per pass. It stops for people who ask for less motion.

## 1.9.1

- **Clearer tap actions**. The field at the top is now **Controls** (the entity the button works on), and the two choices are **Control a device** and **Show or hide layers**, instead of "Home Assistant action / In this card".
- **Actions work on the entity above without a target**. An action such as Play/Pause media with no target now controls the layer's entity, and the editor says so. You only need **Add target** to control something else.
- Fixed: an action's own name (like `media_player.media_play_pause`) was listed as a missing entity in Swap entities and got a ⚠ on the layer. Swapping entities also no longer changes action names.

## 1.9.0

- **Analyze card**: on a card layer's Card tab, 🔍 Analyze looks inside the Home Assistant card and lists its parts (background, icon, name, state, toggle, slider, buttons, pictures). Hover a part to outline it on the canvas. For each part: Hide, Colour, Size, Opacity, Font and font size, Nudge x/y. **Pull out** makes a part a layer of its own on the same entity (icon → button, toggle → toggle, slider → slider, name/state → live text, picture → picture) in the same place, and hides it in the card. **Split whole card** pulls out every part, leaving the card behind as the background.
- **Analyze fails safe**: if a Home Assistant update changes a card so a tweak no longer finds its part, the dashboard simply shows the card without that tweak (never an error). The editor says so and offers **Show as normal**, **Try again**, **Keep matching tweaks** or **Pull out as layers**.
- **Low-power mode** for wall tablets (View › Performance): after a set number of minutes without a touch, or when the battery is low and not charging, the card pauses its animations, videos and background blurs. A touch, click or key wakes it at once. The battery is only reported by Chromium browsers (Chrome, Edge, the Android app).
- **Offline fonts**: Google Fonts used by a card are kept in the browser (Latin letters, refreshed monthly), so text keeps its font on a tablet without internet. Works on plain http too.
- **Sections and masonry sizing**: on a Sections dashboard a tall (phone-shaped) design starts half a section wide and a wide one the full width, with rows following its shape; a fixed height asks for that many rows. Masonry dashboards get a size from the design's shape, so columns balance better.

## 1.8.0

- **Photoshop-style layer effects**, in the same effects panel as before:
  - **Bevel & Emboss styles**: Outer bevel, Inner bevel, Emboss, Pillow emboss and Stroke emboss. Technique Smooth, Chisel hard or Chisel soft; Depth; Direction up or down; Size; Soften; Angle and Altitude; Gloss contour; Highlight and Shadow each with their own blend mode, colour and opacity; optional Texture. Older bevels keep working and turn into the new kind once you pick a style.
  - **Global light**: shadows, bevels and satin can share one light angle for the whole card. Change it on any of them and they all follow.
  - **Drop and inner shadows** by Angle and Distance (instead of x/y), with Spread or Choke, Size, Contour and Noise.
  - **Outer and inner glows** with a colour or gradient fill, Softer or Precise technique, Spread or Choke, Range, Noise and Contour; inner glow from the Edge or the Center.
  - **Stroke** position (outside, inside, centre) and gradient fill. **Gradient overlay** styles Reflected and Diamond, Reverse and Scale.
  - New **Satin** and **Pattern overlay** effects.
  - **Contours**: eleven presets (linear, cone, gaussian, half round, ring, sawtooth, coves…) with a small curve preview.
  - **Make default / Reset to default** per effect type, saved in your Preferences.
- **Text Fit** (was "Shrink to fit the box"): grows or shrinks the font size, line spacing and letter spacing together to fill the box. **Wrap** on lets the lines re-flow; off keeps your lines and only scales. Optional smallest and largest size. Older "shrink" settings keep shrinking only.
- **Trim see-through edges on import**: pictures with transparent edges are cropped to their content as they are dragged in, pasted, uploaded or cut out with Remove background. Turn it off in Config › Preferences.
- **Alt+drag copies**: hold Alt and drag a layer (or a selection) to drop a copy and leave the original in place. Alt+click still picks the layer underneath, now on release.
- **Smart guides**: while dragging, distances to the nearest layers show on the canvas, and a layer snaps to an even gap between its neighbours or to a gap already used in the row or column (blue when the gaps match).
- **Shortcuts**: Ctrl+G puts the selection in a folder, Ctrl+Shift+G takes it out; Ctrl+] / Ctrl+[ move a layer up or down, add Shift to go to the top or bottom. Also in the Edit menu.
- **Find layers**: a search box above the Layers list finds layers by name, kind, entity (id or friendly name) or any setting. Enter selects every match.
- **Missing entities**: a ⚠ on a layer whose entity Home Assistant no longer has (renamed or removed). Click it, or Edit › Fix missing entities…, to pick replacements; missing ones are listed first. Swapping for the whole card now also changes card-level settings like scenes.
- **History**: Edit › History… lists every step by name (Move Lamp, Add Folder 1, Lamp: opacity…). Click one to go back to it, or forward again.
- **Draft recovery**: changes are kept in the browser as you work. If the tab closes or crashes before you save, the next time you edit the card it offers to **Restore** them.
- **Copy and paste layer style** from the right-click menu or Edit menu, now remembered across cards in this browser.
- **Picture recolour**: Hue, Saturation and Lightness on picture layers, plus a Tint colour with strength, or **Match theme colour** to follow your dashboard theme.

## 1.7.0

- **Editing on an iPad**. On a touch screen wider than a phone the workspace keeps its desktop layout with finger-sized targets: taller menu bar and buttons, bigger menu items, 44 px layer rows with larger eye, lock and clip buttons, bigger resize and rotate handles, a bigger anchor grid, and a wider side-panel edge to drag. Fields use 16 px text so Safari no longer zooms the page when you tap one.
- **Touch versions of the mouse and keyboard moves**. Double-tap a text layer to type in it. Hold a layer's row in the Layers list for its menu (Safari sends no right-click), as you already could on the canvas. The layer menu has a new **Rename**. Drag one finger on the empty canvas or the area around it to pan (two fingers and pinch still work). The status bar shows the touch gestures, and Help › Canvas tips lists them.
- **The on-screen keyboard no longer covers fields**. On an iPad or iPhone the workspace shrinks to the part of the screen above the keyboard and scrolls the field you're typing in into view.
- On a portrait iPad the side panel starts narrower (340 px) so the canvas gets more room; drag its edge to change it, as before.
- Fixed: the right-click (or hold) menu could run off the bottom of the screen. It now opens towards the side with more room and scrolls when it is still too tall.

## 1.6.0

- **Drop a picture onto a layer to replace it**. Drag a picture in from your computer, a web page or another app. A picture layer, a picture card or a control lights up with its name under the pointer. Let go and choose **Replace picture** (size, place, crop, effects and states stay), **Add as a new layer**, or Cancel. On empty canvas it adds a layer as before.
- **Pictures for control parts**. Sliders (track, filled part, handle), knobs (face, knob that turns with the value, handle), toggles (background and handle, off and on), buttons (background and icon, off and on), gauges (face, needle that turns, filled part), steppers (background, minus, plus) and choices (background, chosen option). Set them in the control's new **Pictures** section, or drag a picture onto the part on the canvas: the part under the pointer (a handle, a track…) lights up. Pictures that turn should point straight up. Handle pictures have their own size.
- **Controls keep up with slow devices**. Sliders and knobs send one value at a time and always the newest, so a speaker's volume follows the drag instead of catching up for seconds afterwards. Switches, buttons and choices show the tap at once and send on/off outright (not toggle), so quick taps can't cancel out or queue up. The new value stays shown until Home Assistant reports it.
- Fixed: the Device field on entity pickers started on the current entity's device, which hid every other device's entities (like media players on a new slider). It now narrows the list only after you pick a device.
- Starter designs load from GitHub first, so a new pack shows within minutes of a release (the jsDelivr copy could lag up to 12 hours).

## 1.5.2

- **Device picker on entity links**. A 🔗 linked setting now has a Device field above Entity: pick a device and only its entities are offered. It starts on the linked entity's own device; choose "Any device" to see everything.
- **Smarter new states**. + Add state starts with the state that means "active" for the entity: playing for media players, open for covers, unlocked for locks, home for people, and so on (on for the rest).
- **Duplicate stays put**. Duplicate (Ctrl+D, ⧉, or the layer menu) puts the copy exactly on top of the original, like Photoshop. Paste still offsets a copy so you can see it.
- Fixed: the Text tab's Align didn't move lines that had their own alignment from the formatting bar. It now applies to every line.
- Fixed: In the box (top, middle, bottom) did nothing when the box hugged the text (auto height) or when lock scale was on. An auto-height box now gets room so the text can move.

## 1.5.1

- **Anchor point: ⊕ Adjust**. The anchor point now has its own mode: press ⊕ Adjust (Layer tab, beside Anchor point), then drag the target or click anywhere in the layer to put it there (it snaps to corners, edges and the middle; Ctrl to stop snapping), and press ✓ Done (or Enter) to confirm. ✕ Cancel (or Esc) puts it back where it was, Reset puts it in the middle. Outside Adjust the target only shows where the anchor is, so it can't be dragged by accident.
- Fixed: a clipping mask ignored the crop of the layer below, and after a finished crop it lined up with the shrunk box instead of the picture. It now follows the base's whole content, cut to the part that shows.

## 1.5.0

States that animate, anchor points, mask adjustments, crops that shrink the layer, folders you can move and scale as one, and locked layers that stay out of the way.

- **States** (the Layer tab's *When* section, formerly conditional overrides): name each state, then press **✎ Edit on canvas** and move, resize, turn, recolour or fade the layer. Those changes go into the state, not the layer; press ✓ Done to go back. When the state's conditions change on the dashboard the layer animates between them, and the editor plays the same animation as you switch between editing a state and the layer.
  - Each state has its own **Animate into this state** time, feel (Ease, Smooth, Slow down, Speed up, Steady, Springy, Snappy, Bouncy) and delay. The same animation takes the layer back out unless the layer has smooth changes of its own.
  - **Animation in this state**: play pulse, shake, bounce, ring… once, a few times or on a loop while the state is on.
  - New states start with a condition on the layer's entity when it has one.
- **Smooth changes** (Motion) now has a feel and a delay too, and also animates shadows, corner radius, backdrop blur, the anchor point, and the colour of shapes and text. `transition` takes `{ duration, easing, delay }` as well as milliseconds.
- **Anchor point** for rotation and scaling (Layer tab, under Rotation): a nine-point picker plus X and Y in %. Rotation, slant, perspective and loop animations (spin, pulse, wobble…) turn and scale around it. On the canvas a ⊕ target shows it in Free Transform (T), or whenever it is off-centre: drag it anywhere (it snaps to corners, edges and the middle; Ctrl to stop snapping), double-click it for the middle. Moving the anchor never moves a turned layer. Turning by the handle now pivots around the anchor, and resizing a turned layer keeps the opposite corner where it is. Stored as `origin`.
- **Folders**: a selected folder now shows a box around everything in it. Drag it to move them all; drag a handle to scale them all together (places, sizes and text sizes). Arrow keys nudge the whole folder. Double-click inside the box to pick the layer under the pointer.
- **Locked layers can't be picked on the canvas**: clicks go straight through to the layers under them, now even while the locked layer is selected, and layers inside a locked folder are locked too. Select them in the layers panel.
- **Mask adjustments** (Layer tab › Mask): move the centre of a circle, ellipse, radial fade or mask picture; size the circle, the ellipse's width and height, the radial fade and the picture; a soft edge for circles and ellipses; density, so the hidden part can show through faintly; and how a mask picture fits. On the canvas the mask shows its centre (pink diamond) and size handles to drag, and a fade in a direction shows its line, with its start and end to slide along it and a knob to turn it. Older circle and ellipse masks look the same until you adjust them.
- **Crop to content**: ✂ on a picture layer (Transform and crop, or the Crop bar on the canvas) crops away the see-through edges of the picture.
- **Finished crops shrink the layer**: leaving Crop (Done, Enter, another tool or another layer) shrinks the layer's box to what shows, so its handles, snapping, alignment and anchor point fit the visible part. Opening Crop again shows the whole picture to uncrop it. Stored as `bleed`.
- **Clipping masks keep blend modes**: a clipped layer set to multiply, screen, overlay… now mixes with the layer it is clipped to and everything under it, as in Photoshop. Clipping to a layer with its own anchor point now turns the clipped layer with it correctly.
- Fixed: a layer's *Font* and *Text size* for the cards inside it had no effect on the dashboard.

## 1.4.0

The Cold War control panel pack: five starter designs drawn as vintage hardware, in the Starter designs gallery under their own heading.

- **Climate station**: temperature and humidity gauges with needles that follow your sensors, a nixie-tube setpoint, a chicken-head knob to pick the mode, and heating and cooling lamps.
- **Lighting control board**: six bat-handle switches with amber jewel lamps and Dymo labels.
- **Perimeter annunciator**: backlit tiles that flash when a door, window, motion, smoke or leak sensor trips, a guarded arm switch (lift the red cover first), status lamps and a big siren button.
- **Presence radar**: a radar scope with a sweeping beam and a blip for everyone at home, with a contact list.
- **Power console**: an edgewise load meter, a mains voltage gauge, a nixie kWh counter and breaker switches.
- New text filter `digit(n)`: one digit of a number, counted from the right, for nixie tubes and odometers.
- Text in any Google font now uses the font's real weights: thin and bold no longer fall back to faked ones.
- Designs can name a `pack`; the gallery shows each pack under its own heading.

## 1.3.0

Drag pictures in from anywhere, and remove picture backgrounds.

- **✂ Remove background** on a picture layer's Picture tab. Three ways, with a before and after preview on a see-through checkerboard:
  - *Auto: anything*: an AI cut-out (BiRefNet lite, MIT) that suits objects, devices, furniture, logos and people. Downloads 115 MB the first time.
  - *Auto: people and pets*: a fast portrait cut-out (MODNet, Apache-2.0). Downloads 26 MB the first time.
  - *Solid colour*: takes out the colour around the edge, for plain backgrounds. Instant and works offline, with a tolerance slider and an option to keep the same colour inside the subject.
  The AI runs in your browser, so the picture never leaves it. The tool (Transformers.js) loads from cdn.jsdelivr.net and the models from huggingface.co. "Use this" uploads the cut-out as a PNG to Home Assistant and swaps it in, and Undo brings the old picture back. The last method you used is remembered.

- Drop picture files from the desktop, Explorer, Finder, Photos or any other app onto the workspace, or drag a picture straight out of a web page. Each becomes a picture layer centred where you let go, sized to fit. Several at once are added together in one undo step.
- Ctrl+V pastes a copied picture (a screenshot, a picture copied in a browser or an image editor) as a picture layer. Copied layers still paste as before. Edit › Paste reads pictures from the clipboard too, where the browser allows it.
- Drop a picture onto any picture field (picture layer, backgrounds) to upload it and fill the field.
- Pictures are uploaded to Home Assistant. WebP, AVIF, SVG, BMP and the like become PNG, and pictures over 4096 px or 10 MB are made smaller, because Home Assistant's upload takes only PNG, JPEG and GIF up to 10 MB. GIFs stay animated.
- A picture from a site that won't let other pages copy it is linked by its address instead, and the editor says so. Pictures already on your Home Assistant are linked as a path, so they work from remote access too.
- Dropping a PSD opens the Photoshop import, and a design file (.json) opens the design import.
- File › Picture can pick several pictures at once.

## 1.2.2

- Pinch to zoom in the workspace is smooth: the spot between your fingers stays under them. Zooming used a slightly different placement than drawing, so once the canvas grew taller than the screen it jumped about.
- iPhone Safari no longer zooms the whole page at the same time as the canvas.

## 1.2.1

Phone editor fixes.

- The top bar sits about 1 cm below the top of the screen (more if the notch needs it), so Done, undo and the menu are no longer under the iPhone's clock and status bar. Uses the height the browser really shows, so the bottom bar isn't hidden either.
- Menus over the canvas work again: after a long press opened the layer menu, the next tap on it was being swallowed.

## 1.2.0

A new phone editor, rebuilt from scratch. The desktop workspace is unchanged.

- The canvas fills the width of the screen and stays in view. Nothing floats over it.
- Slim top bar: ⋯ menu, undo, redo, the selected layer's name, ▶ preview, Done.
- Bottom tabs with nothing selected: Layers, Add, Card, Scenes. Layers, Add and All settings open as full-screen pages with a ‹ Canvas back button.
- Tap a layer and the bottom bar shows its quick controls: Move, Size, Style, Entity and Tap chips with a short strip each (nudge pad, width/height steppers, rotation, colour swatches, corners, opacity, entity picker, tap action), plus Copy, Forward, Back, Lock, Delete and Done.
- Drag anywhere on the canvas to move the selected layer, at half speed for precision, even over a background layer. Tap another layer to pick it; tap the pasteboard to deselect.
- Small layers zoom in when picked. Bigger touch targets on handles.
- Fix: dragging a layer while editing a Magic Move scene now saves the position to that scene, not the base design.

## 1.1.0

- **File › New**: starts the card again from a pop-up with options, like Photoshop's New Document. Pick a screen by kind of device (phone, tablet, wall panel and TV, computer, dashboard card sizes) or type a size, turn it portrait or landscape, choose how it fills the dashboard, its movement (static, scroll down, swipe across or map, with pages, snapping and page dots), a background (theme, transparent, dark, white, five gradients or any colour), the editing grid, and what to start with: blank, a starter design, ✨ Describe it, a Photoshop or Figma file, a picture or pasted YAML. Undo brings the old card back.

## Layer Card 1.0.0

Layer Card 1.0: the editor on a phone, building from a sentence or from Photoshop and Figma, and scenes that move.

**Edit on a phone**
- On a phone-size screen the workspace becomes a full-screen canvas with tabs along the bottom: **Move**, **Layers**, **Add**, **Settings** and **View**. Layers and settings slide up as a sheet (drag its bar up for the whole screen, down to close); ☰ opens every menu.
- A floating bar for the selected layer: settings, nudge pad, duplicate, bring forward, delete, deselect. The **nudge pad** moves it 1 or 10 px at a time.
- Pinch with two fingers to zoom and pan; drag the empty background with one finger to pan; tap it to deselect.
- Hold a layer for its menu, shown as a sheet at the bottom. A finger has to move a few pixels before a layer moves, so taps and holds don't nudge it.
- Bigger handles to grab on every touch screen, tablets included.

**Describe it: AI builder**
- File › **Describe it (AI builder)**, also in Starter designs: say what the card should look like and Home Assistant's AI Task designs it with your real entities, in the canvas's size. Pick a room to use only its entities, replace the card or add the design on top in a folder.
- What comes back is checked: only settings Layer Card knows, positions on the canvas, and only entities that exist; anything else is left out with a note. Undo puts the card back.

**Photoshop and Figma import**
- File › **Photoshop or Figma (PSD, SVG)**: every layer of the file becomes a layer in the same place. Photoshop groups become folders, hidden layers stay hidden, opacity and blend modes carry over, and text layers stay editable text in their font, size, colour and alignment.
- From Figma, Sketch, Illustrator or Inkscape: export an SVG; each top-level shape or group becomes a picture, and text that wasn't outlined becomes text.
- Optionally make the canvas the file's size; otherwise the file is fitted in the middle. Pictures are uploaded to Home Assistant.

**Magic Move: scenes**
- View › **Scenes (Magic Move)**: add scenes (day and night, movie mode, someone arriving) and move, resize, recolour, fade or hide layers in each. Click between scenes in the editor to watch the move.
- On the dashboard a scene shows while its conditions pass, or when a tap picks it (**In this card › Switch scene**: a scene, back to the base, or the next one round). Every layer glides to its place; layers the scene hides fade out, those it shows fade in.
- Set the time, the feel (smooth, spring, snappy…) and how far apart layers start, for a cascade.

## 0.50.3

- Dark editor panel: Home Assistant's picker fields (entity, device, icon) and its newer inputs now get a dark background too, so their text is readable whatever theme Home Assistant uses.

## 0.50.2

- Typing on the canvas: **＋ Value** and **Font** open as their own window in the middle of the screen, so they can't end up off screen. Esc closes that window first.
- Home Assistant's own entity picker (search by name, area and device) in the **Insert a value** window and in shared spaces' "When an entity is…" rows, the last two places that had a plain text box.
- Readable everywhere: drop-down lists in the editor and on the card (Choice controls) use the theme's card colours, so light text no longer lands on a white list. Home Assistant's own pickers and menus in the dark editor panel get dark surfaces to match their light text, whatever theme Home Assistant uses.
- Map style and horizontal pages: the card works out its size one frame later when the dashboard resizes, which stops a browser "ResizeObserver loop" warning.

## 0.50.1

- **Type straight on the canvas**: double-click a text layer and the text itself becomes editable, in its own font, size, colour and alignment, at the canvas zoom and rotation, with the formatting bar floating above it (bold, italic, underline, font, size, colour, alignment, ＋ Value). Esc or a click outside finishes. A new text layer starts this way with its text selected, so you just type.

## 0.50.0

A big editor overhaul, halfway to 1.0: faster to build a good-looking dashboard, and roomier to work in.

**A new workspace layout**
- A classic menu bar on the left: **File** (starter designs, import a design file, paste YAML, import a picture, export, save as my design, copy card YAML), **Edit** (undo, copy, paste, duplicate, select all, repeat for each entity, swap entities), **View** (this card's view settings, grid, rulers, navigator, conditions, fit, 100%, preview), **Config** (your preferences) and **Help** (shortcuts, guide, canvas tips).
- A status bar along the bottom: the **performance** of the card on the left (click it for the heaviest layers and how to lighten them), the card size, layer count and hints in the middle, zoom and ▶ Preview on the right.
- A **Navigator** above the layers, like Photoshop's: a thumbnail of the card with a red box for the part on screen. Drag the box to move around, use the slider to zoom. It folds away.
- The side panel breathes: the layers list has a fixed, resizable area (drag the bar under it), every row has a ⋮⋮ grab handle, double-click a name to rename it, and the add, duplicate, folder and delete buttons sit in the Layers header. A layer's settings are in tabs: its content (Text, Control, Picture…), **Layer**, **Effects**, **Actions** and **When**. With nothing selected, a short card summary shows instead.

**View and Config**
- **View settings** for this card: size and devices, background, **movement** and **performance**.
- **Movement**: pick one of four. **Static**; **Vertical scroll** (pages down, settle on whole pages, page dots); **Horizontal scroll** (pages side by side, swipe with snap, page dots, rows of pages); **Map style** (pinch, drag and zoom the card like a map: floor plans, big rooms; smallest and biggest zoom, start fitted or in the middle, double-tap to zoom or reset, spring back after a while, a mini map, ＋ － ⤢ buttons). Taps on controls still work, and pinned layers stay put on screen in every mode.
- **Config** (your own, for every card, kept with your Home Assistant user): editing (grid, rulers, units), **new layer look** (font, text colour, accent, background, corner radius, soft shadow that new text, controls, shapes and cards start with), **text styles** (Title, Heading, Body, Caption and your own) and saved styles and favourite fonts.

**Faster building**
- **Several layers selected**: changes in the settings panel go to all of them (names, places and entities stay their own). ⧉ Duplicate and Ctrl+D copy all of them. **Line up** in a row or column with an exact gap.
- **Repeat for each entity**: make one slider, button or card, then copy it for every light in a room (or the entities you pick), laid out in a row, column or grid.
- New layers don't land on top of each other, and copies are nudged down and right.
- A searchable **＋ Add** menu in groups, with your recently added kinds first.
- **Entity pickers fit the control**: a toggle lists things that switch on and off, a slider or knob things with a level, and so on. An optional **Device** picker above narrows the list to one device's entities.
- New controls guess an entity from the card's room first.
- Ctrl+A selects every layer.

**Reuse**
- **Paste YAML**: add any card's YAML as a layer, or **Deconstruct** a grid, stack or whole view (sections or masonry) into one layer per card, keeping the layout, in a new folder.
- **Save as my design**: keep the card (or the selected layers) as your own design. My designs show at the top of the starter gallery, for any card.
- **Swap entities**: point the card (or the selection) at another room in one go, or make a copy for that room. Starter designs can be filled in for a room too.
- **Import a picture** puts it on the canvas at a sensible size.

**Text**
- The Text tab has **style chips** (one click for Title, Heading, Body, Caption or your own; ＋ Save makes one), a typography grid (font with Google Fonts and favourites, weight, size, line height, letter spacing, capitals), alignment across and up and down, **shrink to fit** and padding.
- **Double-click a text layer** on the canvas to type in place, with the formatting toolbar above it.
- **Card font**: a card layer can use its own font and text size (Layer tab), passed to the card inside.

## 0.20.42

- Popups, tabs and pages without helpers: a tap action (or a button control) can now work **in this card**, showing, hiding or toggling layers and folders, scrolling to a page of a scrolling design, and putting things back after some seconds. Pick **In this card** in Tap actions.
- Richer values in text: how long ago (`| ago`), clocks and dates (`{{ now | time }}`, `| date`, `| datetime`), numbers in your language (`| number`), maths (`multiply`, `divide`, `add`, `subtract`, `abs`), other words for states (`| map`) and `| replace`. `last_changed` and `last_updated` can be shown. The text editor's value blocks have a **Show as** menu for these.
- Any Home Assistant template now works in text: expressions the card can't work out itself, and text with `{% %}` blocks, are rendered by Home Assistant and kept up to date.

## 0.20.41

- The editor uses Home Assistant's own pickers where it can: entity pickers (search by name, area and device, with icons) for controls, camera videos, light-on photos, pictures from entities, values from entities, tap actions and starter-design entities; the attribute picker for values from entities; the icon picker for controls (the emoji and icon grid is still there under "Emoji or icon grid"); and Home Assistant's action editor for tap, hold and double tap actions and buttons, with its view, action, target and data pickers. If Home Assistant hasn't loaded its pickers yet, the editor's own fields show instead.
- Keyboard and screen readers: sliders, knobs and steppers take the arrow keys (Page Up and Down move a tenth, Home and End go to the ends), toggles switch with Space or Enter, and choices, buttons and gauges are announced with their names and values. Layers with tap actions can be reached with Tab and pressed with Enter or Space. Focus shows a ring.
- Loop animations and long transitions stop when the device is set to reduce motion.
- Browser tests of the card and editor now run on every change.

## 0.20.40

- Scrolling pages: "＋ Add page" under the canvas makes the layout one screen taller ("－ Remove page" takes the last one off). Each device layout has its own page count, so a phone can scroll while the iPad stays one screen. Dashed lines mark each page. Layers stay where they are when pages are added.
- 📌 Pin to screen: a pinned layer stays put on screen while the rest of the page scrolls (inside the card), like a music bar or a header.
- ▶ Preview in the editor's top bar: try the layout in a device-sized window. Scroll, tap and use controls like on the device, with pinned layers working. Esc closes it.

## 0.20.39

- Video layers: a go2rtc stream name (like `driveway`) or rtsp link plays through the WebRTC Camera card (HACS, AlexxIT) straight into the page, not a frame. Pick how it connects: WebRTC, MSE, HLS or MJPEG (`mode`). Fit works, and the browser's own video controls stay hidden.
- Faster pages with several cameras: camera and WebRTC layers stop streaming 5 seconds after they're hidden (a visibility condition, scrolled off screen, or the browser tab in the background) and reconnect when they show. Layers hidden from the start never connect. "Keep streaming while hidden" (`keep_streaming: true`) keeps one running for instant switching.

## 0.20.38

- Controls: an "Icon only" checkbox. A button drops its words. Sliders, knobs, toggles, steppers and gauges show the icon in place of the value: on the handle, in the middle of a knob or gauge, or inside the bar. Every control except Choice can now have an icon.

## 0.20.37

- Dominant colour fill always reads the layer it's on. It finds the biggest picture the layer actually shows, including inside cards such as the media control card, and checks again every couple of seconds so it follows the song.
- Album art from other sites (Spotify and the like) can't be read by the browser, so the card reads Home Assistant's own copy (entity_picture_local) instead.
- The "Take the colour from" box is gone.

## 0.20.36

- New effect: Dominant colour fill. It fills the layer with the strongest colour of a picture, favouring vivid colours over greys, black and white, like music players tinted by the album cover. It reads the layer's own picture, background picture or entity picture (album art), or another entity or picture address you name, and follows the picture as it changes. Opacity and blend modes work as with a colour overlay.

## 0.20.35

- With an entity chosen, "Run an action or script" lists that entity's own actions first (a light: turn on, turn off, toggle…). Picking one runs it on that entity.

## 0.20.34

- "Run an action or script" (button controls and layer tap actions) now has a list of every action Home Assistant offers, your scripts first, plus a box to type one. Pick which entities it runs on, and see the data each action takes.

## 0.20.33

- YouTube that sits frozen on its first frame (iPad): the card now checks that the video's time actually moves, not just that the player says it's playing. When it's stuck, it retries muted, then lifts the video above the layers covering it with "Tap the video to start it", so one tap reaches the player. Once it plays, the video drops back behind the other layers.

## 0.20.32

- YouTube on iPad and iPhone: the card keeps calling the player until it has loaded (tablets can be slow), checks the video really started, retries muted when Safari refuses to start a video with sound, and if it still won't start (Low Power Mode, the app's web view) shows "Tap the video to start it" and lets that tap through to the player.
- When YouTube refuses a video (owner blocks embedding, error 153 and so on) the layer says so instead of staying black.

## 0.20.31

- On the dashboard nothing shows past the card's frame any more: layers, swaying folders, glows and shadows are cut off at the edge, including in "Fit the screen" mode where the frame sits inside a bigger card. The editing workspace still shows the pasteboard.
- New card option "Show layers past the edge on the dashboard" (`show_outside: true`) for the old behaviour.

## 0.20.30

- Folders can be animated: everything inside moves as one piece (a swaying cockpit carries its controls with it). The Motion section now shows in folder settings, and the folder turns, pulses or swings around the middle of what it holds.

## 0.20.29

- Animations can be tuned: loop length, sideways and up/down distance (float, bounce, shake), size at the peak (pulse), swing angle (wobble, ring), faintest opacity (breathe, blink), and glow brightness, size and colour.
- Every animation also gets a movement feel (steady, smooth, springy, ticking and more), direction (forwards, backwards, back and forth), start delay and repeat count.
- New "Custom move" animation: set your own distance, size, tilt and fade.
- Reset to default button in the Motion section.

## 0.20.28

- YouTube videos no longer restart when you edit: the player isn't reloaded by redraws, play and pause go to the player directly, and if it does have to reload (a changed setting) it carries on from the same spot.

## 0.20.27

- Videos (layers, layer backgrounds and the card background) carry on from where they were when the card is redrawn, so changes in the editor no longer restart them.

## 0.20.26

- Layers under other layers are easy to grab:
  - The selected layer can always be dragged, even where other layers cover it, so pick it in the list and move it on the canvas.
  - **Alt+click** on the canvas picks the next layer down under the pointer (keep clicking to go round).
  - **Right-click** lists every layer under the pointer, so you can pick one.
  - Locked layers let clicks pass through to the layers under them.

## 0.20.25

- Buttons get a graphical icon picker: a searchable grid of every Material Design icon (search "lamp", "fan", "door"…) and a tab of emoji, instead of typing a name.

## 0.20.24

- New controls in **+ Add**:
  - **Button:** toggles, runs a scene or script, presses a button entity, or does any action, with its own text and icon.
  - **Stepper:** − value +.
  - **Choice:** pick one of an entity's options, like modes, presets or sources.
  - **Gauge:** shows a sensor's value.
- Every control has a **Style** menu:
  - Slider: Classic, Pill, Flat, Neon or Line.
  - Knob: Arc, Ring, Dial, Segments or Neon.
  - Toggle: Switch, iOS, Square, Label, Checkbox or Neon.
  - Button: Round, Pill, Square, Glass, Neon or Flat.
  - Stepper: Pill, Buttons or Minimal.
  - Choice: Pill, Tabs, Chips or Dropdown.
  - Gauge: Bar, Ring, Speedometer or Battery.
- Wheel and steppers send one final value instead of repeating it.

## 0.20.23

- Fix: a video with no fit set showed the whole video while the editor said "Fill (crop)". Fill is now the default everywhere.
- Video settings only show where they work. Loop is for files and YouTube. Tap to play or pause and speed are for files. Sound is for files, YouTube and cameras (camera sound is new).
- Text and icon colour, automatic text colour and the readability shadow only show for card and text layers, where they do something.
- Water heaters get lowest and highest settings on controls, like thermostats.

## 0.20.22

- Every condition type Home Assistant's dashboards offer now works in visibility, overrides and play-when:
  - **Sun:** after or before sunrise or sunset, with offsets.
  - **Zone:** a person or tracker is in a zone.
  - **Template:** worked out by Home Assistant and updated live.
  - **Location:** the newer form, which picks zones by zone, area, floor or label (any zone or the active zone).

## 0.20.21

- Fix: **Device** conditions (Home Assistant's "Device" choice, such as "SpotifyPlus is playing") now work in visibility, overrides and play-when. They were treated as failing, so layers using them stayed hidden. Covers is on/off, playing, paused, open, motion and no motion, positions, numbers, modes and the rest.

## 0.20.20

- Fix: video fit (contain, cover, stretch) now works for cameras, YouTube and WebRTC pages, not only video files. Home Assistant's camera player is fitted from the inside; YouTube and stream pages are sized to cover or stretched to fill (assuming 16:9 video).

## 0.20.19

- Fix: a WebRTC / go2rtc address typed without `http://` (like `192.168.1.10:1984/stream.html?src=front`) was read as a page of Home Assistant, so Home Assistant loaded inside the layer. Such addresses now get `http://` added, and an address that would open Home Assistant itself shows a hint instead.

## 0.20.18

- The mouse wheel nudges sliders and knobs while the pointer is over them (2% a notch, or the entity's step).

## 0.20.17

- Clipping masks in the layers list, as in Photoshop: Alt+click a layer (or its ⬎ button, or right-click › Create clipping mask) to clip it to the layer below. Clipped layers are indented with ↳ and the base layer is underlined.

## 0.20.16

- Fix: sliders and knobs only move while the mouse button is held. Before, they kept following the mouse after you let go.

## 0.20.15

- **Starter designs:** a gallery of ready-made designs (room photo with status pills, music player, weather, blinds, cameras and security) with live previews using your entities. Pick one, choose your entities (suggested for you) and photos, and it fills the card or goes on top in a folder. New designs arrive from the repository's `templates/` folder without a card update.
- **Design files:** export a card to one file with its uploaded pictures and videos inside, and import it on any Home Assistant, choosing your own entities.
- **Video layers and backgrounds:** files, links, uploads to Home Assistant media, YouTube, camera entities (including RTSP cameras through Home Assistant) and WebRTC/go2rtc pages. Loop or once, sound, controls, tap to play, play only when, trim, speed, fit, poster. Green screen for videos and cameras. The card and any layer can have a video background.
- **Native controls:** slider, knob and toggle layers that change an entity directly (brightness, fan speed, cover position, volume, temperature, numbers, on/off).
- **Light-on photos:** a photo that fades in with a light's brightness, for room pictures.
- **Clipping masks:** show a layer only inside the shape, text or picture below it.
- **State animations:** glow and ring animations, and any animation can play only while conditions pass.
- **Effects:** opacity on drop shadow, inner shadow, outer and inner glow and stroke; blend modes on drop shadow, outer glow and stroke for shape, text, picture and control layers.
- Each layer section (position, transform, motion, effects, visibility, overrides) can pop out into its own window.
- Fix: removing bold, underline or strikethrough now removes it from value blocks too.

## 0.20.14

- Text editor: with nothing selected, the toolbar's bold, italic, underline, strike, font, size and colour apply to all the text.

## 0.20.13

- Gradient overlay effects use the full gradient editor: linear, radial or angle, any number of colours and stops (older from/to overlays still work).
- On-canvas gradient handles for gradient overlays (while the effect is open) and the card's background (while no layer is selected), as well as shapes and layer backgrounds.
- Angle (conic) gradients get handles too: a ring with the colours on it and a handle to turn it.
- Gradient overlays now follow the layer's real shape, so angles match the handles and CSS gradients.

## 0.20.12

- Text formatting lives in the editor's toolbar only: the separate size, weight, font, colour, across and down settings are gone (older layers keep their look). Line height stays, and letter spacing is new.
- Bold, italic, underline, strikethrough, font, size and colour now apply to value blocks in the selection too.
- Alignment applies to the whole paragraph, value blocks included.
- Value blocks are compact and show the live value, so they sit on the same line as the text around them; hover for the entity.

## 0.20.11

- Pop-out panels: **⤢** on the card settings, the layers panel or either of a layer's tabs opens it in its own window that you can drag and resize. **⤡ Pop in** puts it back. Windows follow the selected layer and remember where they were.
- The side panel can be made wider: drag its left edge.
- A card layer's **Card** tab shows Home Assistant's card editor again, right in the panel (or popped out). The big editor with a preview is still a click away.

## 0.20.10

- Text layers get a word-processor editor: bold, italic, underline, strikethrough, font, size and colour for any selected text, and alignment per line.
- Live values show as blocks in the text. **＋ Value** picks an entity, then its state or any attribute (each shown with its current value), with rounding, unit, case and a fallback. Click a block to change it.
- Font menu with popular Google Fonts, previewed in their own font, or type any Google Font name. They load from the internet.
- **</>** shows the text's source: a small, safe set of HTML tags around `{{ }}` values. Older plain text keeps working.
- Pictures can come from an entity, like album art: **◉ From entity** on every picture field. Picture and background addresses accept `{{ }}` values.

## 0.20.9

- Sliders and other controls in rotated, slanted or perspective layers (and transformed folders) now follow the new direction: drag along the slider as you see it.
- **⤒ Upload** next to every picture field (card and layer backgrounds, mask pictures, picture layers) uploads a picture from your device to Home Assistant.
- New **Picture** layer in the + Add menu, for logos, cut-outs and transparent PNGs; effects follow the picture's outline.
- New **overflow** setting for card layers: let a growing card spill out, scroll inside the layer, or clip.

## 0.20.8

- Transform whole folders: rotation, slant and perspective on a folder apply to everything inside as one piece, around the area its layers fill. Select the folder and press T (or use the folder's new Transform section) for Free Transform handles.

## 0.20.7

- Effects now follow crops and masks, as in Photoshop: a stroke, shadow or glow runs along the cropped or masked edge instead of being cut off. Folders and shared spaces are unchanged.

## 0.20.6

- Repository ready for public use: changelog, issue templates, HACS validation in CI, package metadata and a tidier README.
- Release notes now come from this changelog.

## 0.20.5

- The workspace's conditions switch also reaches Home Assistant conditional cards and per-card visibility nested inside a layer's card, at any depth (stacks included). HA's small preview follows the same switch.

## 0.20.4

- Conditions switch at the top right of the workspace canvas: on, layers follow their visibility conditions as on the dashboard; off, every layer shows for editing.

## 0.20.3

- Camera layers show a still snapshot while an editor is open, and every camera layer pauses while the card is off screen or the tab is hidden. `live_in_editor: true` keeps live video in the editor.

## 0.20.2

- Speed: the workspace re-renders at most once a second for state changes, entity lists are cached, and auto text colour no longer recomputes on every state change.

## 0.20.1

- Live preview in the card editor pop-up.
- **By entity** uses Home Assistant's own picker when it is loaded, with a close lookalike otherwise.

## 0.20.0

- Folders and shared spaces (row, column, grid or taking turns).
- Text layers with live values, and adjustment layers.
- Free Transform: skew, perspective warp and crop.
- On-canvas gradient handles and gradient colour stops.
- Tap, hold and double-tap actions on any layer.
- Device layouts: a different arrangement per screen size.
- Add cards by entity, roomy pop-ups, right-click menu and a keyboard shortcut sheet.
- Card-level picture backgrounds, background opacity and timed refresh, auto text colour, text shadow and effect blend modes.

## 0.19.0

- Quick fixes: grip-only dragging, Delete key, Alt to resize from the centre, lock scale, layer background gradients and pictures.

## 0.18.0

- Photoshop-style workspace: tools bar, zoom and pan, canvas frame with pasteboard, layers panel. Home Assistant's editor shows a clean preview and an **Edit** button.
- Shape layers: rectangle, ellipse, line, triangle, polygon, star and gradient panels.

## 0.7.0 to 0.17.0

- Scale the card as one piece with device presets, a big editing view, undo and redo.
- Settings that follow entities, corner radius, blend modes, masks, transitions and loop animations.
- Multi-select, align, distribute and groups; grid, rulers and position readout.
- Copy and paste layers, copy styles and saved styles; layer thumbnails and rotation-aware resizing.
- Examples guide, Safari fixes for SVG effects, and speed work.

## 0.2.0 to 0.6.0

- First releases: layers with position, size, rotation, opacity, backgrounds, shadows and blur; a Photoshop-style effects stack; visibility conditions and overrides; a drag-and-drop visual editor; text colour, tint and eyedropper.
