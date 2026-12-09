/* Room content: projects — starter builds.

   Each card names a project and what it generically needs — parts, tools,
   materials — using the same plain-language vocabulary as a Workshop
   blueprint in the private Inventory app (projects/life/inventory/). That's
   deliberate: this public room never contains your actual possessions, but
   the words line up so the connection is obvious by eye, and matching
   Blueprint entries exist privately in Inventory so it can tell you what
   you already have versus what you'd need to buy — see this room's blurb
   below and projects/life/learning/README.md. */

export default {
kind: "Hands-on builds",

blurb: "Six starter projects, each sized to be finishable, not exhaustive. \"Needs\" lists parts, tools and materials in plain language — open Inventory's Workshop blueprints (private, not published here) to check what you already have.",

status: "Live — six starter projects, matching private Workshop blueprints in Inventory",

callout: "Read the <a href=\"room.html?room=safety\">Safety room</a> for anything here involving a soldering iron, a 3D printer, or a battery.",

links: [
  { name: "Electrical & Electronics", desc: "The theory behind the circuit projects.", href: "room.html?room=electronics", tag: "room" },
  { name: "Arduino & Raspberry Pi", desc: "The theory behind the microcontroller projects.", href: "room.html?room=arduino-rpi", tag: "room" },
  { name: "CAD & 3D Printing", desc: "The theory behind the print projects.", href: "room.html?room=cad-3dprinting", tag: "room" },
  { name: "Safety", desc: "Before you pick up a tool.", href: "room.html?room=safety", tag: "room" }
]
};
