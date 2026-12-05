/* data.js – Värmeflödet. Allt innehåll är literaler: frågor, svar och förklaringar
   spelas in i förväg (ljud/lines.js). Ingen text byggs vid körning. */
window.KS = {
  nivaer: [
    { nr: 1, namn: 'Vart går värmen?', intro: 'Nivå ett. Vart går värmen? Värmen går alltid från det varma till det kalla.' },
    { nr: 2, namn: 'Leder eller isolerar?', intro: 'Nivå två. Vilka material leder värme, och vilka isolerar?' },
    { nr: 3, namn: 'Välj rätt sak', intro: 'Nivå tre. Välj det som håller värmen kvar.' }
  ],
  fraser: {
    ratt: 'Rätt!',
    fel1: 'Nästan. Prova igen.',
    fel2: 'Titta på den bild som pulserar.',
    klar1: 'Nivå ett är klar!',
    klar2: 'Nivå två är klar!',
    klar3: 'Nivå tre är klar!',
    slut: 'Alla nivåer är klara!'
  },
  uppgifter: [
    /* ---------- nivå 1: värmens riktning ---------- */
    {
      niva: 1,
      fraga: 'Varm choklad och en kall sked. Vilken bild visar hur värmen går?',
      scen: { typ: 'par', a: 'kopp', b: 'sked-metall', rikt: 'ab' },
      ratt: { namn: 'Från chokladen till skeden', typ: 'par', a: 'kopp', b: 'sked-metall', rikt: 'ab' },
      fel: [
        { namn: 'Från skeden till chokladen', typ: 'par', a: 'kopp', b: 'sked-metall', rikt: 'ba' },
        { namn: 'Åt båda håll lika mycket', typ: 'par', a: 'kopp', b: 'sked-metall', rikt: 'bada' }
      ],
      forkl: 'Värmen går från det varma till det kalla. Chokladen är varm och skeden är kall, så värmen går från chokladen till skeden.'
    },
    {
      niva: 1,
      fraga: 'En varm potatis och en kall gaffel. Vart går värmen?',
      scen: { typ: 'par', a: 'potatis', b: 'gaffel', rikt: 'ab' },
      ratt: { namn: 'Från potatisen till gaffeln', typ: 'par', a: 'potatis', b: 'gaffel', rikt: 'ab' },
      fel: [
        { namn: 'Från gaffeln till potatisen', typ: 'par', a: 'potatis', b: 'gaffel', rikt: 'ba' },
        { namn: 'Ingen värme rör sig', typ: 'par', a: 'potatis', b: 'gaffel', rikt: 'ingen' }
      ],
      forkl: 'Potatisen är varmare än gaffeln. Därför går värmen från potatisen till gaffeln, och gaffeln blir varm.'
    },
    {
      niva: 1,
      fraga: 'En isbit i en varm hand. Vart går värmen?',
      scen: { typ: 'par', a: 'hand', b: 'isbit', rikt: 'ab' },
      ratt: { namn: 'Från handen till isen', typ: 'par', a: 'hand', b: 'isbit', rikt: 'ab' },
      fel: [
        { namn: 'Från isen till handen', typ: 'par', a: 'hand', b: 'isbit', rikt: 'ba' },
        { namn: 'Ingen värme rör sig', typ: 'par', a: 'hand', b: 'isbit', rikt: 'ingen' }
      ],
      forkl: 'Handen är varmare än isen. Värmen går från handen till isen, och isen smälter.'
    },
    {
      niva: 1,
      fraga: 'Ett kallt glas mjölk i ett varmt rum. Vart går värmen?',
      scen: { typ: 'par', a: 'luft', b: 'glas', rikt: 'ab' },
      ratt: { namn: 'Från luften till glaset', typ: 'par', a: 'luft', b: 'glas', rikt: 'ab' },
      fel: [
        { namn: 'Från glaset till luften', typ: 'par', a: 'luft', b: 'glas', rikt: 'ba' },
        { namn: 'Ingen värme rör sig', typ: 'par', a: 'luft', b: 'glas', rikt: 'ingen' }
      ],
      forkl: 'Rummet är varmare än mjölken. Värmen går från luften till glaset, och mjölken blir varmare.'
    },
    {
      niva: 1,
      fraga: 'En varm kopp te ställs på ett kallt bord. Vart går värmen?',
      scen: { typ: 'par', a: 'kopp', b: 'bord', rikt: 'ab' },
      ratt: { namn: 'Från teet till bordet', typ: 'par', a: 'kopp', b: 'bord', rikt: 'ab' },
      fel: [
        { namn: 'Från bordet till teet', typ: 'par', a: 'kopp', b: 'bord', rikt: 'ba' },
        { namn: 'Ingen värme rör sig', typ: 'par', a: 'kopp', b: 'bord', rikt: 'ingen' }
      ],
      forkl: 'Teet är varmare än bordet. Värmen går från teet ner i bordet, och teet svalnar.'
    },

    /* ---------- nivå 2: ledare och isolatorer ---------- */
    {
      niva: 2,
      fraga: 'Tre skedar ligger i varm choklad. Vilken blir varm först?',
      scen: { typ: 'rad', a: 'sked-metall', b: 'sked-tra', c: 'sked-plast' },
      ratt: { namn: 'Metallskeden', typ: 'sked-metall' },
      fel: [
        { namn: 'Träskeden', typ: 'sked-tra' },
        { namn: 'Plastskeden', typ: 'sked-plast' }
      ],
      forkl: 'Metall leder värme mycket bra. Därför blir metallskeden varm först. Trä och plast leder värme sämre.'
    },
    {
      niva: 2,
      fraga: 'Vilket material leder värme bäst?',
      scen: { typ: 'rad', a: 'metall', b: 'tra', c: 'plast' },
      ratt: { namn: 'Metall', typ: 'metall' },
      fel: [
        { namn: 'Trä', typ: 'tra' },
        { namn: 'Plast', typ: 'plast' }
      ],
      forkl: 'Metall är en bra värmeledare. Det är därför en metallsked blir varm i varm dryck.'
    },
    {
      niva: 2,
      fraga: 'Vilket material isolerar bäst?',
      scen: { typ: 'rad', a: 'metall', b: 'ull', c: 'glas' },
      ratt: { namn: 'Ull', typ: 'ull' },
      fel: [
        { namn: 'Metall', typ: 'metall' },
        { namn: 'Glas', typ: 'glas' }
      ],
      forkl: 'Ull håller kvar mycket luft. Luft leder värme dåligt, så ullen isolerar och håller värmen kvar.'
    },
    {
      niva: 2,
      fraga: 'Vilket material är en isolator?',
      scen: { typ: 'rad', a: 'tra', b: 'koppar', c: 'jarn' },
      ratt: { namn: 'Trä', typ: 'tra' },
      fel: [
        { namn: 'Koppar', typ: 'koppar' },
        { namn: 'Järn', typ: 'jarn' }
      ],
      forkl: 'Trä leder värme dåligt och är en isolator. Koppar och järn är metaller och leder värme bra.'
    },
    {
      niva: 2,
      fraga: 'En termos har två väggar med luft mellan. Varför då?',
      scen: { typ: 'rad', a: 'termos', b: 'metall', c: 'luft' },
      ratt: { namn: 'Luften isolerar', typ: 'luft' },
      fel: [
        { namn: 'Luften leder värme', typ: 'metall' },
        { namn: 'Luften kyler drycken', typ: 'glas-material' }
      ],
      forkl: 'Luft leder värme mycket dåligt. Luftlagret i termosen isolerar, så drycken håller sig varm länge.'
    },

    /* ---------- nivå 3: välj rätt sak ---------- */
    {
      niva: 3,
      fraga: 'Du ska ta med varm choklad på utflykt. Vad håller den varmast?',
      scen: { typ: 'rad', a: 'termos', b: 'glasmugg', c: 'plastmugg' },
      ratt: { namn: 'Termosen', typ: 'termos' },
      fel: [
        { namn: 'Glasmuggen', typ: 'glasmugg' },
        { namn: 'Plastmuggen', typ: 'plastmugg' }
      ],
      forkl: 'Termosen har isolerande väggar och lock. Glaset och plastmuggen släpper ut värmen direkt.'
    },
    {
      niva: 3,
      fraga: 'Du ska lyfta en het stekpanna. Vilket handtag blir minst varmt?',
      scen: { typ: 'rad', a: 'handtag-tra', b: 'handtag-metall', c: 'handtag-glas' },
      ratt: { namn: 'Trähandtaget', typ: 'handtag-tra' },
      fel: [
        { namn: 'Metallhandtaget', typ: 'handtag-metall' },
        { namn: 'Glashandtaget', typ: 'handtag-glas' }
      ],
      forkl: 'Trä leder värme dåligt. Därför blir ett trähandtag inte lika varmt som metall eller glas.'
    },
    {
      niva: 3,
      fraga: 'Det är vinter och kallt. Vilken jacka håller värmen bäst?',
      scen: { typ: 'rad', a: 'jacka-dun', b: 'jacka-tunn', c: 'jacka-regn' },
      ratt: { namn: 'Dunjackan', typ: 'jacka-dun' },
      fel: [
        { namn: 'Den tunna bomullsjackan', typ: 'jacka-tunn' },
        { namn: 'Regnjackan utan foder', typ: 'jacka-regn' }
      ],
      forkl: 'Dun och fjädrar håller kvar luft. Luften isolerar, så dunjackan håller kroppsvärmen kvar.'
    },
    {
      niva: 3,
      fraga: 'Vilket fönster släpper ut minst värme?',
      scen: { typ: 'rad', a: 'fonster-tre', b: 'fonster-ett', c: 'fonster-oppet' },
      ratt: { namn: 'Fönstret med tre glas', typ: 'fonster-tre' },
      fel: [
        { namn: 'Fönstret med ett glas', typ: 'fonster-ett' },
        { namn: 'Det öppna fönstret', typ: 'fonster-oppet' }
      ],
      forkl: 'Luften mellan glasen isolerar. Tre glas med luft emellan släpper ut mindre värme än ett glas.'
    },
    {
      niva: 3,
      fraga: 'Du ställer en het gryta på bordet. Vad ska du lägga under?',
      scen: { typ: 'rad', a: 'underlag-tra', b: 'underlag-metall', c: 'gryta' },
      ratt: { namn: 'Träunderlägget', typ: 'underlag-tra' },
      fel: [
        { namn: 'Metallplattan', typ: 'underlag-metall' },
        { namn: 'Ingenting alls', typ: 'bord' }
      ],
      forkl: 'Trä isolerar, så bordet skyddas. En metallplatta leder värmen rakt ner i bordet.'
    }
  ]
};
