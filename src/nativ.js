// Verbindet das Spiel mit Google-Werbung (AdMob) und Google-Play-Käufen.
// Wird nur in die Android-App eingebaut, nicht in die Browser-Vorschau.
import { AdMob, RewardAdPluginEvents } from "@capacitor-community/admob";
import { NativePurchases, PURCHASE_TYPE } from "@capgo/native-purchases";
import { App } from "@capacitor/app";

const PRODUKT = __PRODUKT__, VIDEO_ID = __VIDEO_ID__, TEST = __TEST__;
const PAKETE = __PAKETE__; // { muenzen_200: 200, … }
const inapp = { productType: PURCHASE_TYPE.INAPP };
let gutschrift = null, melde = () => {}, bereit = false, geladen = null;

const lies = () => { try { return localStorage.getItem("werbefrei") === "1" } catch { return false } };
const nativ = {
  werbefrei: lies(), // nur Zwischenspeicher für offline, maßgeblich ist Google Play
  preis: null,
  preise: {}, // Münzpakete: ID -> Preis
  wahlNoetig: false,
  beiAenderung(f) { melde = f; f() },
  video, kaufe, wiederherstellen, werbewahl, kaufeMuenzen,
  beiMuenzen(f) { gutschrift = f; loeseMuenzenEin().catch(() => {}) },
};

function setze(an) {
  nativ.werbefrei = an;
  try { localStorage.setItem("werbefrei", an ? "1" : "0") } catch {}
  melde();
}

// ---------- Kauf ----------
const gueltig = k => k.productIdentifier === PRODUKT && k.purchaseState === "1"; // 1 = bezahlt, 2 = noch offen
// Fragt Google Play. Ein Fehler (z. B. offline) ändert nichts, eine Rückerstattung nimmt "No Ads" zurück.
async function pruefeKauf() {
  const { purchases } = await NativePurchases.getPurchases(inapp);
  const mein = purchases.find(gueltig);
  if (mein && mein.isAcknowledged === false) await NativePurchases.acknowledgePurchase({ purchaseToken: mein.purchaseToken });
  setze(!!mein);
  return !!mein;
}
async function ladePreis() {
  const { product } = await NativePurchases.getProduct({ productIdentifier: PRODUKT, ...inapp });
  nativ.preis = product?.priceString || null;
  melde();
}
async function kaufe() {
  try {
    const k = await NativePurchases.purchaseProduct({ productIdentifier: PRODUKT, quantity: 1, ...inapp });
    if (k.purchaseState === "2") return "offen";
  } catch (e) {
    // Vielleicht wurde schon früher gekauft: dann zählt, was Google Play sagt
    if (await pruefeKauf().catch(() => false)) return "gekauft";
    return /cancel/i.test(`${e?.code} ${e?.message}`) ? "abgebrochen" : "kauffehler";
  }
  return await pruefeKauf() ? "gekauft" : "kauffehler";
}
// ---------- Münzpakete ----------
const eingeloest = () => { try { return [].concat(JSON.parse(localStorage.getItem("eingeloest")) ?? []) } catch { return [] } };
// Erst gutschreiben, dann bei Google verbrauchen. Stürzt die App dazwischen ab, verhindert die Liste eine doppelte
// Gutschrift, und ein bezahltes, noch nicht gutgeschriebenes Paket wird beim nächsten Start nachgeholt.
async function loeseMuenzenEin() {
  if (!gutschrift) return 0;
  const { purchases } = await NativePurchases.getPurchases(inapp);
  let summe = 0;
  for (const k of purchases) {
    const n = Object.hasOwn(PAKETE, k.productIdentifier) && k.purchaseState === "1" && PAKETE[k.productIdentifier];
    if (!n || !k.purchaseToken) continue;
    const alt = eingeloest();
    if (!alt.includes(k.purchaseToken)) {
      gutschrift(n); summe += n;
      localStorage.setItem("eingeloest", JSON.stringify([...alt, k.purchaseToken].slice(-50)));
    }
    await NativePurchases.consumePurchase({ purchaseToken: k.purchaseToken }).catch(() => {}); // sonst beim nächsten Start
  }
  return summe;
}
async function kaufeMuenzen(id) {
  if (!Object.hasOwn(PAKETE, id)) return "kauffehler";
  let k;
  try {
    k = await NativePurchases.purchaseProduct({ productIdentifier: id, quantity: 1, isConsumable: false, autoAcknowledgePurchases: false, ...inapp });
  } catch (e) {
    if (await loeseMuenzenEin().catch(() => 0)) return "gekauft"; // ein früher bezahltes Paket hing noch fest
    return /cancel/i.test(`${e?.code} ${e?.message}`) ? "abgebrochen" : "kauffehler";
  }
  if (k.purchaseState === "2") return "offen";
  try { await loeseMuenzenEin() } catch { return "kauffehler" }
  return eingeloest().includes(k.purchaseToken) ? "gekauft" : "kauffehler";
}
async function ladePaketPreise() {
  const { products } = await NativePurchases.getProducts({ productIdentifiers: Object.keys(PAKETE), ...inapp });
  for (const p of products) nativ.preise[p.identifier] = p.priceString;
  melde();
}
async function wiederherstellen() {
  await NativePurchases.restorePurchases();
  return pruefeKauf();
}

