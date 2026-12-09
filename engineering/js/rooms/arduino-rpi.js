/* Room content: arduino-rpi — microcontrollers & single-board computers. */

export default {
kind: "Embedded · microcontrollers & SBCs",

blurb: "An Arduino runs one program and talks directly to pins — simple, forgiving, and 5 V-tolerant. A Raspberry Pi boots a full OS and multitasks — more capable, but its GPIO pins are strictly 3.3 V. Mixing the two up is the single most common way to damage a Pi.",

status: "Live — LED series-resistor calculator",

callout: "⚠ Raspberry Pi GPIO pins are <b>3.3 V only</b> — connecting a 5 V signal to one can damage the board permanently. Arduino Uno pins are 5 V. Check which board you're on before wiring anything up.",

links: [
  { name: "Electrical & Electronics", desc: "Ohm's law and the parts behind every pin.", href: "room.html?room=electronics", tag: "room" },
  { name: "Reference & Conversions", desc: "Resistor color codes and the unit converter.", href: "room.html?room=reference", tag: "room" },
  { name: "Projects", desc: "LED, thermistor, and load-cell starter builds.", href: "room.html?room=projects", tag: "room" },
  { name: "Safety", desc: "ESD and battery notes before you wire up a board.", href: "room.html?room=safety", tag: "room" }
]
};
