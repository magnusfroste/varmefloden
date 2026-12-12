# Värmeflödet – vart tar värmen vägen?

Vart tar värmen vägen? Tryck på bilden som visar hur värmen rör sig, vilka material som leder värme och vilka som isolerar. Tre nivåer, 15 uppgifter, förklarande röst.

![Värmeflödet – vart tar värmen vägen?](public/kort.png)

**Spela:** https://varmefloden.skolappar.org · **På Skolappar:** [skolappar.org/app/varmefloden](https://www.skolappar.org/app/varmefloden) · öppen källkod (MIT)

## Om appen

Värmeflödet tränar det centrala innehållet i fysik för åk 4–6: energiflöden mellan föremål med olika temperatur, och hur värmeledande och isolerande material påverkar dem.

Nivå 1 – Vart går värmen? Ett varmt och ett kallt föremål visas, och barnet väljer den pil som stämmer: värmen går från det varma till det kalla. Nivå 2 – Leder eller isolerar? Metall, trä, plast, ull, glas och luft jämförs, och barnet väljer det material som leder respektive isolerar bäst. Nivå 3 – Välj rätt sak: termos, stekpanneskaft, vinterjacka, fönster och underlägg till en het gryta.

Varje uppgift har en fråga som sägs med förinspelad röst och skrivs ut på skärmen, tre bildkort och en kort förklaring efter rätt svar – till exempel att metall leder värme bra medan luft isolerar. Ett fel svar kostar ingen stjärna: barnet får en ny chans, och efter två fel pulserar rätt kort. Stjärnan delas ut när svaret är rätt på första försöket, och en runda på 15 uppgifter tar ungefär fem minuter.

Allt ritas i koden, inga bildfiler eller externa resurser. Inga konton, ingen reklam, inga länkar ut, inga uppgifter om barn. Fungerar med ljudet avstängt.

## Läroplanen

Värmeflödet följer Lgr22 och tränar det här centrala innehållet:

- **Fysik, åk 4–6 – Fysiken i naturen och samhället:** Energiflöden mellan föremål som har olika temperatur. Hur man kan påverka energiflödena med hjälp av olika värmeledande och isolerande material. (FY.4-6.1.4)

## Om Skolappar

Värmeflödet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Värmeflödet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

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
