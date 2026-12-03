/* data.js – Materiallabbet. Allt innehåll: material, egenskaper och uppdrag.
   Varje uppdrag har exakt ett material på hyllan som klarar alla krav. */
window.LF = (function () {
  'use strict';

  const DIM = {
    latt: { namn: 'Lätt', kort: 'lätt' },
    stark: { namn: 'Stark', kort: 'stark' },
    tal_varme: { namn: 'Tål värme', kort: 'tål värme' },
    leder_el: { namn: 'Leder el', kort: 'leder el' },
    isolerar: { namn: 'Isolerar', kort: 'isolerar' },
    tal_vatten: { namn: 'Tål vatten', kort: 'tål vatten' },
    notning: { namn: 'Tål nötning', kort: 'tål nötning' },
    genomskinlig: { namn: 'Genomskinlig', kort: 'genomskinlig' },
    energitathet: { namn: 'Energi per kilo', kort: 'mycket energi per kilo' },
    billig: { namn: 'Billig', kort: 'billig' }
  };

  const M = {
    kolfiber: {
      namn: 'Kolfiberkomposit', familj: 'fiber', farg: '#3A3A3C',
      faktum: 'Kolfiber i epoxiplast är starkt och lätt men svårt att återvinna.',
      v: { latt: 5, stark: 5, tal_varme: 4, leder_el: 3, isolerar: 2, tal_vatten: 4, notning: 4, genomskinlig: 1, energitathet: 1, billig: 1 }
    },
    aluminium: {
      namn: 'Aluminium', familj: 'metall', farg: '#B9C0C6',
      faktum: 'Aluminium väger ungefär en tredjedel av stål och skyddas av ett tunt oxidskikt.',
      v: { latt: 4, stark: 3, tal_varme: 4, leder_el: 4, isolerar: 2, tal_vatten: 4, notning: 3, genomskinlig: 1, energitathet: 1, billig: 3 }
    },
    stal: {
      namn: 'Stål', familj: 'metall', farg: '#8E979E',
      faktum: 'Stål är järn med kol i: starkt och billigt, men rostar om det inte är rostfritt eller målat.',
      v: { latt: 2, stark: 5, tal_varme: 5, leder_el: 3, isolerar: 1, tal_vatten: 4, notning: 5, genomskinlig: 1, energitathet: 1, billig: 3 }
    },
    gjutjarn: {
      namn: 'Gjutjärn', familj: 'metall', farg: '#4A4A4C',
      faktum: 'Gjutjärn tål värme och tryck och används i stekpannor och motorblock, men är tungt och sprött.',
      v: { latt: 1, stark: 4, tal_varme: 5, leder_el: 2, isolerar: 1, tal_vatten: 2, notning: 4, genomskinlig: 1, energitathet: 1, billig: 4 }
    },
    koppar: {
      namn: 'Koppar', familj: 'metall', farg: '#C1703C',
      faktum: 'Koppar leder el näst bäst av alla metaller, bara silver är bättre.',
      v: { latt: 3, stark: 3, tal_varme: 4, leder_el: 5, isolerar: 1, tal_vatten: 4, notning: 3, genomskinlig: 1, energitathet: 1, billig: 2 }
    },
    glas: {
      namn: 'Glas', familj: 'glas', farg: '#BFDDE8',
      faktum: 'Glas görs av smält sand och kan smältas om och om igen utan att bli sämre.',
      v: { latt: 3, stark: 3, tal_varme: 5, leder_el: 1, isolerar: 2, tal_vatten: 5, notning: 2, genomskinlig: 5, energitathet: 1, billig: 4 }
    },
    akrylplast: {
      namn: 'Akrylplast', familj: 'plast', farg: '#CFE4EC',
      faktum: 'Akrylplast är genomskinlig och slagtåligare än glas, men repas lätt och kan gulna i sol.',
      v: { latt: 5, stark: 3, tal_varme: 3, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 2, genomskinlig: 4, energitathet: 1, billig: 3 }
    },
    polykarbonat: {
      namn: 'Polykarbonat', familj: 'plast', farg: '#D5E6EA',
      faktum: 'Polykarbonat är genomskinligt och mycket slagtåligt och används i säkerhetsglas och hjälmar.',
      v: { latt: 4, stark: 5, tal_varme: 3, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 4, genomskinlig: 5, energitathet: 1, billig: 2 }
    },
    bakelit: {
      namn: 'Bakelit', familj: 'plast', farg: '#6B4A3A',
      faktum: 'Bakelit var den första syntetiska plasten (1907) och leder varken värme eller el.',
      v: { latt: 4, stark: 3, tal_varme: 4, leder_el: 1, isolerar: 5, tal_vatten: 4, notning: 3, genomskinlig: 1, energitathet: 1, billig: 3 }
    },
    tra: {
      namn: 'Trä', familj: 'tra', farg: '#B98A55',
      faktum: 'Trä är förnybart och isolerar värme, men det sväller av fukt och kan ruttna.',
      v: { latt: 3, stark: 3, tal_varme: 2, leder_el: 1, isolerar: 3, tal_vatten: 3, notning: 2, genomskinlig: 1, energitathet: 1, billig: 5 }
    },
    papper: {
      namn: 'Papper', familj: 'fiber', farg: '#E8DCC0',
      faktum: 'Papper är cellulosa från trä och återvinns som returpapper, men tål inte vatten.',
      v: { latt: 5, stark: 1, tal_varme: 1, leder_el: 1, isolerar: 2, tal_vatten: 1, notning: 1, genomskinlig: 1, energitathet: 1, billig: 5 }
    },
    bomull: {
      namn: 'Bomull', familj: 'textil', farg: '#F2EAD8',
      faktum: 'Bomull suger upp vatten och leder bort värme när den är blöt.',
      v: { latt: 3, stark: 2, tal_varme: 2, leder_el: 1, isolerar: 3, tal_vatten: 1, notning: 2, genomskinlig: 1, energitathet: 1, billig: 5 }
    },
    ull: {
      namn: 'Ull', familj: 'textil', farg: '#E4D6BE',
      faktum: 'Ull värmer även när den är fuktig, eftersom fibern håller kvar luft.',
      v: { latt: 2, stark: 2, tal_varme: 3, leder_el: 1, isolerar: 4, tal_vatten: 2, notning: 2, genomskinlig: 1, energitathet: 1, billig: 4 }
    },
    polyester: {
      namn: 'Polyester', familj: 'textil', farg: '#A9B7C4',
      faktum: 'Polyester är en plastfiber som torkar snabbt och används i funktionskläder.',
      v: { latt: 4, stark: 3, tal_varme: 3, leder_el: 1, isolerar: 3, tal_vatten: 4, notning: 3, genomskinlig: 1, energitathet: 1, billig: 4 }
    },
    polyeten: {
      namn: 'Polyeten', familj: 'plast', farg: '#D8E3D6',
      faktum: 'Polyeten är en tät plast av kol och väte som stöter bort vatten; den används i påsar och dunkar.',
      v: { latt: 5, stark: 2, tal_varme: 2, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 2, genomskinlig: 1, energitathet: 1, billig: 5 }
    },
    glasfiberplast: {
      namn: 'Glasfiberplast', familj: 'fiber', farg: '#DCE3E0',
      faktum: 'Glasfiberplast är glasfibrer i polyesterplast: lätt, starkt och tål vatten, vanligt i båtar.',
      v: { latt: 4, stark: 4, tal_varme: 3, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 3, genomskinlig: 1, energitathet: 1, billig: 3 }
    },
    kevlar: {
      namn: 'Kevlar', familj: 'fiber', farg: '#D8C46A',
      faktum: 'Kevlar är en aramidfiber med mycket hög draghållfasthet och används i skyddsvästar.',
      v: { latt: 4, stark: 5, tal_varme: 4, leder_el: 1, isolerar: 3, tal_vatten: 4, notning: 5, genomskinlig: 1, energitathet: 1, billig: 1 }
    },
    rostfritt: {
      namn: 'Rostfritt stål', familj: 'metall', farg: '#C3CBD1',
      faktum: 'Rostfritt stål innehåller krom som bildar ett skyddande oxidskikt, så det tål vatten.',
      v: { latt: 2, stark: 5, tal_varme: 5, leder_el: 3, isolerar: 1, tal_vatten: 5, notning: 4, genomskinlig: 1, energitathet: 1, billig: 2 }
    },
    tandporslin: {
      namn: 'Tandporslin', familj: 'keramik', farg: '#F4F1E8',
      faktum: 'Tandporslin är en keramik som är hård, tål saliv och inte leder värme.',
      v: { latt: 2, stark: 4, tal_varme: 5, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 5, genomskinlig: 2, energitathet: 1, billig: 2 }
    },
    kantal: {
      namn: 'Kantal', familj: 'metall', farg: '#9A9186',
      faktum: 'Kantal är en legering av järn, krom och aluminium som tål över tusen grader och används som värmetråd.',
      v: { latt: 2, stark: 4, tal_varme: 5, leder_el: 5, isolerar: 1, tal_vatten: 4, notning: 4, genomskinlig: 1, energitathet: 1, billig: 2 }
    },
    pet: {
      namn: 'PET', familj: 'plast', farg: '#CFE8E4',
      faktum: 'PET är en genomskinlig polyesterplast som är lätt och återvinns till nya flaskor och fibrer.',
      v: { latt: 5, stark: 3, tal_varme: 3, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 3, genomskinlig: 5, energitathet: 1, billig: 5 }
    },
    litiumjon: {
      namn: 'Litiumjonbatteri', familj: 'batteri', farg: '#4E6B8C',
      faktum: 'Litiumjonbatterier är lätta och lagrar mycket energi per kilo, men kräver kobolt och skyddselektronik.',
      v: { latt: 5, stark: 3, tal_varme: 3, leder_el: 4, isolerar: 1, tal_vatten: 3, notning: 3, genomskinlig: 1, energitathet: 5, billig: 1 }
    },
    bly: {
      namn: 'Blybatteri', familj: 'batteri', farg: '#5B5B5E',
      faktum: 'Blybatteriet är tungt men billigt och tåligt; över 95 procent av blyet återvinns.',
      v: { latt: 1, stark: 3, tal_varme: 3, leder_el: 3, isolerar: 1, tal_vatten: 4, notning: 3, genomskinlig: 1, energitathet: 2, billig: 5 }
    },
    nimh: {
      namn: 'Nickel-metallhydrid', familj: 'batteri', farg: '#7A8A6E',
      faktum: 'Nickel-metallhydridbatterier är tyngre än litiumjon och används i laddningsbara apparater.',
      v: { latt: 3, stark: 3, tal_varme: 3, leder_el: 3, isolerar: 1, tal_vatten: 3, notning: 3, genomskinlig: 1, energitathet: 3, billig: 3 }
    },
    natriumjon: {
      namn: 'Natriumjonbatteri', familj: 'batteri', farg: '#8A7A5E',
      faktum: 'Natriumjonbatterier använder salt i stället för litium: tyngre men billigare.',
      v: { latt: 4, stark: 3, tal_varme: 3, leder_el: 3, isolerar: 1, tal_vatten: 3, notning: 3, genomskinlig: 1, energitathet: 3, billig: 4 }
    },
    membran: {
      namn: 'Membranväv', familj: 'textil', farg: '#9FB4A8',
      faktum: 'Ett PTFE-membran har porer som släpper ut vattenånga men stoppar vattendroppar.',
      v: { latt: 4, stark: 4, tal_varme: 4, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 3, genomskinlig: 1, energitathet: 1, billig: 1 }
    },
    galon: {
      namn: 'Galon', familj: 'plast', farg: '#C9CF6E',
      faktum: 'Galon är väv med PVC-plast som är helt tät men tung och stel.',
      v: { latt: 2, stark: 4, tal_varme: 3, leder_el: 1, isolerar: 3, tal_vatten: 5, notning: 4, genomskinlig: 1, energitathet: 1, billig: 3 }
    },
    lader: {
      namn: 'Läder', familj: 'textil', farg: '#8C5B36',
      faktum: 'Läder är gjort av hud och tål nötning bra, men blir tungt av vatten.',
      v: { latt: 2, stark: 3, tal_varme: 3, leder_el: 1, isolerar: 3, tal_vatten: 3, notning: 4, genomskinlig: 1, energitathet: 1, billig: 2 }
    }
  };

  const nivaer = [
    {
      namn: 'Ett krav i taget',
      intro: 'Nivå ett. Ett krav i taget. Välj det material som klarar kravet.',
      fel1: 'Inte riktigt. Titta på mätaren: den visar hur materialet klarar kravet. Prova ett annat.',
      uppgifter: [
        {
          produkt: 'Flygplansvinge', form: 'ram',
          fraga: 'Flygplansvingen ska vara så lätt som möjligt. Vilket material väljer du?',
          krav: [['latt', 5]], hylla: ['kolfiber', 'aluminium', 'stal', 'gjutjarn'], ratt: 'kolfiber',
          bra: 'Kolfiberkomposit är starkt och lätt, ungefär en fjärdedel av stålets vikt. Därför används det i flygplan och cyklar.',
          fel2: 'Kolfiberkomposit väger minst av materialen på hyllan. Aluminium är näst lättast, stål och gjutjärn är tunga.'
        },
        {
          produkt: 'Elkabel', form: 'el',
          fraga: 'En elkabel ska leda ström så bra som möjligt. Vilket material väljer du?',
          krav: [['leder_el', 5]], hylla: ['koppar', 'aluminium', 'stal', 'polyeten'], ratt: 'koppar',
          bra: 'Koppar leder el näst bäst av alla metaller, bara silver är bättre. Därför är koppar vanligast i kablar.',
          fel2: 'Koppar leder bäst av materialen på hyllan. Aluminium leder också ström, men sämre.'
        },
        {
          produkt: 'Fönsterruta', form: 'bygg',
          fraga: 'En fönsterruta ska släppa igenom ljus. Vilket material väljer du?',
          krav: [['genomskinlig', 5]], hylla: ['glas', 'akrylplast', 'aluminium', 'tra'], ratt: 'glas',
          bra: 'Glas är genomskinligt och tillverkas av smält sand. Det kan smältas om och användas igen.',
          fel2: 'Glas är det mest genomskinliga materialet på hyllan. Akrylplast är också genomskinligt men blir lätt repigt.'
        },
        {
          produkt: 'Kastrullhandtag', form: 'grepp',
          fraga: 'Handtaget på en kastrull ska inte bli varmt. Vilket material väljer du?',
          krav: [['isolerar', 5]], hylla: ['bakelit', 'tra', 'stal', 'aluminium'], ratt: 'bakelit',
          bra: 'Bakelit leder varken värme eller el. Det var den första syntetiska plasten och används i handtag och eluttag.',
          fel2: 'Bakelit isolerar bäst av materialen på hyllan. Trä isolerar också, men metallerna leder värmen rakt upp i handen.'
        },
        {
          produkt: 'Regnpackpåse', form: 'pase',
          fraga: 'En packpåse ska stå emot regn. Vilket material väljer du?',
          krav: [['tal_vatten', 5]], hylla: ['polyeten', 'papper', 'bomull', 'ull'], ratt: 'polyeten',
          bra: 'Polyeten är en tät plast som stöter bort vatten. Den används i påsar, dunkar och regnkläder.',
          fel2: 'Polyeten stöter bort vatten bäst. Papper och bomull suger upp vatten, och ull blir tungt när det är blött.'
        }
      ]
    },
    {
      namn: 'Två krav samtidigt',
      intro: 'Nivå två. Nu gäller två krav samtidigt. Båda måste vara uppfyllda.',
      fel1: 'Inte riktigt. Båda kraven måste vara gröna i mätaren. Prova ett annat material.',
      uppgifter: [
        {
          produkt: 'Cykelram', form: 'ram',
          fraga: 'En cykelram ska vara lätt och samtidigt stark. Vilket material väljer du?',
          krav: [['latt', 4], ['stark', 5]], hylla: ['kolfiber', 'aluminium', 'stal', 'glasfiberplast'], ratt: 'kolfiber',
          bra: 'Kolfiberkomposit ger hög styrka med låg vikt. En kolfiberram väger ungefär hälften av en stålram.',
          fel2: 'Kolfiber klarar båda kraven. Aluminium är lätt men inte tillräckligt starkt, stål är starkt men för tungt.'
        },
        {
          produkt: 'Liten båt', form: 'bat',
          fraga: 'En liten båt ska vara lätt att dra upp och tåla vatten. Vilket material väljer du?',
          krav: [['latt', 4], ['tal_vatten', 5]], hylla: ['glasfiberplast', 'aluminium', 'stal', 'tra'], ratt: 'glasfiberplast',
          bra: 'Glasfiberplast är glasfibrer i polyesterplast: lätt, starkt och tål vatten. De flesta fritidsbåtar är byggda så.',
          fel2: 'Glasfiberplast klarar båda kraven. Aluminium tål inte saltvatten utan skydd, och stål rostar.'
        },
        {
          produkt: 'Skyddsbyxa vid motorsåg', form: 'plagg',
          fraga: 'Skyddsbyxorna vid motorsåg ska vara starka och tåla nötning. Vilket material väljer du?',
          krav: [['stark', 5], ['notning', 5]], hylla: ['kevlar', 'rostfritt', 'lader', 'polyester'], ratt: 'kevlar',
          bra: 'Kevlar är en aramidfiber med mycket hög draghållfasthet. Den används i skyddsvästar och motorsågsbyxor.',
          fel2: 'Kevlar klarar båda kraven bäst. Rostfritt stål är starkt men blir för stelt och tungt i ett plagg.'
        },
        {
          produkt: 'Tandkrona', form: 'tand',
          fraga: 'En tandkrona ska tåla tuggning och saliv i munnen. Vilket material väljer du?',
          krav: [['notning', 5], ['tal_vatten', 5]], hylla: ['tandporslin', 'rostfritt', 'akrylplast', 'glas'], ratt: 'tandporslin',
          bra: 'Tandporslin är en keramik som är hård, tål saliv och inte leder värme. Därför känns den som en riktig tand.',
          fel2: 'Tandporslin tål både nötning och saliv. Plast repas, och stål leder värme och kan smaka metall.'
        },
        {
          produkt: 'Värmetråd i brödrost', form: 'el',
          fraga: 'Värmetråden i en brödrost ska leda ström och tåla hög värme. Vilket material väljer du?',
          krav: [['leder_el', 5], ['tal_varme', 5]], hylla: ['kantal', 'koppar', 'aluminium', 'stal'], ratt: 'kantal',
          bra: 'Kantal är en legering av järn, krom och aluminium som tål över tusen grader. Den används som värmetråd i brödrostar och ugnar.',
          fel2: 'Kantal klarar båda kraven. Koppar leder bättre men mjuknar och smälter vid ungefär tusen grader.'
        }
      ]
    },
    {
      namn: 'Tre krav och miljön',
      intro: 'Nivå tre. Tre krav samtidigt, och tänk på miljön.',
      fel1: 'Inte riktigt. Alla tre kraven måste vara gröna. Läs förklaringen och prova igen.',
      uppgifter: [
        {
          produkt: 'Läskflaska', form: 'flaska',
          fraga: 'En läskflaska ska vara genomskinlig, lätt och tåla vätska. Vilket material väljer du?',
          krav: [['genomskinlig', 5], ['latt', 5], ['tal_vatten', 5]], hylla: ['pet', 'glas', 'aluminium', 'papper'], ratt: 'pet',
          bra: 'PET är en genomskinlig polyesterplast som är lätt och tål vätska. Den återvinns till nya flaskor och fibrer.',
          fel2: 'PET klarar alla tre kraven. Glas är genomskinligt men tungt, och aluminium är inte genomskinligt.'
        },
        {
          produkt: 'Batteri i en elbil', form: 'batteri',
          fraga: 'Batteriet i en elbil ska vara lätt, lagra mycket energi per kilo och tåla motorns värme. Vilket batteri väljer du?',
          krav: [['latt', 4], ['energitathet', 5], ['tal_varme', 3]], hylla: ['litiumjon', 'bly', 'nimh', 'natriumjon'], ratt: 'litiumjon',
          bra: 'Litiumjonbatterier är lätta och lagrar mycket energi per kilo. Därför sitter de i elbilar, mobiler och datorer.',
          fel2: 'Litiumjon lagrar mest energi per kilo. Blybatteriet är tungt, och nickel-metallhydrid lagrar mindre.'
        },
        {
          produkt: 'Startbatteri i en bensinbil', form: 'batteri',
          fraga: 'Startbatteriet i en bensinbil ska tåla motorns värme, vara billigt och räcka till att starta motorn. Vilket batteri väljer du?',
          krav: [['energitathet', 2], ['billig', 5], ['tal_varme', 3]], hylla: ['bly', 'litiumjon', 'nimh', 'natriumjon'], ratt: 'bly',
          bra: 'Blybatteriet är tungt men billigt och tåligt, och över 95 procent av blyet återvinns. Därför sitter det fortfarande i bensinbilar.',
          fel2: 'Blybatteriet är billigast och klarar kraven. Litiumjon är lättare men dyrare än en bensinbil behöver för att starta.'
        },
        {
          produkt: 'Regnjacka för fjället', form: 'plagg',
          fraga: 'En regnjacka för fjället ska stå emot regn, vara lätt och hålla för vind. Vilket material väljer du?',
          krav: [['tal_vatten', 5], ['latt', 4], ['stark', 4]], hylla: ['membran', 'galon', 'ull', 'polyester'], ratt: 'membran',
          bra: 'Ett PTFE-membran har porer som släpper ut vattenånga men stoppar vattendroppar. Jackan blir vattentät och andas.',
          fel2: 'Membranväven klarar alla tre kraven. Galon är tätt men tungt, och ull och polyester står inte emot regn.'
        },
        {
          produkt: 'Fönster i en båt', form: 'bygg',
          fraga: 'Ett fönster i en båt ska vara genomskinligt, tåla vatten och stå emot stötar. Vilket material väljer du?',
          krav: [['genomskinlig', 5], ['tal_vatten', 5], ['stark', 5]], hylla: ['polykarbonat', 'glas', 'akrylplast', 'aluminium'], ratt: 'polykarbonat',
          bra: 'Polykarbonat är genomskinligt och mycket slagtåligt. Det används i båtfönster, hjälmar och säkerhetsglas.',
          fel2: 'Polykarbonat klarar alla tre kraven. Glas och akrylplast är genomskinliga men spricker lättare.'
        }
      ]
    }
  ];

  const FRASER = {
    start: 'Materiallabbet. Välj material efter produktens krav.',
    klarniva: 'Nivån är klar! Nu blir uppdragen svårare.',
    klar: 'Alla nivåer är klara! Du kan välja material!',
    valjforst: 'Tryck på ett material på hyllan först.',
    ratt: 'Rätt material!'
  };

  return { DIM: DIM, M: M, nivaer: nivaer, FRASER: FRASER, ANTAL: 15 };
})();
