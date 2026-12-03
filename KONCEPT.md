# KONCEPT – Materiallabbet

Katalog-idé/nisch: **Kemi × 7–9, KE.7-9.1.7 "Utveckling av produkter och material"** –
hade 0 av 196 katalograder (admin-ytan 2026-12-03). Grannarna täcker 1.1 (grundämnen,
reaktioner), 1.2 (analys), 1.3 (vatten), 1.4/1.8 (luft, kemikalier), 1.5 (kolet), 1.6
(näringsämnen) och 1.6/1.8 i 4–6 – men själva materialvalet, allt man tänker på när en
produkt utvecklas, fanns ingen vare sig i vår katalog eller hos PappasAppar.

## 1. Koncept
- **Mål (en sak per app):** ett material väljs efter produktens krav – egenskaper är mätbara,
  och produkten lyckas bara om alla krav uppfylls.
- **Målgrupp/årskurs:** 12–15 år (åk 7–9), kemi. Läsvana finns, men frågan läses också upp.
- **Kärnmekanik (touch först):** två tryck – tryck ett material på hyllan (provbottnen till
  vänster ersätts av det valda materialets yta i canvas, och mätarna fylls), tryck sedan
  **Välj**. En knapp per rad, aldrig i samma rad som hyllan.
- **5-minuterssession:** 3 nivåer × 5 uppdrag = 15 val.
- **Belöning barnet kan berätta om:** 15 stjärnor och materialexperimenter som gick hem
  ("visste du att litium är ljusare än blymen har mycket energi").
- **Vad barnet tränar:** att välja material ur egenskaper (lätt, stark, tål värme, leder el,
  isolerar, tål vatten, tål nötning, genomskinlig, energi per kilo, pris) och att träd-
  val alltid kompromissar – nivå 1 har ett krav, nivå 2 två, nivå 3 tre.
- **1 Lgr22-punkt:** KE.7-9.1.7 – ordagrant: ”Utveckling av produkter och material, till
  exempel läkemedel, funktionskläder och batterier.”
- **Varför det funkar på iPad:** fyra stora hyllkort (minst 60 px), mätare som syns direkt
  vid tryck, ingen scroll i någon storlek, ingen tid.

## 2. Testplan (mätbara krav)
1. `node verify.cjs` = 0 fel: 15 uppdrag, **exakt ett** material per hylla som klarar alla
   krav (entydigt svar), kravens antal per nivå 1/2/3, rösttäckning 55/55, inget
   `speechSynthesis`, ordagrant Lgr22-citat i `index.html`, kodsnuttens fem händelser.
2. 0 px overflow (både axlar) i 1024×768, 768×1024, 390×844, 1440×900 – **ef**
   startskärmen stängts.
3. Alla synliga kontroller ≥ 44 px i höjd och bredd, mätt med `getBoundingClientRect()`.
4. Hela rundan spelad till "Alla nivåer är klara! Du kan välja material!"; felvägen prövad
   (fel 1 = ledtråd, fel 2 = pulserande rätt kort, ingen stjärnförlust).
5. Minst ett val på **driftsatt URL** med riktiga `Input.dispatchTouchEvent` (touch, inte
   klick): materialet väljs, mätaren fylls, Välj rättar, stjärnan räknas.
6. Minst 1 faktisk mp3-request (`performance.getEntriesByType('resource')` på `\.mp3`).
7. Kottens hörn (80×80) tomt i startläge, spelläge och slutskärm – hud och spellayout har
   `padding-left: 92px`, canvasen börjar först på 92 px.
8. Kortbild 1200×900 = skärmdump från ett spelmoment (nivå 3, materialvalt med mätare).

## 3. Validering med andra agenten
**Kunde inte köras i denna omgång:** miljön för den här schemalagda körningen har inget
`delegate_task`-verktyg (sökt – finns inte bland de 267 verktygen). Koncept och testplan
ligger ovan för manuell granskning; nästa omgång som har verktyget ska köra go/no-go enligt
stegen i instruktionen.

## 4. Faktabackning (per material, i `public/data.js`)
Nationalencyklopedin (ne.se) för materialens egenskaper, Energimyndigheten för batterier
och återvinning. Varje uppdrag har en skriven förklaring som är en faktapåståendesats
("Blybatteriet är tungt men billigt och tåligt, och över 95 procent av blyet återvinns").
Mätarvärdena är kvalitativa 1–5-steg byggda på de faktiska egenskaperna och finns i samma
datastabell som `verify.cjs` kontrollerar mot svarslogiken.