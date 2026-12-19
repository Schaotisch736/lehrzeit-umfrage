"use strict";
const URL_BASIS = "https://gqztemwwmpimrimqrfeg.supabase.co";
// Öffentlicher Schlüssel: darf nur einsenden und freigegebene Geschichten lesen.
const SCHLUESSEL = "sb_publishable_vz6q4DaBglt6HzWtri3IoQ_8gK3Onqm";
const anker = new URLSearchParams(location.hash.slice(1));
const KLASSE = anker.get("v") === "klasse"; // Fassung für Leute aus der Berufsschulklasse
const SPEICHER = "lehrzeit-umfrage" + (KLASSE ? "-klasse" : "");
const app = document.getElementById("app");

const liste = (s) => s.split("·").map((x) => x.trim()).filter(Boolean);
const ARBEIT = liste("geschraubt · gelötet · gemessen und geprüft · Fehler gesucht · Teile getauscht · Filter getauscht · Batterien aufgefüllt · Lampen getauscht · Bremsen geprüft · Weichenheizung · Signale und Störungen · Klima und Heizung · Türen repariert · unterm Zug gearbeitet · draußen am Gleis · gedreht und gefräst · Kabel gezogen · Material geholt · geputzt · Grünschnitt · Schnee geräumt · Papierkram am Computer · mit Gesellen mitgegangen · meistens zugeschaut");
const GESCHICHTE = liste("erster Tag · etwas kaputt gemacht · falsches Werkzeug · eingeschlafen · verlaufen · zu spät gekommen · Chef hat es gesehen · nass oder schmutzig geworden · Wette verloren · Streich gespielt · Missverständnis · Glück gehabt");

