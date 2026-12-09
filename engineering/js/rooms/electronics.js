/* Room content: electronics — circuits, components, Ohm's law. */

export default {
kind: "Electrical engineering · circuits",

blurb: "The handful of relationships that explain almost every small circuit you'll build: Ohm's law, series/parallel resistors, voltage dividers, and what a capacitor actually does.",

status: "Live — Ohm's law, voltage divider, and series/parallel resistor calculators",

callout: "⚠ Working with mains (wall-outlet) voltage or anything above about 50 V is genuinely dangerous — see the <a href=\"room.html?room=safety\">Safety room</a> before you touch anything like that. Everything below assumes low-voltage battery or USB-level circuits.",

links: [
  { name: "Arduino & Raspberry Pi", desc: "Where these parts show up in a real board.", href: "room.html?room=arduino-rpi", tag: "room" },
  { name: "Reference & Conversions", desc: "Resistor color codes, wire gauge, unit converter.", href: "room.html?room=reference", tag: "room" },
  { name: "Safety", desc: "Before you plug anything in.", href: "room.html?room=safety", tag: "room" },
  { name: "All Projects", desc: "Build something with this.", href: "room.html?room=projects", tag: "room" }
]
};
