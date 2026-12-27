// Zeichnet alle Figuren und Zeichen selbst, damit sie auf jedem Handy gleich aussehen (statt der Emojis des Geräts).
// Braucht tiere.js und symbole.js
const EIGENE = {
  "🪙": `<circle cx="16" cy="16.500" r="13" fill="#f7b944"/><circle cx="16" cy="16" r="9.800" fill="#ffdc7d"/><g fill="#b9722c"><ellipse cx="16" cy="19" rx="4.600" ry="3.700"/><ellipse cx="10.500" cy="15" rx="1.700" ry="2.200"/><ellipse cx="13.800" cy="11.800" rx="1.700" ry="2.300"/><ellipse cx="18.200" cy="11.800" rx="1.700" ry="2.300"/><ellipse cx="21.500" cy="15" rx="1.700" ry="2.200"/></g>`,
  "🐾": `<g fill="#b98ad6"><path d="M16 14C21 14 26 19 26 23.500C26 27.500 22 28.500 16 27C10 28.500 6 27.500 6 23.500C6 19 11 14 16 14Z"/><ellipse cx="6" cy="13.500" rx="3" ry="3.900"/><ellipse cx="12" cy="7.500" rx="3.200" ry="4.300"/><ellipse cx="20" cy="7.500" rx="3.200" ry="4.300"/><ellipse cx="26" cy="13.500" rx="3" ry="3.900"/></g>`,
  "❓": `<path d="M16 3Q29 3 29 16T16 29T3 16T16 3Z" fill="#fff3dc"/><path d="M11.500 12.500Q12 8 16.200 8T20.500 12Q20.500 15 16.500 16.500V18.500" fill="none" stroke="#c98a5e" stroke-width="3.400" stroke-linecap="round"/><circle cx="16.500" cy="23.500" r="2.100" fill="#c98a5e"/>`,
};
// Pfeile und Zahnrad als einfache Linien in der Farbe des Knopfes
const LINIEN = {
  "↩️": `<path d="M11 6L5 12L11 18M6 12H19Q27 12 27 19T19 26H12" fill="none"/>`,
  "🔁": `<path d="M26 13A11 11 0 1 0 27 18M27 5V13H19" fill="none"/>`,
  "🔀": `<path d="M4 9H9Q13 9 16 16T23 23H28M4 23H9Q13 23 16 16T23 9H28M24 5L28 9L24 13M24 19L28 23L24 27" fill="none"/>`,
  "⚙️": `<path d="M5 8H27M5 16H27M5 24H27" fill="none"/>`,
};
const umrissVon = t => t.replace(/fill="(?!none)[^"]*"/g, `fill="${TINTE}"`).replace(/ (id|opacity)="[^"]*"/g, "").replace(/<defs>.*?<\/defs>/g, "");
const wange = `<ellipse cx="-15.500" cy="6" rx="4.200" ry="2.800" fill="#ff8f8a" opacity=".75"/><ellipse cx="15.500" cy="6" rx="4.200" ry="2.800" fill="#ff8f8a" opacity=".75"/>`;
const gesichtlein = (x, y, s, hell) => { const c = hell ? "#fff6e6" : "#5a3427"; return `<g transform="translate(${x} ${y}) scale(${s})">${wange}<ellipse cx="-9" rx="2.900" ry="4" fill="${c}"/><ellipse cx="9" rx="2.900" ry="4" fill="${c}"/>${hell ? "" : `<circle cx="-8" cy="-1.500" r="1.200" fill="#fff"/><circle cx="10" cy="-1.500" r="1.200" fill="#fff"/>`}<path d="M-4.500 5q2.200 3.400 4.500 0q2.200 3.400 4.500 0" fill="none" stroke="${c}" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></g>` };
const hatBild = z => Object.hasOwn(SYMBOLE, z) || Object.hasOwn(EIGENE, z) || Object.hasOwn(LINIEN, z);
// Jedes Bild steht nur einmal im Dokument, alle Stellen verweisen darauf. Das hält das Spielbrett flüssig
const VORRAT = document.createElementNS("http://www.w3.org/2000/svg", "svg"), vorratNr = {};
VORRAT.setAttribute("aria-hidden", "true"); VORRAT.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden"); document.body.prepend(VORRAT);
function lager(schluessel, box, inhalt) {
  if (!(schluessel in vorratNr)) { const nr = vorratNr[schluessel] = "z" + Object.keys(vorratNr).length; VORRAT.insertAdjacentHTML("beforeend", `<symbol id="${nr}" viewBox="${box}">${inhalt()}</symbol>`) }
  const [, , b, h] = box.split(" "); return `<svg class="zeichen" viewBox="0 0 ${b} ${h}" aria-hidden="true"><use href="#${vorratNr[schluessel]}" width="${b}" height="${h}"/></svg>`;
}
// gesicht = 1 zeigt das Gesicht, in kleinem Text bleibt es weg
function symbolBild(z, gesicht) {
  if (LINIEN[z]) return `<svg class="zeichen" viewBox="0 0 32 32" aria-hidden="true"><g stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${LINIEN[z]}</g></svg>`;
  const [t, x, y, s, hell] = EIGENE[z] ? [EIGENE[z]] : SYMBOLE[z];
  return lager(z + (gesicht && s ? 1 : 0), "-2 -2 36 36", () => `<g stroke="${TINTE}" stroke-width="3.400" stroke-linejoin="round">${umrissVon(t)}</g>${t}${gesicht && s ? gesichtlein(x, y, s, hell) : ""}`);
}
// Setzt eine Figur in ein Element: gezeichnetes Tier oder Bild mit Gesicht
function setzeFigur(e, z) {
  if (Object.hasOwn(TIERE, z)) e.innerHTML = lager("t" + z, "-54 -56 108 98", () => teilTier(TIERE[z])).replace("zeichen", "tierbild");
  else if (hatBild(z)) e.innerHTML = symbolBild(z, 1); else e.textContent = z;
}
// Tauscht Zeichen in Texten gegen unsere Bilder. Das gilt automatisch für alles, was neu auf den Bildschirm kommt
const ZEICHEN = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B50\u21A9]\uFE0F?/gu;
function bebildere(k) {
  if (k.nodeType === 1) { if (!/^(svg|script|style|select|textarea|input)$/i.test(k.tagName)) for (const x of [...k.childNodes]) bebildere(x); return }
  if (k.nodeType !== 3 || !k.data.trim() || !k.parentNode || k.parentNode.namespaceURI !== "http://www.w3.org/1999/xhtml" || k.parentNode.closest("select,script,style")) return;
  const teile = []; let bis = 0;
  for (const m of k.data.matchAll(ZEICHEN)) {
    const z = Object.hasOwn(TIERE, m[0]) || hatBild(m[0]) ? m[0] : ""; if (!z) continue;
    const i = document.createElement("i"); i.className = "bildchen"; if (Object.hasOwn(TIERE, z)) setzeFigur(i, z); else i.innerHTML = symbolBild(z, 0);
    teile.push(k.data.slice(bis, m.index), i); bis = m.index + m[0].length;
  }
  if (teile.length) k.replaceWith(...teile, k.data.slice(bis));
}
new MutationObserver(l => { for (const m of l) { if (m.type === "characterData") bebildere(m.target); else for (const k of m.addedNodes) if (k.isConnected) bebildere(k) } }).observe(document.body, { childList: true, subtree: true, characterData: true });
bebildere(document.body);