// vor: Vorschläge zum Antippen, text: Platzhalter im Textfeld, teilen: Geschichte kann freigegeben werden
const ICH = [
  { k: "typ", f: "Wie bist du so?", h: "Tipp an, was passt.", vor: liste("ruhig · laut · lustig · entspannt · hilfsbereit · frech · cool · verpeilt · fleißig · schüchtern · Gamer · Schlafmütze · immer hungrig · immer zu spät · immer pünktlich · immer am Handy · Tüftler · Organisator · Perfektionist · Chaot · Ruhepol · Besserwisser · diskutiert gern · Optimist · Träumer · Draufgänger · vorsichtig · Sportler · Autofan · Fußballfan · Kaffee-Junkie · Musik immer laut"), text: "Oder mit eigenen Worten" },
  { k: "spruch", f: "Was sagst du ständig?", h: "Lieblingswort, Begrüßung oder was du sagst, wenn etwas schiefgeht.", vor: liste("Servus · Bruder · Passt schon · Genau · Na geh · Chill mal · Oida · Eh klar · Keine Ahnung · Wird schon · Was ist los? · Feierabend!"), text: "Dein eigener Spruch" },
  { k: "gewohnheit", f: "Was ist typisch für dich?", h: "Gewohnheiten oder ein Running Gag.", vor: liste("schlafe überall · esse ständig · finde nie mein Werkzeug · kontrolliere alles doppelt · räume immer auf · räume nie auf · erzähle dauernd Geschichten · sage fast nichts · lache über alles · rege mich über alles auf · habe immer eine Ausrede · habe immer Snacks dabei · Kopfhörer immer drin · zocke in der Pause · filme alles · zähle die Minuten bis zur Pause · helfe allen · verliere Handschuhe · vergesse die Jause · trinke Energydrinks"), text: "Was sagen die anderen über dich?" },
  { k: "freizeit", f: "Was machst du nach der Arbeit?", vor: liste("zocken · Fitnessstudio · Fußball · Freunde treffen · Musik · kochen · Autos · Serien und Anime · lernen · Familie · basteln · schlafen"), text: "Was noch?" },
  { k: "freunde", f: "Mit wem bist du am meisten unterwegs?", vor: liste("Pausenpartner · Zock-Partner · fahren zusammen zur Arbeit · beste Freunde · streiten gern · eher allein"), text: "Schreib den oder die Namen dazu" },
  { k: "stimme", f: "Wie klingt deine Stimme?", h: "Danach suchen wir eine passende Stimme für deine Figur.", vor: liste("ruhig · laut · leise · tief · hoch · schnell · langsam · rau · freundlich · lässig · genervt · lache viel · nuschle · Dialekt · Hochdeutsch · mische Sprachen · Jugendsprache"), text: "Noch etwas dazu?" },
  { k: "figur", f: "Wie soll deine Figur aussehen?", h: "Kleidung in der Freizeit, Haare, etwas, das du immer dabei hast.", vor: liste("Kappe · Haube · Brille · Kopfhörer · Kapuze hoch · Kette · Uhr · Rucksack · Energydrink in der Hand · Handy in der Hand"), text: "Was darf nicht fehlen?" },
];
const WERKSTATT = [
  { k: "ws_arbeit", f: "Was hast du in der Lehrwerkstatt am meisten gemacht?", vor: liste("feilen · bohren · drehen · fräsen · löten · verdrahten · Schaltschrank · Pneumatik · programmieren · messen · Bericht schreiben · putzen · warten, bis Pause ist"), text: "Was noch?" },
  { k: "ws_gefuehl", f: "Wie warst du am Anfang?", vor: liste("nervös · motiviert · müde · still · gleich mit allen befreundet · komplett verloren · besser als gedacht"), text: "Wie war dein erster Tag?" },
  { k: "ws_geschichte", f: "Deine lustigste Geschichte aus der Lehrwerkstatt", vor: GESCHICHTE, teilen: true, thema: "Lehrwerkstatt" },
];
const stelle = (n, viele) => [
  { k: `p${n}_ort`, f: "Wo warst du?", text: "Ort oder Abteilung", kurz: true },
  { k: `p${n}_arbeit`, f: "Was hast du dort gemacht?", vor: ARBEIT, text: "Was noch?" },
  { k: `p${n}_leute`, f: "Wie war es dort?", vor: liste("super Team · viel gelernt · viel gelacht · stressig · langweilig · viel draußen · kalt · laut · früh aufstehen · lange Pausen"), text: "Mit wem warst du dort?" },
  { k: `p${n}_geschichte`, f: "Deine lustigste Geschichte von dort", vor: GESCHICHTE, teilen: true, thema: viele ? `${n}. Praxisstelle` : "Praxisstelle" },
];
const SCHULE = [
  { k: "bs_typ", f: "Wie warst du in der Berufsschule?", vor: liste("saß ganz hinten · saß vorne · passte auf · schlief fast ein · redete im Unterricht · half anderen · lernte am letzten Tag · stellte viele Fragen · diskutierte mit Lehrern · gut in Mathe · schlecht in Mathe · war am Laptop · kam zu spät"), text: "Was noch?" },
  { k: "bs_geschichte", f: "Deine lustigste Geschichte aus der Berufsschule", h: "Du warst dreimal dort. Nimm, was dir zuerst einfällt.", vor: GESCHICHTE, teilen: true, thema: "Berufsschule" },
];
const BRATISLAVA = [
  { k: "br_moment", f: "Was ist dir am meisten geblieben?", vor: liste("die Fahrt · das Essen · die Stadt · das Zimmer · der Abend · jemand war verschwunden · verlaufen · wenig geschlafen · viel gelacht"), text: "Erzähl kurz" },
  { k: "br_geschichte", f: "Deine lustigste Geschichte aus Bratislava", vor: GESCHICHTE, teilen: true, thema: "Bratislava" },
];
const ARBEITSPLATZ = { k: "kl_arbeit", f: "Was machst du in deiner Lehre?", vor: liste("schrauben · löten · verdrahten · messen und prüfen · Fehler suchen · Maschinen warten · programmieren · drehen und fräsen · auf Montage · in der Werkstatt · viel am Computer"), text: "Firma musst du nicht nennen" };
const KLASSE_SCHULE = [
  ...SCHULE.slice(0, 1),
  { k: "kl_gruppe", f: "Wie hast du unsere Gruppe erlebt?", h: "Sei ruhig ehrlich.", vor: liste("laut · lustig · chaotisch · hilfsbereit · immer zusammen · immer zu spät · haben dauernd gezockt · haben viel diskutiert · haben geschlafen · gute Kollegen"), text: "Wer ist dir besonders aufgefallen und warum?" },
  { k: "kl_kennen", f: "Wie habt ihr euch kennengelernt?", vor: liste("nebeneinander gesessen · in der Pause · Gruppenarbeit · beim Zocken · im Zimmer · beim Essen · durch jemand anderen"), text: "Wie war der erste Eindruck?" },
  { k: "kl_alltag", f: "Was war in der Schule typisch?", vor: liste("strenge Lehrer · lockere Lehrer · lange Tage · schwere Tests · Abschreiben · Gruppenarbeit · Handys unterm Tisch · Kantine · laute Pausen"), text: "Gab es einen Running Gag in der Klasse?" },
  { ...SCHULE[1], h: "Nimm, was dir zuerst einfällt." },
  { k: "kl_geschichte2", f: "Noch eine Geschichte mit uns", h: "Freiwillig, wenn dir noch etwas einfällt.", vor: GESCHICHTE, teilen: true, thema: "Berufsschule" },
];
const ENDE = [
  { k: "wunsch", f: "Was muss unbedingt in den Anime?", vor: liste("ein epischer Moment · ein Running Gag · eine Verfolgungsjagd · ein großer Streit · ein Happy End"), text: "Moment, Spruch oder Idee" },
  { k: "tabu", f: "Was soll auf keinen Fall vorkommen?", vor: liste("mein echter Name · peinliche Geschichten · Privates · nichts, alles ok"), text: "Das lesen nur wir, die den Anime machen" },
];