// ---------- Werbung ----------
// Zuerst die gesetzlich nötige Einwilligung, erst danach startet Google-Werbung
async function starteWerbung() {
  if (bereit) return true;
  let info = await AdMob.requestConsentInfo();
  if (info.isConsentFormAvailable && info.status === "REQUIRED") info = await AdMob.showConsentForm();
  nativ.wahlNoetig = info.privacyOptionsRequirementStatus === "REQUIRED";
  melde();
  if (!info.canRequestAds) return false;
  await AdMob.initialize({ initializeForTesting: TEST, maxAdContentRating: "General" });
  return bereit = true;
}
function lade() {
  geladen ??= AdMob.prepareRewardVideoAd({ adId: VIDEO_ID, isTesting: TEST }).catch(e => { geladen = null; throw e });
  return geladen;
}
const spaetestens = (p, ms) => Promise.race([p, new Promise((_, nein) => setTimeout(nein, ms, new Error("zu langsam")))]);

// Ergebnis: belohnt, abbruch, offline oder keins
async function video() {
  if (!navigator.onLine) return "offline";
  try {
    if (!await starteWerbung()) return "keins";
    await spaetestens(lade(), 15000);
  } catch { return navigator.onLine ? "keins" : "offline" }
  const griffe = [];
  try {
    return await new Promise(async fertig => {
      let belohnt = false;
      const hoere = async (ereignis, f) => griffe.push(await AdMob.addListener(ereignis, f));
      await hoere(RewardAdPluginEvents.Rewarded, () => { belohnt = true });
      await hoere(RewardAdPluginEvents.Dismissed, () => fertig(belohnt ? "belohnt" : "abbruch"));
      await hoere(RewardAdPluginEvents.FailedToShow, () => fertig("keins"));
      AdMob.showRewardVideoAd().catch(() => fertig("keins"));
    });
  } finally {
    griffe.forEach(g => g.remove());
    geladen = null;
    lade().catch(() => {}); // das nächste Video schon vorladen
  }
}
async function werbewahl() { await AdMob.showPrivacyOptionsForm(); bereit = false }

// ---------- Start ----------
async function start() {
  await pruefeKauf().catch(() => {});
  ladePreis().catch(() => {});
  ladePaketPreise().catch(() => {});
  if (!nativ.werbefrei) starteWerbung().then(ok => ok && lade()).catch(() => {});
}
App.addListener("resume", () => {
  pruefeKauf().catch(() => {});
  loeseMuenzenEin().catch(() => {}); // z. B. eine erst später bestätigte Zahlung
  if (!nativ.preis) ladePreis().catch(() => {});
  if (!Object.keys(nativ.preise).length) ladePaketPreise().catch(() => {});
});
// Zurück-Taste: erst Fenster schließen, dann nach Hause, dann App in den Hintergrund
App.addListener("backButton", () => { if (!window.SnoozyZurueck?.()) App.minimizeApp() });
window.CozyNativ = nativ;
start();
