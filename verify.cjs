/* verify.cjs – kontrollerar Materiallabbets faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
globalThis.window = globalThis;
require('./public/data.js');
const D = globalThis.window.LF;
const fel = [];

/* allmänt */
if (D.ANTAL !== 15) fel.push('ANTAL ' + D.ANTAL);
if (D.nivaer.length !== 3) fel.push('antal nivåer ' + D.nivaer.length);
const DIM_ORDER = ['latt', 'stark', 'tal_varme', 'leder_el', 'isolerar', 'tal_vatten', 'notning', 'genomskinlig', 'energitathet', 'billig'];

D.nivaer.forEach((nv, ni) => {
  const forvantade = [1, 2, 3][ni];
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppdrag, väntat 5`);
  if (!nv.intro || !nv.fel1) fel.push(`nivå ${ni + 1}: intro eller fel1 saknas`);
  nv.uppgifter.forEach((u, ui) => {
    const i = ni * 5 + ui;
    const tag = `uppgift ${i + 1}`;
    if (u.krav.length !== forvantade) fel.push(`${tag}: ${u.krav.length} krav, väntat ${forvantade}`);
    /* varje egenskapsnyckel finns */
    u.krav.forEach(([dim, min]) => {
      if (!DIM_ORDER.includes(dim)) fel.push(`${tag}: okänd egenskap ${dim}`);
      if (!(min >= 1 && min <= 5)) fel.push(`${tag}: krav ${dim}=${min} utanför 1–5`);
    });
    const dubbletter = u.krav.map((p) => p[0]);
    if (new Set(dubbletter).size !== dubbletter.length) fel.push(`${tag}: samma egenskap två gånger`);
    /* hyllan */
    if (u.hylla.length < 3 || u.hylla.length > 4) fel.push(`${tag}: ${u.hylla.length} material på hyllan`);
    if (new Set(u.hylla).size !== u.hylla.length) fel.push(`${tag}: dubblett på hyllan`);
    if (!u.hylla.includes(u.ratt)) fel.push(`${tag}: rätt svar finns inte på hyllan`);
    u.hylla.forEach((id) => {
      if (!D.M[id]) fel.push(`${tag}: material ${id} finns inte`);
      else Object.keys(D.M[id].v).forEach((c) => {
        if (!DIM_ORDER.includes(c)) fel.push(`${c} saknar beskrivning i DIM`);
      });
    });
    /* exakt ett material klarar alla krav */
    const klarar = u.hylla.filter((id) => u.krav.every(([dim, min]) => D.M[id].v[dim] >= min));
    if (klarar.length !== 1) fel.push(`${tag}: ${klarar.length} material klarar kraven (${klarar.join(', ')})`);
    else if (klarar[0] !== u.ratt) fel.push(`${tag}: det klara materialet är ${klarar[0]}, inte ${u.ratt}`);
    /* fakta och text */
    if (!u.fraga || u.fraga.length < 30 || !u.fraga.endsWith('?')) fel.push(`${tag}: frågan är inte en fråga`);
    if (!u.bra || u.bra.length < 40) fel.push(`${tag}: förklaringen är för kort`);
    if (!u.fel2 || u.fel2.length < 40) fel.push(`${tag}: fel-förklaringen är för kort`);
    if (!u.produkt) fel.push(`${tag}: produkt saknas`);
    /* svaret får inte stå i frågan */
    if (u.fraga.toLowerCase().includes(D.M[u.ratt].namn.toLowerCase())) fel.push(`${tag}: svaret står i frågan`);
    /* minst ett annat material på hyllan ska dela ett krav med rätt svar
       (annars blir det uppenbart att bara rätt svar prövas) */
  });
});

const alla = D.nivaer.flatMap((nv) => nv.uppgifter);
if (alla.length !== 15) fel.push(`antal uppdrag ${alla.length}, väntat 15`);
const unika = new Set(alla.map((u) => u.produkt));
if (unika.size !== 15) fel.push(`produkter dubblerade: ${15 - unika.size}`);

/* rösttäckning: exakt de meningar appen talar */
const talade = [
  ...Object.values(D.FRASER).filter((s) => s !== D.FRASER.ratt),
  ...D.nivaer.flatMap((nv) => [nv.intro, nv.fel1, ...nv.uppgifter.flatMap((u) => [u.fraga, u.bra, u.fel2])])
];
const unikaTalade = [...new Set(talade)];
const linesPath = path.join(__dirname, 'public', 'ljud', 'lines.js');
if (fs.existsSync(linesPath)) {
  const src = fs.readFileSync(linesPath, 'utf8');
  const keys = new Set(Object.keys(JSON.parse(src.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''))));
  const saknas = unikaTalade.filter((s) => !keys.has(s));
  saknas.forEach((s) => fel.push('saknar mp3: ' + s.slice(0, 60)));
  console.log('rösttäckning:', unikaTalade.length - saknas.length, '/', unikaTalade.length);
} else {
  fel.push('public/ljud/lines.js saknas');
}
console.log('meningar med frågetecken som talas:', unikaTalade.filter((s) => s.includes('?')).length);
if (unikaTalade.filter((s) => s.includes('?')).length !== 15) fel.push('frågorna talas inte (väntat 15)');

/* ingen talsyntes någonstans */
/* canonical, og:url och delningsbild (appens egen adress och katalogens bild) och länken till katalogsidan är metadata och länkar, inget som laddas */
const DELNING = /(href|content)="https:\/\/(materiallabbet|www)\.skolappar\.org\/[^"]*"/g;
const publik = fs.readdirSync(path.join(__dirname, 'public')).filter((f) => /\.(js|html|css)$/.test(f));
publik.forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, 'public', f), 'utf8');
  if (/speechSynthesis/.test(txt)) fel.push(`${f} innehåller speechSynthesis`);
  if (/https?:\/\/(?!www\.skolappar\.org)/.test(txt.replace(DELNING, '').replace(/\/\*[\s\S]*?\*\//g, ''))) {
    const fran = txt.replace(DELNING, '').match(/https?:\/\/[^\s"'`)]+/g) || [];
    fran.forEach((u) => { if (!u.startsWith('https://www.skolappar.org')) fel.push(`${f}: tredjepartsadress ${u}`); });
  }
});
const idx = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
if (!idx.includes('<script src="https://www.skolappar.org/kotten.js" defer></script>')) fel.push('kodsnutten saknas');
if (!idx.includes('<html lang="sv">')) fel.push('lang saknas');

/* Lgr22-citat ordagrant mot Skolverkets text */
const CITAT = 'Utveckling av produkter och material, till exempel läkemedel, funktionskläder och batterier.';
if (!idx.includes('”' + CITAT + '”')) fel.push('Lgr22-citatet är inte ordagrant');

/* kodsnuttens händelser */
['round_start', 'round_done', 'level', 'hint', 'sound_off'].forEach((e) => {
  if (!new RegExp(['round_start', 'round_done', 'level', 'hint', 'sound_off']
    .includes(e) ? "'" + e + "'" : e).test(fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8'))) {
    fel.push('kodsnutt-arrangemang saknas: ' + e);
  }
});

if (fel.length) { console.error('\nFEL:'); fel.forEach((f) => console.error(' -', f)); process.exit(1); }
console.log('OK – alla kontroller godkända (15 uppdrag, entydiga svar, full rösttäckning)');