/* ---------- Zustand ---------- */
let code = anker.get("k") || "";
let s = { schritt: 0, id: crypto.randomUUID(), name: "", ja: false, anzahl: 0, bratislava: "", w: {}, hoch: [], gesendet: false };
try {
  const alt = JSON.parse(localStorage.getItem(SPEICHER) || "null");
  if (alt && alt.id) s = Object.assign(s, alt);
  if (!code) code = localStorage.getItem(SPEICHER + "-k") || "";
  else localStorage.setItem(SPEICHER + "-k", code);
} catch { /* privater Modus: dann ohne Zwischenspeichern */ }
const fotos = { person: [], orte: [] };
let fotoJa = false, laden = 0;
const merken = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(s)); } catch { /* egal */ } };
const wert = (k) => (s.w[k] ||= { an: [], text: "", teilen: false });

/* ---------- Bausteine ---------- */
function el(tag, attr = {}, ...kinder) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) {
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, "");
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kinder.filter((x) => x != null));
  return e;
}
function hak(text, an, fn) {
  const i = el("input", { type: "checkbox" });
  i.checked = an;
  i.addEventListener("change", () => fn(i.checked));
  return el("label", { class: "hak" }, i, el("span", {}, text));
}
function frage(q) {
  if (q.teilen) return geschichte(q);
  const w = wert(q.k), id = "f_" + q.k;
  const feld = q.kurz ? el("input", { type: "text", id, maxlength: 200, placeholder: q.text }) : el("textarea", { id, maxlength: 5000, placeholder: q.text });
  feld.value = w.text;
  feld.addEventListener("input", () => { w.text = feld.value; merken(); });
  const box = el("div", { class: "frage" }, el("label", { for: id }, q.f), q.h ? el("div", { class: "hinweis" }, q.h) : null);
  if (q.vor) box.append(vorschlaege(q, w));
  box.append(feld);
  return box;
}
// Eine Geschichte besteht aus Stichworten und drei kurzen Fragen.
function geschichte(q) {
  const w = wert(q.k);
  const teil = (k, f, platz, gross) => {
    const id = `f_${q.k}_${k}`;
    const feld = gross ? el("textarea", { id, maxlength: 3000, placeholder: platz }) : el("input", { type: "text", id, maxlength: 500, placeholder: platz });
    feld.value = w[k] || "";
    feld.addEventListener("input", () => { w[k] = feld.value; merken(); });
    return el("div", { class: "teil" }, el("label", { for: id }, f), feld);
  };
  return el("div", { class: "frage", role: "group", "aria-labelledby": "t_" + q.k },
    el("div", { class: "fett", id: "t_" + q.k }, q.f),
    el("div", { class: "hinweis" }, q.h || "Tipp an, worum es ging, und erzähl dann kurz."),
    vorschlaege(q, w),
    teil("text", "Was ist passiert?", "Ein bis drei Sätze reichen", true),
    teil("wer", "Wer war dabei?", "Auch Leute, die nicht mehr bei uns sind"),
    teil("ende", "Wie ging es aus?", "z. B. alle haben gelacht"),
    hak("Die anderen dürfen diese Geschichte lesen", w.teilen, (v) => { w.teilen = v; merken(); }));
}
function vorschlaege(q, w) {
  const chips = el("div", { class: "chips", role: "group", "aria-label": "Vorschläge: " + q.f });
  const chip = (v) => {
    const b = el("button", { type: "button", class: "chip", "aria-pressed": String(w.an.includes(v)) }, v);
    b.addEventListener("click", () => {
      w.an = w.an.includes(v) ? w.an.filter((x) => x !== v) : [...w.an, v];
      b.setAttribute("aria-pressed", String(w.an.includes(v)));
      merken();
    });
    return b;
  };
  const ERST = 10, rest = q.vor.slice(ERST);
  chips.append(...q.vor.slice(0, ERST).map(chip));
  if (rest.length <= 3 || rest.some((v) => w.an.includes(v))) chips.append(...rest.map(chip));
  else {
    const mehr = el("button", { type: "button", class: "mehr" }, "Mehr Vorschläge");
    mehr.addEventListener("click", () => { const neu = rest.map(chip); mehr.replaceWith(...neu); neu[0].focus(); });
    chips.append(mehr);
  }
  return chips;
}
function wahl(titel, optionen, aktuell, fn) {
  const gruppe = el("div", { class: "chips", role: "group", "aria-label": titel });
  for (const [v, t] of optionen) gruppe.append(el("button", { type: "button", class: "chip", "aria-pressed": String(aktuell === v), onclick: () => fn(v) }, t));
  return el("div", { class: "frage" }, el("div", { style: "font-weight:600" }, titel), gruppe);
}

