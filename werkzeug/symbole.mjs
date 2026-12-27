// Baut symbole.js aus den offenen Bildern "Fluent Emoji Flat" (Microsoft, MIT-Lizenz).
// Aufruf: node werkzeug/symbole.mjs <Ordner von @iconify-json/fluent-emoji-flat>   (nur nötig, wenn Bilder dazukommen)
import { readFileSync, writeFileSync } from "node:fs";
const D = JSON.parse(readFileSync(process.argv[2] + "/icons.json", "utf8"));
// Zeichen: [Name, Gesicht x, y, Größe, "h" = helles Gesicht]. Ohne Zahlen: kein Gesicht
const L = {
  "🍓": ["strawberry", 16, 17, .52], "🍋": ["lemon", 18, 18, .55], "🍇": ["grapes", 19, 18, .46, "h"], "🍊": ["tangerine", 16, 19, .58], "🍉": ["watermelon", 17, 14, .46], "🥝": ["kiwi-fruit", 14.5, 16, .5],
  "🍭": ["lollipop", 13, 13, .5], "🥮": ["moon-cake", 16, 17, .55], "🍮": ["custard", 16, 17, .5], "🍯": ["honey-pot", 16, 20, .55], "🥐": ["croissant", 14, 13, .45], "🍩": ["doughnut", 16, 23.5, .4],
  "🐚": ["spiral-shell", 13, 16, .5], "🌷": ["tulip", 16, 11, .48], "🌻": ["sunflower", 16, 12, .42, "h"], "🍄": ["mushroom", 16, 21.5, .38], "🌵": ["cactus", 16, 16, .38], "🍀": ["four-leaf-clover", 16, 14, .5], "🌸": ["cherry-blossom", 16, 17, .46],
  "🔨": ["hammer", 11, 10, .36], "🔧": ["wrench", 17, 17, .34], "✂️": ["scissors", 16, 11, .34], "📏": ["straight-ruler", 16, 16, .42], "🔑": ["key", 20, 12, .46], "🔩": ["nut-and-bolt", 11, 11, .4],
  "🚀": ["rocket", 18, 15, .4], "🌍": ["globe-showing-europe-africa", 16, 18, .58], "⭐": ["star", 16, 17, .55], "🛸": ["flying-saucer", 17, 15, .4], "🌙": ["crescent-moon", 20, 20, .42],
  "❄️": ["snowflake", 16, 17, .42], "🧣": ["scarf", 17, 11, .42], "🧤": ["gloves", 15, 19, .46], "🎿": ["skis", 15, 14, .4], "⛱️": ["umbrella-on-ground", 15, 11, .42], "🍦": ["soft-ice-cream", 16, 13, .46], "🥥": ["coconut", 18, 18, .5], "🌴": ["palm-tree", 16, 12, .44], "🛟": ["ring-buoy", 16, 24, .38], "🐬": ["dolphin", 0, 0, 0],
  "🎃": ["jack-o-lantern"], "🍬": ["candy", 16, 16, .44], "💀": ["skull"], "🍌": ["banana", 13, 20, .42], "☕": ["hot-beverage", 14, 21, .46], "🧁": ["cupcake", 16, 22, .48], "🍪": ["cookie", 16, 17, .55], "🥨": ["pretzel", 16, 23.5, .4], "🍰": ["shortcake", 15, 19, .44], "🍵": ["teacup-without-handle", 16, 21, .46, "h"],
  "☔": ["umbrella-with-rain-drops", 16, 12, .44], "🌧️": ["cloud-with-rain", 16, 13, .5], "🌈": ["rainbow", 12, 13, .42], "👢": ["womans-boot", 13, 17, .42, "h"], "🏺": ["amphora", 16, 14, .44, "h"], "☀️": ["sun", 16, 17, .5], "🪄": ["magic-wand", 0, 0, 0], "🔮": ["crystal-ball", 16, 14, .5, "h"], "🏰": ["castle", 16, 21, .42], "👑": ["crown", 16, 20, .46],
  "🥚": ["egg", 16, 19, .55], "🌋": ["volcano", 16, 22, .46, "h"], "🍖": ["meat-on-bone", 17, 16, .46, "h"], "🌿": ["herb", 15, 16, .4], "🎄": ["christmas-tree", 16, 20, .46], "🎁": ["wrapped-gift", 16, 20, .5], "🔔": ["bell", 16, 17, .5], "🎅": ["santa-claus"], "🌽": ["ear-of-corn", 17, 13, .42], "🚜": ["tractor", 16, 16, .4],
  "🎈": ["balloon", 17, 13, .5], "🎪": ["circus-tent", 16, 18, .42], "🎠": ["carousel-horse"], "🎡": ["ferris-wheel", 16, 15, .4], "🍿": ["popcorn", 16, 20, .46], "🎟️": ["admission-tickets", 16, 16, .42],
  "🎸": ["guitar", 12, 20, .4], "🎹": ["musical-keyboard", 16, 22, .44], "🥁": ["drum", 16, 22, .44, "h"], "🎺": ["trumpet", 18, 16, .38], "🎻": ["violin", 13, 19, .4, "h"], "🎤": ["microphone", 20, 11, .42, "h"],
  // Bedienung und Text
  "🦉": ["owl"], "😌": ["relieved-face"], "👣": ["footprints"], "🔒": ["locked", 16, 21, .46], "💣": ["bomb", 14, 19, .48, "h"], "💥": ["collision"], "🔥": ["fire", 16, 21, .44], "📅": ["calendar"], "🎬": ["clapper-board"], "🎀": ["ribbon"], "🎒": ["backpack"], "💡": ["light-bulb", 16, 13, .46], "🗺️": ["world-map"], "✨": ["sparkles"], "💨": ["dashing-away"], "👀": ["eyes"], "👈": ["backhand-index-pointing-left"], "👗": ["dress"], "🛋️": ["couch-and-lamp"], "📋": ["clipboard"], "📖": ["open-book"], "🏅": ["sports-medal"], "💛": ["yellow-heart"], "👧": ["girl"], "👦": ["boy"], "💖": ["sparkling-heart"], "🎯": ["bullseye"], "🎉": ["party-popper"], "✏️": ["pencil"], "🛍️": ["shopping-bags"], "💰": ["money-bag"], "🏠": ["house"], "🧩": ["puzzle-piece"], "☄️": ["comet"], "🌺": ["hibiscus"], "🍃": ["leaf-fluttering-in-wind"], "🦋": ["butterfly"], "💕": ["two-hearts"], "💧": ["droplet"], "💫": ["dizzy"], "🌾": ["sheaf-of-rice"], "🎵": ["musical-note"], "🎶": ["musical-notes"], "💜": ["purple-heart"], "🌼": ["blossom"], "💗": ["growing-heart"], "🐟": ["fish"],
};
// Grelle Farben etwas weicher und wärmer, damit alles zusammenpasst
const weich = t => t.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (_, x) => {
  if (x.length === 3) x = [...x].map(z => z + z).join("");
  const c = [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)), dunkel = (c[0] * .3 + c[1] * .59 + c[2] * .11) < 95, w = dunkel ? .3 : .2;
  return "#" + c.map((z, i) => Math.round(z * (1 - w) + [255, 236, 214][i] * w).toString(16).padStart(2, "0")).join("");
});
const o = {};
for (const [e, [name, x, y, s, hell]] of Object.entries(L)) {
  const b = D.icons[name]?.body; if (!b) throw new Error("fehlt: " + name);
  const id = "q" + Object.keys(o).length + "_";
  let t = (/^musical-note/.test(name) ? b.replace(/fill="#[^"]*"/g, 'fill="#f0719b"') : weich(b)).replace(/\bid="([^"]+)"/g, (_, i) => `id="${id}${i}"`).replace(/url\(#([^)]+)\)/g, (_, i) => `url(#${id}${i})`);
  o[e] = s ? [t, x, y, s, hell ? 1 : 0] : [t];
}
const LIZENZ = `Die Bilder stammen aus "Fluent Emoji" (https://github.com/microsoft/fluentui-emoji), Farben, Linie und Gesichter von uns.
MIT License. Copyright (c) Microsoft Corporation.
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;
writeFileSync("symbole.js", `/* Erzeugt von werkzeug/symbole.mjs, nicht von Hand ändern.\n${LIZENZ} */\nconst SYMBOLE = {\n${Object.entries(o).map(([k, v]) => JSON.stringify(k) + ":" + JSON.stringify(v)).join(",\n")}\n};\n`);
console.log(Object.keys(o).length, "Bilder");
