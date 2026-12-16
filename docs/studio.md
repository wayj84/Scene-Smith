# Layer Card 2.0 Studio guide

Existing cards can keep their current YAML. Export a design before trying the new settings, especially if you plan to switch back to an older card bundle.

Open the visual editor, choose **Edit**, then **Studio** or **View → Design studio**. Use **Find** or Ctrl/Cmd+K to search commands and settings. The light and dark workspace themes are saved in this browser and leave the dashboard theme alone.

## Try it with two lights

Paste this example in a manual card. Replace the two light IDs with your own.

```yaml
type: custom:layer-card
design: { width: 400, height: 200 }
draft_id: hall-lights
variables:
  accent: "#63e3c5"
layers:
  - id: lamp
    name: Hall
    entity: light.hall
    shape: { type: ellipse, fill: "#63e3c5" }
    links: { fill: accent }
    x: 20
    y: 30
    width: 20
    height: 40
    timeline:
      trigger: entity
      entity: light.hall
      duration: 600
      frames:
        - { at: 0, scale: 1 }
        - { at: 50, scale: 1.15 }
        - { at: 100, scale: 1 }
    interactions:
      pressed: { scale: 0.95 }
      unavailable: { opacity: 0.35 }
  - name: Landing
    x: 60
    y: 30
    instance:
      source: lamp
      entities: { light.hall: light.landing }
```

1. In **Variables**, change accent. Both circles change colour. A link uses a variable name without braces. Use numbers or CSS lengths such as 12px for dimensions.
2. In **Components**, select Hall and choose **Create linked instance** to add another copy. Move it away from the original. Each copy keeps its own name, placement and entity mapping. Use a regular layer with a unique ID as the source. Folders, shared spaces and other instances cannot serve as sources.
3. Choose which properties to keep local on each instance. For example, use `local: [width, height]` inside `instance` and set both dimensions on the copy. Include `links` in the local list to give a copy independent variable bindings. Detach a copy before removing the original if you want to keep editing it independently.
4. In **Timeline**, scrub the sample to inspect the pulse. Change one light's state to replay just its animation. **Simulate** opens a read-only preview with temporary state and attribute changes. Other entities stay live. Backend templates still see real Home Assistant values.

## Layout and motion

Use **Layout** to pin a layer to an edge. This example keeps a strip 12 screen pixels from the bottom and 16 from each side. Set the strip's height on the layer.

```yaml
constraints:
  horizontal: stretch
  insetX: 16
  endX: 16
  vertical: end
  insetY: 12
```

Each axis accepts free, start, center, end or stretch. Use a numeric ratio for width divided by height. For a grid that changes column count with available space, set `share: { arrange: grid, min_cell: 140, gap: 8 }` on the container. Set min_cell to zero for balanced columns.

Timeline positions run from 0 to 100. Duration and delay are in milliseconds. Frames support x and y offsets in pixels, rotation in degrees, scale, opacity from 0 to 1, blur and colour (`color`). Pick load, tap, entity or scene as the trigger. Use `loop: true` for continuous playback. Check reduced-motion and low-power settings when diagnosing playback.

Interactions support hover, pressed, active, disabled, loading and unavailable. Each accepts scale, opacity and color. These styles change appearance only. Configure actions separately.

## Recovery and performance

**Snapshots** stores named copies in this browser for the Home Assistant user and view path. Give each card on a view a distinct `draft_id` to keep their histories separate. Restoring saves a checkpoint first. Export a design file for a portable backup, since clearing browser storage removes snapshots and favourites.

Use the performance inspector to sample frame timing on the current device. The editor and other work in the browser affect the result. Review suggested optimisations before applying them, especially the option to play a looping timeline once.

## Community designs

![Stereo pulse with two playback indicators and Room switches with four light controls](images/studio-essentials.png)

Open **Starter designs** to filter by pack, save favourites or download a design. The catalog reads the repository's main branch. Built-in and locally saved designs remain available offline. To try the new pack before publication, import [Stereo pulse](../templates/studio-pulse.json) or the [responsive grid](../templates/studio-grid.json) as a design file and map its entities in the preview.

[Contribute a design](../templates/README.md) through a GitHub pull request. Review exported files for personal entity names, private images and URLs before sharing.