/* ---------- Seiten ---------- */
const ALLE_SEITEN = [
  { titel: "Servus! Unsere Lehrzeit wird ein Anime.", inhalt: () => {
    const name = el("input", { type: "text", id: "name", maxlength: 60, placeholder: "Vorname oder Spitzname", autocomplete: "off" });
    name.value = s.name;
    name.addEventListener("input", () => { s.name = name.value; merken(); });
    return [
      KLASSE ? el("p", {}, "Du warst mit uns in der Berufsschule, deshalb gehörst du dazu.") : null,
      el("p", {}, "Dafür brauchen wir deine Geschichten. Tipp Vorschläge an oder schreib selbst etwas. Du kannst jede Frage auslassen, es dauert etwa 10 Minuten."),
      el("p", { class: "ehrlich" }, "Bitte antworte ehrlich. Nur mit echten Geschichten wird der Anime so, wie es wirklich war."),
      el("div", { class: "frage" }, el("label", { for: "name" }, "Wie sollst du im Anime heißen?"), name),
      hak("Ich bin einverstanden, dass ich als gezeichnete Figur vorkomme.", s.ja, (v) => { s.ja = v; merken(); }),
      el("h2", {}, "Was passiert mit deinen Antworten?"),
      el("p", {}, "Der Anime ist privat. Deine Antworten liest, wer dir den Link geschickt hat. Die KI Claude hilft beim Auswerten. Die anderen sehen nur Geschichten, die du freigibst. Willst du etwas ändern oder löschen, sag einfach Bescheid."),
    ];
  }, pruefen: () => !s.name.trim() ? "Schreib noch einen Namen oder Spitznamen hinein." : !s.ja ? "Ohne dein Einverständnis können wir dich nicht zeichnen. Setz dafür das Häkchen." : "" },
  { titel: "Über dich", inhalt: () => (KLASSE ? [...ICH, ARBEITSPLATZ] : ICH).map(frage) },
  { titel: "Lehrwerkstatt", nurLehrlinge: true, inhalt: () => [el("p", {}, "Die ersten zwei Jahre."), ...WERKSTATT.map(frage)] },
  { titel: "Praxisstellen", nurLehrlinge: true, inhalt: () => {
    const out = [wahl("Auf wie vielen warst du?", [[1, "Nur eine"], [2, "Zwei"], [3, "Drei"]], s.anzahl, (v) => { s.anzahl = v; merken(); zeigen(false); })];
    for (let n = 1; n <= s.anzahl; n++) {
      if (s.anzahl > 1) out.push(el("h2", {}, `${n}. Praxisstelle`));
      out.push(...stelle(n, s.anzahl > 1).map(frage));
    }
    return out;
  } },
  { titel: "Berufsschule", inhalt: () => (KLASSE ? KLASSE_SCHULE : SCHULE).map(frage) },
  { titel: "Bratislava", inhalt: () => [
    wahl("Warst du bei der Abschlussreise dabei?", [["ja", "Ja"], ["nein", "Nein"]], s.bratislava, (v) => { s.bratislava = v; merken(); zeigen(false); }),
    ...(s.bratislava === "ja" ? BRATISLAVA.map(frage) : []) ] },
  { titel: "Zum Schluss", inhalt: () => [
    ...ENDE.map(frage),
    el("h2", {}, "Fotos (freiwillig)"),
    fotoFeld("person", "Foto von dir", "Nur als Vorlage für deine Zeichnung. Danach wird es gelöscht."),
    fotoFeld("orte", KLASSE ? "Fotos von Schule und Bratislava" : "Fotos von Arbeit und Bratislava", KLASSE ? "Orte, Zimmer, Ausflüge" : "Orte, Werkzeug, Züge"),
    hak("Wer auf den Fotos zu sehen ist, weiß davon und ist einverstanden.", fotoJa, (v) => { fotoJa = v; }),
  ], pruefen: () => laden ? "Die Fotos werden noch vorbereitet. Versuch es gleich noch einmal." : (fotos.person.length + fotos.orte.length) && !fotoJa ? "Bestätige noch, dass alle auf den Fotos einverstanden sind." : "" },
];
const seiten = ALLE_SEITEN.filter((x) => !(KLASSE && x.nurLehrlinge));
s.schritt = Math.min(s.schritt, seiten.length - 1);

