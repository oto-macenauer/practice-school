// Čeština 3. třída – rýmy a básně: co se rýmuje, doplň rým do básničky, verš a sloka.
School.register({
  id: "3-cestina-rymy",
  sections: [
    {
      id: "co-se-rymuje",
      title: "Co se rýmuje?",
      icon: "🎵",
      type: "choice",
      instructions: "Slova se rýmují, když stejně znějí na konci.",
      pick: "auto",
      items: [
        { prompt: "Co se rýmuje se slovem kočka?", options: ["očka", "kotě", "myš", "pes"], answer: "očka", explanation: "kočka – očka: obě končí na -očka." },
        { prompt: "Co se rýmuje se slovem les?", options: ["pes", "strom", "háj", "mech"], answer: "pes", explanation: "les – pes: obě končí na -es." },
        { prompt: "Co se rýmuje se slovem myška?", options: ["šiška", "myš", "sýr", "kočka"], answer: "šiška", explanation: "myška – šiška: obě končí na -iška/-yška." },
        { prompt: "Co se rýmuje se slovem míč?", options: ["klíč", "hra", "kop", "branka"], answer: "klíč", explanation: "míč – klíč: obě končí na -íč." },
        { prompt: "Co se rýmuje se slovem mlýn?", options: ["syn", "voda", "kolo", "mouka"], answer: "syn", explanation: "mlýn – syn: obě končí na -yn/-ýn." },
        { prompt: "Co se rýmuje se slovem zima?", options: ["prima", "sníh", "mráz", "led"], answer: "prima", explanation: "zima – prima: obě končí na -ima." },
        { prompt: "Co se rýmuje se slovem hora?", options: ["nora", "kopec", "skála", "údolí"], answer: "nora", explanation: "hora – nora: obě končí na -ora." },
        { prompt: "Co se rýmuje se slovem žába?", options: ["bába", "rybník", "kvákat", "voda"], answer: "bába", explanation: "žába – bába: obě končí na -ába." },
        { prompt: "Co se rýmuje se slovem vlak?", options: ["drak", "auto", "koleje", "nádraží"], answer: "drak", explanation: "vlak – drak: obě končí na -ak." },
        { prompt: "Které slovo se NErýmuje se slovem nos?", options: ["ucho", "kos", "los", "kokos"], answer: "ucho", explanation: "nos – kos – los – kokos končí na -os. Ucho ne." },
        { prompt: "Která dvojice se rýmuje?", options: ["sova – slova", "sova – pták", "sova – noc", "sova – hnízdo"], answer: "sova – slova", explanation: "sova – slova: obě končí na -ova." }
      ]
    },
    {
      id: "basnicka",
      title: "Doplň rým do básničky",
      icon: "📜",
      type: "choice",
      instructions: "Vyber slovo, které se rýmuje a dává smysl.",
      pick: "auto",
      items: [
        { prompt: "Venku fouká, venku duje, / zima k nám už ___.", options: ["putuje", "přichází", "dorazí", "jde"], answer: "putuje", explanation: "duje – putuje: rým na -uje." },
        { prompt: "Malá myška v norce spí, / o sýrečku ___.", options: ["sní", "ví", "jí", "píská"], answer: "sní", explanation: "spí – sní: rým na -í a dává smysl, myška spí a sní." },
        { prompt: "Na obloze slunce svítí, / na louce rozkvetlo ___.", options: ["kvítí", "tráva", "les", "pole"], answer: "kvítí", explanation: "svítí – kvítí: rým na -ítí." },
        { prompt: "Mlynář mele, mlynář mele, / zpívá si při tom ___.", options: ["vesele", "smutně", "potichu", "zítra"], answer: "vesele", explanation: "mele – vesele: rým na -ele." },
        { prompt: "Pejsek štěká: haf, haf, haf, / kočka mňouká: ___.", options: ["mňau, mňau", "pip, pip", "bú, bú", "kvák, kvák"], answer: "mňau, mňau", explanation: "Kočka dělá mňau." },
        { prompt: "Padá listí z javoru, / jdeme spolu ___.", options: ["nahoru", "do lesa", "domů", "ven"], answer: "nahoru", explanation: "javoru – nahoru: rým na -oru." },
        { prompt: "Bouřka hřmí a blýská se, / zajíc sedí ___.", options: ["v lese", "doma", "v poli", "pod mostem"], answer: "v lese", explanation: "se – v lese: rým na -se." },
        { prompt: "Žabka skáče, kvá, kvá, kvá, / zelený kabátek ___.", options: ["má", "nosí", "koupí", "šije"], answer: "má", explanation: "kvá – má: rým na -á." },
      ]
    },
    {
      id: "basen",
      title: "Báseň",
      icon: "✒️",
      type: "choice",
      instructions: "Co víš o básních?",
      pick: "auto",
      items: [
        { prompt: "Jak se jmenuje jeden řádek básně?", options: ["verš", "sloka", "věta", "kapitola"], answer: "verš", explanation: "Jeden řádek básně je verš." },
        { prompt: "Jak se jmenuje skupina několika veršů?", options: ["sloka", "verš", "odstavec", "rým"], answer: "sloka", explanation: "Několik veršů dohromady tvoří sloku." },
        { prompt: "Co je rým?", options: ["stejný zvuk na konci veršů", "první slovo každé sloky", "nadpis nad celou básní", "jméno toho, kdo ji psal"], answer: "stejný zvuk na konci veršů", explanation: "Rým = verše znějí na konci stejně." },
        { prompt: "Kdo napsal báseň?", options: ["básník", "malíř", "zpěvák", "herec"], answer: "básník", explanation: "Básně píše básník." },
        { prompt: "Báseň má 3 sloky a každá má 4 verše. Kolik má veršů?", options: ["12", "7", "4", "3"], answer: "12", explanation: "3 × 4 = 12 veršů." },
        { prompt: "Jak říkáme básni, kterou umíme nazpaměť a říkáme ji nahlas?", options: ["přednes", "diktát", "dopis", "vyprávění"], answer: "přednes", explanation: "Přednes = říkáme báseň nahlas a pěkně." }
      ]
    }
  ]
});
