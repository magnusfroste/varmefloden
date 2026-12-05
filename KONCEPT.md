# Värmeflödet – vart tar värmen vägen?

**Mål (en sak):** barnet ska kunna säga vart värmen tar vägen, och vilka material som leder värme respektive isolerar.

**Målgrupp:** åk 4–6 (9–12 år). Kemi/fysik, Lgr22 FY.4-6.1.4.

**Kärnmekanik (touch först):** frågan sägs och skrivs. Tre bildkort; barnet trycker på det kort som svarar. Nivå 1 visar ett varmt och ett kallt föremål och tre olika pilar (dit, tillbaka, ingen rörelse). Nivå 2 visar tre material/föremål och frågar vilket som leder eller isolerar. Nivå 3 är vardagliga val: termos, stekpanneskaft, jacka, fönster, underlägg.

**5-minuterssession:** 3 nivåer × 5 uppgifter = 15 uppgifter, ca 15–20 sekunder per uppgift.

**Belöning barnet kan berätta om:** en stjärna per uppgift som klarats på första försöket (max 15), och en förklaringsmening efter varje rätt svar som barnet kan upprepa: ”värmen går från det varma till det kalla”.

**Vad barnet lär:** värmens riktning (varmt → kallt), värmeledning i metall, isolering med trä, plast, ull och luft, och att välja material efter det.

**Lgr22:** FY.4-6.1.4 – ”Energiflöden mellan föremål som har olika temperatur. Hur man kan påverka energiflödena med hjälp av olika värmeledande och isolerande material.” (ordagrant ur Skolverkets kursplan, hämtad 2026-11-23)

**Varför iPad:** allt ryms på en skärm utan scroll, korten är ≥ 130 px höga med 44 px minsta träffyta, allt ritas i koden som SVG (inga bildfiler att ladda), rösten är förinspelad mp3 så den fungerar i klassrum utan talsyntes, och frågan finns även som text för den som spelar med ljudet avstängt.

## Testplan (mätbara krav)

1. Spelbart med bara fingrar: alla 15 uppgifter klaras genom att trycka på ett kort; inget drag, inget dubbeltryck.
2. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` vid 1024×768, 768×1024, 390×844 och 1440×900, mätt efter att startskärmen stängts.
3. Träffytor: varje synlig knapp ≥ 44×44 px i spelläget.
4. Svensk text i barnets nivå: korta meningar, "du", ingen förkortning.
5. Återkoppling + nytt försök: fel svar kostar ingen stjärna, ger en vänlig rad, och efter två fel pulserar rätt kort; samma uppgift kan göras om.
6. Ingen inloggning, ingen reklam, inga länkar ut, ingen tredjepartsanalys (bara kotten.js från skolappar.org).
7. Korrekt faktа: varje förklaring ska stämma med FY.4-6.1.4 och med grundläggande värmelära; inga påhittade siffror.
8. Röst: varje replik som appen säger finns som mp3 (`window.__said.filter(t => !window.__rostFinns(t))` tomt), och `grep -c speechSynthesis` = 0 i all kod.
9. Kottens hörn: inget legibelt i 80×80 px uppe till vänster på start-, spel- och slutorskärmen.

## Utfall av testningen (2026-12-05)

- Hela sessionen spelad i Chromium: 15/15 uppgifter, 15 stjärnor, slutruta "★ 15 av 15"; 52 repliker, 0 saknade mp3, 39 mp3-requester i nätverket.
- En bugg hittad och fixad: under nivåklart-fönstret kunde ett extra tryck ge en stjärna utan uppgift. `nivaKlar()` sätter nu `S.klar = true`, tömmer svarsraden och `rattSvar` skyddas mot uppgift utanför listan. Omtests: 15/15.
- Layout: 0 px overflow i alla fyra storlekar, alla knappar ≥ 44 px.
- Felväg: fel svar → "Nästan. Prova igen." (0 stjärnor), andra felet → "Titta på den bild som pulserar." och rätt kort pulserar.
- Kottens hörn: bara bakgrundscontainrar i zonen, ingen text, inget ritat.
- Kortbild: 1200×900 från nivå 1 (par med pil), nivå 2 och nivå 3 tagna som alternativ.
