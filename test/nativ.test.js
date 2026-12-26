// Prüft Werbung und Kauf gegen nachgebaute Google-Plugins
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import vm from "node:vm";

const mock = { name: "mock", setup(b) {
  b.onResolve({ filter: /^@cap/ }, a => ({ path: a.path, namespace: "m" }));
  b.onLoad({ filter: /.*/, namespace: "m" }, () => ({ contents: `module.exports = globalThis.G` }));
} };
const { outputFiles: [{ text: code }] } = await build({ entryPoints: ["src/nativ.js"], bundle: true, write: false, format: "iife", plugins: [mock],
  define: { __PRODUKT__: '"no_ads"', __VIDEO_ID__: '"v"', __TEST__: "true", __PAKETE__: '{"muenzen_200":200}' } });

async function app({ kaeufe = [], kauf, anzeige = "belohnt", laden = true, einwilligung = true, online = true, speicher = {} } = {}) {
  const hoerer = {}, log = [], z = { kaeufe, laden, playOk: true };
  const G = {
    RewardAdPluginEvents: { Rewarded: "R", Dismissed: "D", FailedToShow: "F" }, PURCHASE_TYPE: { INAPP: "inapp" },
    App: { addListener: (n, f) => { hoerer[n] = f } },
    AdMob: {
      requestConsentInfo: async () => ({ isConsentFormAvailable: true, status: "REQUIRED" }),
      showConsentForm: async () => (log.push("einwilligung"), { canRequestAds: einwilligung, privacyOptionsRequirementStatus: "REQUIRED" }),
      initialize: async () => log.push("init"),
      prepareRewardVideoAd: async () => { log.push("lade"); if (!z.laden) throw Error("no fill") },
      addListener: async (n, f) => { hoerer[n] = f; return { remove() { delete hoerer[n] } } },
      showRewardVideoAd: () => new Promise((ok, nein) => {
        if (anzeige === "fehler") return nein(Error("x"));
        if (anzeige === "belohnt") hoerer.R();
        hoerer.D(); // bei Abbruch meldet sich das Versprechen des Plugins nie
      }),
    },
    NativePurchases: {
      getPurchases: async () => { if (!z.playOk) throw Error("offline"); return { purchases: z.kaeufe } },
      getProduct: async () => ({ product: { priceString: "1,99 €" } }),
      getProducts: async () => ({ products: [{ identifier: "muenzen_200", priceString: "1,99 €" }] }),
      consumePurchase: async ({ purchaseToken: t }) => { if (z.klemmt) throw Error("offline"); z.kaeufe = z.kaeufe.filter(k => k.purchaseToken !== t); log.push("verbraucht") },
      acknowledgePurchase: async () => log.push("bestaetigt"),
      restorePurchases: async () => {},
      purchaseProduct: async () => kauf(z),
    },
  };
  const w = { G, navigator: { onLine: online }, setTimeout, clearTimeout,
    localStorage: { getItem: k => speicher[k] ?? null, setItem: (k, v) => { speicher[k] = v } } };
  w.window = w;
  vm.runInNewContext(code, w);
  await new Promise(r => setTimeout(r, 20));
  return { n: w.CozyNativ, log, z, hoerer, speicher };
}
const bezahlt = { productIdentifier: "no_ads", purchaseState: "1", isAcknowledged: true };

