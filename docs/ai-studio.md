# AI Studio

Open **File → AI Studio** in the Layer Card workspace. Set up a Home Assistant [AI Task](https://www.home-assistant.io/integrations/ai_task/) to send a request. Choose a task in the panel or use Home Assistant's default. The local checks in **Diagnose** also run without a provider.

![AI Studio comparing the current lamp colour with a proposed change](images/ai-studio.png)

## Make a change

Select a layer on the canvas first to give the assistant a target. Selection is a hint, so review all proposed changes. The assistant works on the base design. Layout overrides and linked properties may affect the result.

| Mode | Example request | Result |
| --- | --- | --- |
| Edit | “Spin Vinyl every two seconds while media_player.deck is playing.” | Updates properties on existing layers. |
| Create | “Add a media panel with a track title and volume slider.” | Groups new layers in a folder above the existing design. |
| Enhance | “Increase contrast and align the labels on the left.” | Suggests changes using the same editing tools as Edit. |
| Diagnose | “Why is my volume slider unresponsive?” | Shows local checks and can ask the provider for advice. This mode never changes the card. |

**Preview changes** makes a read-only comparison. Follow up with a request such as “Move it a little farther right.” Each refinement starts from the proposed design. **Discard** clears the proposal. **Apply changes** applies the accumulated edits together. Undo restores the previous card. Save in Home Assistant when you're finished.

The editor keeps the draft during the session. Reopening AI Studio after another change may require discarding an outdated draft. **Stop waiting** ignores late answers. The provider may still finish the request.

## What the assistant can see

The request includes canvas dimensions, a layer inventory with names, positions, text excerpts and selected properties, the selection, up to three recent requests, and up to 150 suggested entities with states, feature flags and attribute names. The room filter narrows entity suggestions. Layer names, text and earlier requests can still mention other rooms. The configured AI provider may process this information outside your home.

The assistant receives no automatic screenshot. **Reference image** lets you attach a PNG, JPEG or WebP to a request with an image-capable task. Sending the request uploads the file to Home Assistant Media and forwards its media reference to the task. The file remains in Media even if you discard the proposal. Uploads require media upload permissions. A reference guides the design and does not automatically become a layer.

## Limits

Existing images and folders stay in the card. Edits cover placement, size, colour, visibility, tap handling, selected text and control properties, and simple animations with optional state conditions. New layers can be text, shapes, controls or supported built-in cards. The assistant cannot delete layers, generate image assets or edit arbitrary YAML.

Local checks flag missing entities and parents, unavailable devices, explicitly disabled tap handling on controls and some out-of-bounds positions. They cannot determine every visual overlap or confirm that a physical device responds.