function fotoFeld(art, titel, text) {
  const bilder = el("div", { class: "bilder" });
  const max = art === "person" ? 3 : 8;
  const meldung = el("div", { class: "fehler", role: "alert" });
  const malen = () => bilder.replaceChildren(...fotos[art].map((f, i) =>
    el("button", { type: "button", "aria-label": `Foto ${i + 1} entfernen`, onclick: () => { URL.revokeObjectURL(f.url); fotos[art].splice(i, 1); malen(); } }, el("img", { src: f.url, alt: "" }), "Entfernen")));
  const i = el("input", { type: "file", accept: "image/*", multiple: true });
  i.addEventListener("change", async () => {
    meldung.textContent = "Fotos werden vorbereitet …";
    laden++;
    let problem = "";
    for (const datei of [...i.files]) {
      if (fotos[art].length >= max) { problem = `Hier gehen höchstens ${max} Fotos.`; break; }
      try { const blob = await verkleinern(datei); fotos[art].push({ blob, url: URL.createObjectURL(blob), id: crypto.randomUUID() }); }
      catch { problem = "Ein Foto konnte nicht gelesen werden. Nimm ein anderes oder einen Screenshot davon."; }
      malen();
    }
    laden--;
    meldung.textContent = problem;
    i.value = "";
  });
  malen();
  return el("div", {}, el("label", { class: "fotowahl" }, i, el("b", {}, titel), el("span", {}, text)), bilder, meldung);
}
// Neu zeichnen macht das Foto kleiner und entfernt Standort und andere Zusatzdaten.
async function verkleinern(datei) {
  const url = URL.createObjectURL(datei);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const f = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = el("canvas");
    c.width = Math.round(img.naturalWidth * f); c.height = Math.round(img.naturalHeight * f);
    const x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
    x.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((ok, nein) => c.toBlob((b) => b ? ok(b) : nein(new Error("leer")), "image/jpeg", 0.85));
  } finally { URL.revokeObjectURL(url); }
}

