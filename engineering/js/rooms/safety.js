/* Room content: safety — electrical and fabrication safety guidance.
   No widget. This room is cards and nothing else, on purpose — it is meant
   to be read, not calculated with. */

export default {
kind: "Read this before you build",

blurb: "General orientation, not a substitute for your tool's manual, your local electrical code, or professional judgment. When a job involves mains voltage, gas, or anything structural, the right move is often to call someone licensed rather than to DIY it.",

status: "Live — reference cards",

links: [
  { name: "Electrical & Electronics", desc: "Where the shock and ESD notes apply.", href: "room.html?room=electronics", tag: "room" },
  { name: "CAD & 3D Printing", desc: "Where the heat and fume notes apply.", href: "room.html?room=cad-3dprinting", tag: "room" },
  { name: "Mechanical & Materials", desc: "Where the tool-safety notes apply.", href: "room.html?room=mechanical", tag: "room" },
  { name: "Projects", desc: "Each one lists what it needs — check this room first.", href: "room.html?room=projects", tag: "room" }
]
};
