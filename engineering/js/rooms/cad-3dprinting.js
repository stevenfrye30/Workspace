/* Room content: cad-3dprinting — design, slicing, materials. */

export default {
kind: "CAD · additive manufacturing",

blurb: "FDM printing builds a part one layer at a time, and almost every print problem traces back to one of three dials: temperature, speed, or first-layer adhesion. Picking the right material matters as much as the model itself.",

status: "Scaffold ready — reference cards and worked examples, no instrument yet",

callout: "⚠ A heated nozzle and bed run well above skin-burn temperature even after a print finishes cooling nearby parts look done before they are. ABS and similar materials release fumes worth ventilating for — see the <a href=\"room.html?room=safety\">Safety room</a>.",

links: [
  { name: "Mechanical & Materials", desc: "Whether the part will actually hold up.", href: "room.html?room=mechanical", tag: "room" },
  { name: "Projects", desc: "A parametric part, start to finish.", href: "room.html?room=projects", tag: "room" },
  { name: "Safety", desc: "Heat, fumes, and moving parts.", href: "room.html?room=safety", tag: "room" }
]
};