/* ---------- Senden ---------- */
async function rpc(name, daten) {
  const r = await fetch(`${URL_BASIS}/rest/v1/rpc/${name}`, { method: "POST", headers: { apikey: SCHLUESSEL, "Content-Type": "application/json" }, body: JSON.stringify(daten) });
  if (!r.ok) { const t = await r.text(); throw new Error(t.includes("code_ungueltig") ? "code" : "netz"); }
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
function aktiveFragen() {
  const aktiv = KLASSE ? [...ICH, ARBEITSPLATZ, ...KLASSE_SCHULE, ...ENDE] : [...ICH, ...WERKSTATT, ...SCHULE, ...ENDE];
  if (!KLASSE) for (let n = 1; n <= s.anzahl; n++) aktiv.push(...stelle(n, s.anzahl > 1));
  if (s.bratislava === "ja") aktiv.push(...BRATISLAVA);
  return aktiv;
}
function antworten() {
  const aktiv = aktiveFragen();
  const felder = {}, geschichten = [];
  for (const q of aktiv) {
    const w = s.w[q.k];
    if (!w) continue;
    const was = w.text.trim(), wer = (w.wer || "").trim(), ende = (w.ende || "").trim();
    if (!w.an.length && !was && !wer && !ende) continue;
    if (q.teilen) geschichten.push({ thema: q.thema, stichworte: w.an, teilen: w.teilen, was, wer, ende,
      text: [was, wer && "Dabei: " + wer, ende && "Ausgang: " + ende].filter(Boolean).join("\n") });
    else felder[q.k] = { frage: q.f, auswahl: w.an, text: was };
  }
  return { umfrage: KLASSE ? "berufsschule" : "lehrlinge", anzahl_praxisstellen: s.anzahl || null, bratislava: s.bratislava || null, felder, geschichten, fotos: s.hoch };
}
async function senden(status) {
  // Zuerst prüft die Datenbank den Code, dann kommen die Fotos, zuletzt die Liste der Fotos dazu.
  const abschicken = () => rpc("umfrage_absenden", { p_code: code, p_id: s.id, p_name: s.name.trim(), p_einverstanden: s.ja, p_antworten: antworten() });
  const offen = Object.entries(fotos).flatMap(([art, l]) => l.map((f) => [art, f]));
  await abschicken();
  let i = 0;
  for (const [art, f] of offen) {
    status(`Foto ${++i} von ${offen.length} wird geschickt …`);
    const pfad = `${code}/${s.id}/${art}-${f.id}.jpg`;
    if (s.hoch.includes(pfad)) continue;
    const r = await fetch(`${URL_BASIS}/storage/v1/object/fotos/${pfad}`, { method: "POST", headers: { apikey: SCHLUESSEL, "Content-Type": "image/jpeg" }, body: f.blob });
    if (!r.ok) throw new Error("foto");
    s.hoch.push(pfad); merken();
  }
  if (offen.length) await abschicken();
  fotos.person = []; fotos.orte = []; fotoJa = false;
  s.gesendet = true; merken();
}

/* ---------- Anzeige ---------- */
function zeigen(nachOben = true) {
  const y = scrollY;
  if (!/^[0-9a-f]{10}$/.test(code)) {
    app.replaceChildren(el("h1", {}, "Dieser Link ist unvollständig"), el("p", {}, "Öffne bitte genau den Link, den du bekommen hast."));
    return;
  }
  if (s.gesendet) return danke();
  const seite = seiten[s.schritt], letzte = s.schritt === seiten.length - 1;
  const fehler = el("div", { class: "fehler", role: "alert" });
  let erinnert = false;
  const weiter = el("button", { type: "button", class: "weiter" }, s.schritt === 0 ? "Los geht’s" : letzte ? "Abschicken" : "Weiter");
  const zurueck = s.schritt ? el("button", { type: "button", class: "zurueck", onclick: () => { s.schritt--; merken(); zeigen(); } }, "Zurück") : null;
  weiter.addEventListener("click", async () => {
    fehler.textContent = seite.pruefen ? seite.pruefen() : "";
    if (fehler.textContent) return;
    const duenn = [...aktiveFragen()].find((q) => q.teilen && document.getElementById("t_" + q.k) && wert(q.k).an.length && !wert(q.k).text.trim());
    if (duenn && !erinnert) {
      erinnert = true;
      fehler.textContent = `Bei „${duenn.f}“ fehlt noch, was passiert ist. Schreib einen Satz dazu oder tipp noch einmal auf „Weiter“.`;
      document.getElementById(`f_${duenn.k}_text`).focus();
      return;
    }
    if (!letzte) { s.schritt++; merken(); return zeigen(); }
    app.inert = true;
    weiter.disabled = zurueck.disabled = true;
    weiter.textContent = "Wird geschickt …";
    try { await senden((t) => { weiter.textContent = t; }); app.inert = false; zeigen(); }
    catch (e) {
      app.inert = false;
      fehler.textContent = e.message === "code" ? "Dieser Link gilt nicht mehr. Frag nach einem neuen."
        : e.message === "foto" ? "Deine Antworten sind angekommen, aber ein Foto nicht. Versuch es noch einmal oder entferne das Foto."
        : "Das hat nicht geklappt. Prüf deine Verbindung und versuch es noch einmal. Deine Antworten sind auf diesem Gerät gespeichert.";
      weiter.disabled = zurueck.disabled = false;
      weiter.textContent = "Noch einmal abschicken";
    }
  });
  const fort = el("div", { style: `width:${(s.schritt / (seiten.length - 1)) * 100}%` });
  const titel = el("h1", { tabindex: "-1" }, seite.titel);
  app.replaceChildren(
    ...(s.schritt ? [el("div", { class: "balken", role: "progressbar", "aria-label": "Fortschritt", "aria-valuemin": 0, "aria-valuemax": seiten.length - 1, "aria-valuenow": s.schritt }, fort)] : []),
    titel, ...seite.inhalt().filter(Boolean), fehler, el("div", { class: "knoepfe" }, zurueck || "", weiter));
  if (nachOben) { scrollTo(0, 0); if (s.schritt) titel.focus({ preventScroll: true }); } else scrollTo(0, y);
}
async function danke() {
  const box = el("div", {}, el("p", {}, "Wird geladen …"));
  app.replaceChildren(
    el("h1", { tabindex: "-1" }, `Danke, ${s.name.trim()}!`),
    el("p", {}, "Deine Antworten sind angekommen. Du kannst sie auf diesem Gerät noch ändern."),
    el("div", { class: "knoepfe" }, el("button", { type: "button", class: "zurueck", onclick: () => { s.gesendet = false; s.schritt = 1; merken(); zeigen(); } }, "Antworten ändern"),
      el("button", { type: "button", class: "zurueck", onclick: () => {
        if (!confirm("Alle deine Antworten leeren und neu anfangen?")) return;
        // Gleiche Kennung behalten: Die neue Einsendung ersetzt dann die alte.
        Object.assign(s, { schritt: 0, name: "", ja: false, anzahl: 0, bratislava: "", w: {}, gesendet: false });
        merken(); zeigen();
      } }, "Von vorne anfangen")),
    el("h2", {}, "Freigegebene Geschichten"), box);
  scrollTo(0, 0);
  try {
    const alle = await rpc("umfrage_geteilt", { p_code: code });
    box.replaceChildren(...(alle.length ? alle.map((g) => el("div", { class: "geschichte" }, el("b", {}, `${g.name}, ${g.thema}`), g.geschichte)) : [el("p", {}, "Noch hat niemand eine Geschichte freigegeben.")]));
  } catch { box.replaceChildren(el("p", {}, "Die Geschichten konnten gerade nicht geladen werden. Lade die Seite später neu.")); }
}
zeigen();
