# Starter designs

Each file here is a Layer Card design file (the same format as **⤓ Export design** in the editor). The
editor's **✨ Starter designs** gallery reads `index.json` through jsDelivr, so a design added here appears
for everyone without a card update (jsDelivr can take up to 12 hours to pick up changes).

To add one:

1. Build the card, then in the editor's Card tab choose **⤓ Export design**.
2. Give it an `id`, a `description`, and labels for its `slots` (the entities people pick on import).
   Mark slots that can be left out with `"optional": true`: layers that use them are left out too.
3. For pictures people should supply themselves (a photo of their room), use an asset with a `prompt`
   instead of `data`, e.g. `"room": { "prompt": "Photo of the room" }`, and `lc-asset:room` in the config.
4. Add the file name to `index.json` and open a pull request.

Add an `author` name for gallery credit. Designs with the same `"pack"` name show together under that heading in the gallery.

The **Cold War control panel** pack (`coldwar-*.json`) is generated: its artwork is drawn in code by
`tools/coldwar/art.mjs` and laid out by `tools/coldwar/build.mjs`. To change it, edit those and run
`node tools/coldwar/fetch-fonts.mjs && node tools/coldwar/build.mjs` (needs `npm i --no-save opentype.js`).

The **Cassette player** design (`cassette-player.json`) is cut from painted artwork in `tools/cassette/art` by
`tools/cassette/build.py`, which also takes the printed words and needles off so live values can go there. To change
it, edit the script and run `python3 tools/cassette/build.py` (needs Pillow and numpy).