test("Einwilligung kommt vor dem Werbestart", async () => {
  const { log, n } = await app();
  assert.deepEqual(log, ["einwilligung", "init", "lade"]);
  assert.equal(n.preis, "1,99 €"); assert.equal(n.wahlNoetig, true);
});
test("ohne Einwilligung startet keine Werbung", async () => {
  const { log, n } = await app({ einwilligung: false });
  assert.ok(!log.includes("init")); assert.equal(await n.video(), "keins");
});
test("Video: Belohnung nur bei ganzem Video", async () => {
  assert.equal(await (await app()).n.video(), "belohnt");
  assert.equal(await (await app({ anzeige: "abbruch" })).n.video(), "abbruch");
  assert.equal(await (await app({ anzeige: "fehler" })).n.video(), "keins");
  assert.equal(await (await app({ laden: false })).n.video(), "keins");
  assert.equal(await (await app({ online: false })).n.video(), "offline");
});
test("zwei Videos nacheinander", async () => {
  const { n } = await app(); assert.equal(await n.video(), "belohnt"); assert.equal(await n.video(), "belohnt");
});
test("Kauf schaltet werbefrei", async () => {
  const { n, speicher } = await app({ kauf: z => (z.kaeufe = [bezahlt], bezahlt) });
  assert.equal(await n.kaufe(), "gekauft"); assert.equal(n.werbefrei, true); assert.equal(speicher.werbefrei, "1");
});
test("Abbruch, offene Zahlung und falsches Produkt schalten nichts frei", async () => {
  const a = await app({ kauf: () => { throw Object.assign(Error("x"), { code: "USER_CANCELED" }) } });
  assert.equal(await a.n.kaufe(), "abgebrochen"); assert.equal(a.n.werbefrei, false);
  const offen = { ...bezahlt, purchaseState: "2" };
  const b = await app({ kauf: z => (z.kaeufe = [offen], offen) });
  assert.equal(await b.n.kaufe(), "offen"); assert.equal(b.n.werbefrei, false);
  const c = await app({ kaeufe: [{ ...bezahlt, productIdentifier: "anderes" }] }); assert.equal(c.n.werbefrei, false);
});
test("unbestätigter Kauf wird bestätigt, sonst erstattet Google nach 3 Tagen", async () => {
  const { log, n } = await app({ kaeufe: [{ ...bezahlt, isAcknowledged: false }] });
  assert.ok(log.includes("bestaetigt")); assert.equal(n.werbefrei, true);
  assert.ok(!log.includes("init"), "Käufer bekommen keine Werbung geladen");
});
test("gefälschter Speicher wird von Google Play überstimmt, offline bleibt ein Kauf", async () => {
  const { n, hoerer, z } = await app({ speicher: { werbefrei: "1" } }); assert.equal(n.werbefrei, false);
  z.kaeufe = [bezahlt]; hoerer.resume(); await new Promise(r => setTimeout(r, 5)); assert.equal(n.werbefrei, true);
  z.playOk = false; hoerer.resume(); await new Promise(r => setTimeout(r, 5)); assert.equal(n.werbefrei, true);
  z.playOk = true; z.kaeufe = []; hoerer.resume(); await new Promise(r => setTimeout(r, 5)); assert.equal(n.werbefrei, false, "Erstattung");
});

const paket = { productIdentifier: "muenzen_200", purchaseState: "1", isAcknowledged: false, purchaseToken: "t1" };
const kurz = () => new Promise(r => setTimeout(r, 10));
test("Münzpaket: genau einmal gutgeschrieben, danach wieder kaufbar", async () => {
  let konto = 0, nr = 0;
  const { n, z, hoerer } = await app({ kauf: z => { const k = { ...paket, purchaseToken: "t" + nr++ }; z.kaeufe.push(k); return k } });
  assert.equal(n.preise.muenzen_200, "1,99 €"); n.beiMuenzen(x => { konto += x });
  assert.equal(await n.kaufeMuenzen("muenzen_200"), "gekauft"); assert.equal(konto, 200); assert.equal(z.kaeufe.length, 0);
  assert.equal(await n.kaufeMuenzen("muenzen_200"), "gekauft"); assert.equal(konto, 400);
  hoerer.resume(); await kurz(); assert.equal(konto, 400); assert.equal(await n.kaufeMuenzen("gibtsnicht"), "kauffehler");
});
test("Münzpaket: Absturz vor oder nach der Gutschrift verliert und verdoppelt nichts", async () => {
  let konto = 0; const a = await app({ kaeufe: [paket] }); // bezahlt, aber die App war weg
  a.z.klemmt = true; a.n.beiMuenzen(x => { konto += x }); await kurz(); assert.equal(konto, 200);
  a.hoerer.resume(); await kurz(); assert.equal(konto, 200);
  const b = await app({ kaeufe: [paket], speicher: a.speicher }); b.n.beiMuenzen(x => { konto += x }); await kurz();
  assert.equal(konto, 200); assert.ok(b.log.includes("verbraucht"));
});
test("Münzpaket: Abbruch und offene Zahlung geben nichts, spätere Bestätigung schon", async () => {
  let konto = 0; const a = await app({ kauf: () => { throw Object.assign(Error("x"), { code: "USER_CANCELED" }) } });
  a.n.beiMuenzen(x => { konto += x }); assert.equal(await a.n.kaufeMuenzen("muenzen_200"), "abgebrochen");
  const b = await app({ kauf: z => (z.kaeufe = [{ ...paket, purchaseState: "2" }], z.kaeufe[0]) });
  b.n.beiMuenzen(x => { konto += x }); assert.equal(await b.n.kaufeMuenzen("muenzen_200"), "offen"); assert.equal(konto, 0);
  b.z.kaeufe = [paket]; b.hoerer.resume(); await kurz(); assert.equal(konto, 200);
});
