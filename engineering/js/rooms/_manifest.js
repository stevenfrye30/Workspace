/* Room registry for Engineering Lab — same pattern as Science Lab's
   js/rooms/_manifest.js (MANIFEST + ALIAS + HOME, derived display fields),
   reused rather than modified. No hubs here: seven flat topic rooms is a
   foundation, not an encyclopedia, so there is nothing yet worth nesting. */

export const HUB_PREFIX = {};

export const MANIFEST = {
  "electronics": {
    name: "Electrical & Electronics", glyph: "⚡", color: "#4b93d0",
    widgets: [{ path: "./widgets/circuits.js", opts: { tabs: ["ohm", "divider", "seriesparallel"] } }],
    home: { pos: 1, sub: "Circuits, components, Ohm's law" }
  },
  "arduino-rpi": {
    name: "Arduino & Raspberry Pi", glyph: "🤖", color: "#5fae7a",
    widgets: [{ path: "./widgets/circuits.js", opts: { tabs: ["led"] } }],
    home: { pos: 2, sub: "Microcontrollers & single-board computers" }
  },
  "mechanical": {
    name: "Mechanical & Materials", glyph: "⚙", color: "#c9893a",
    home: { pos: 3, sub: "Stress, torque, gears, fasteners" }
  },
  "cad-3dprinting": {
    name: "CAD & 3D Printing", glyph: "🖨", color: "#9b7fd0",
    home: { pos: 4, sub: "Design, slicing, materials" }
  },
  "safety": {
    name: "Safety", glyph: "⚠", color: "#d06b5f",
    home: { pos: 5, center: true, sub: "Read this before you build" }
  },
  "reference": {
    name: "Reference & Conversions", glyph: "📐", color: "#5f9ea0",
    widgets: ["./widgets/unit-convert.js"],
    home: { pos: 6, sub: "Units, wire gauge, fasteners, symbols" }
  },
  "projects": {
    name: "Projects", glyph: "🛠", color: "#d4a24c",
    home: { pos: 7, sub: "Starter builds — what each one needs" }
  }
};

export const ALIAS = {};

/* HOME derivation is identical to Science Lab's — kept so adding a room
   with a `home` entry is still all it takes to put it on the board. */
export const HOME = Object.keys(MANIFEST)
  .filter(function (k) { return MANIFEST[k].home; })
  .sort(function (a, b) { return MANIFEST[a].home.pos - MANIFEST[b].home.pos; });
