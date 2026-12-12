# Materiallabbet – produkter och material

Du är materialutvecklare: välj material efter produktens krav – lätt, stark, tål värme, leder el, tål vatten. Mätaren visar hur materialet klarar kraven, och två tryck räcker. 15 uppdrag i tre nivåer, upplästa förklaringar.

![Materiallabbet – produkter och material](public/kort.png)

**Spela:** https://materiallabbet.skolappar.org · **På Skolappar:** [skolappar.org/app/materiallabbet](https://www.skolappar.org/app/materiallabbet) · öppen källkod (MIT)

## Om appen

Materiallabbet tränar KE.7-9.1.7, utveckling av produkter och material, i kemi åk 7–9. Du är materialutvecklare: varje uppdrag är en produkt med krav – flygplansvingen ska vara lätt, elkabeln ska leda el, tandkronan ska tåla tuggning och saliv, batteriet i en elbil ska dessutom tåla motorns värme.

Hyllan visar tre eller fyra material. Tryck på ett så ritas materialets yta upp på arbetsbänken i canvasen och mätaren fylls: lätt, stark, tål värme, leder el, isolerar, tål vatten, tål nötning, genomskinlig, energi per kilo och pris. En grön bock betyder att kravet är uppfyllt, ett rött nej betyder att det inte håller. Tryck sedan på Välj.

Nivå 1 har ett krav per produkt: den lättaste, den som leder el bäst, den som isolerar. Nivå 2 har två krav samtidigt – lätt och stark, tätt och lätt – och en kompromiss där en egenskap saknas. Nivå 3 har tre krav och tvingar fram avvägningarna: billighet och återvinning gör att blybatteriet fortfarande sitter i bensinbilens startbatteri trots att litiumjon är lättare.

15 uppdrag, 15 stjärnor (stjärna bara på första försöket), cirka fem minuter. Fel kostar ingen stjärna: första felet ger en ledtråd, efter två försök pulserar rätt material och förklaringen säger varför. Uppdragen, ledträdarna och förklaringarna läses upp med förinspelad röst och står också skrivna, så appen fungerar med ljudet avstängt.

Alla ytor ritas i koden – inga foton och inga figurer från andra. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn. Källor: Nationalencyklopedin (ne.se) för materialens egenskaper, Energimyndigheten för batterier och återvinning.

## Läroplanen

Materiallabbet följer Lgr22 och tränar det här centrala innehållet:

- **Kemi, åk 7–9 – Kemin i naturen, i samhället och i människokroppen:** Utveckling av produkter och material, till exempel läkemedel, funktionskläder och batterier. (KE.7-9.1.7)

## Om Skolappar

Materiallabbet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Materiallabbet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
