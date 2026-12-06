// Přírodověda 5. třída – vesmír a sluneční soustava: Slunce a hvězdy, osm planet,
// Země a Měsíc, den a noc, rok a roční období, další tělesa ve vesmíru.
School.register({
  id: "5-prirodoveda-vesmir",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Vesmír</h2>" +
        "<ul>" +
        "<li><b>Vesmír</b> je obrovský prostor se všemi hvězdami, planetami a dalšími tělesy. Je tak velký, že si ho neumíme představit.</li>" +
        "<li>Hvězdy tvoří velké skupiny – <b>galaxie</b>. Naše galaxie se jmenuje <b>Mléčná dráha</b>.</li>" +
        "<li><b>Hvězda</b> svítí <b>vlastním světlem</b> a hřeje (je to obrovská žhavá koule plynů). <b>Planeta</b> sama nesvítí, jen <b>odráží</b> světlo hvězdy.</li>" +
        "<li>Nejbližší hvězdou k Zemi je <b>Slunce</b>. Jeho světlo k nám letí asi <b>8 minut</b>.</li>" +
        "</ul>" +
        "<h2>Sluneční soustava</h2>" +
        "<p>Tvoří ji <b>Slunce</b> uprostřed a všechna tělesa, která kolem něj obíhají: <b>8 planet</b>, jejich měsíce, trpasličí planety (např. <b>Pluto</b>), planetky, komety.</p>"
    },
    {
      type: "table",
      head: ["pořadí od Slunce", "planeta", "zajímavost"],
      rows: [
        ["1.", "Merkur", "nejblíž Slunci, nejmenší planeta"],
        ["2.", "Venuše", "nejteplejší planeta, po Měsíci nejjasnější na noční obloze"],
        ["3.", "Země", "jediná planeta, o které víme, že je na ní život; má 1 Měsíc"],
        ["4.", "Mars", "rudá planeta (červený prach)"],
        ["5.", "Jupiter", "největší planeta, plynný obr"],
        ["6.", "Saturn", "má nápadné prstence"],
        ["7.", "Uran", "ledový obr, „leží na boku“"],
        ["8.", "Neptun", "nejdál od Slunce, nejchladnější"]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Kamenné planety</b> (blíž Slunci): Merkur, Venuše, Země, Mars. <b>Plynné a ledové obři</b> (dál): Jupiter, Saturn, Uran, Neptun.</p>" +
        "<h2>Země a její pohyby</h2>" +
        "<ul>" +
        "<li>Země se <b>otáčí kolem své osy</b> – jedna otočka trvá <b>24 hodin</b> (1 den). Proto se střídá <b>den a noc</b>: na straně otočené ke Slunci je den, na odvrácené noc.</li>" +
        "<li>Země <b>obíhá kolem Slunce</b> – jeden oběh trvá <b>365 dní a asi 6 hodin</b> (1 rok). Každý čtvrtý rok je proto <b>přestupný</b> a má 366 dní (29. února).</li>" +
        "<li>Zemská osa je <b>skloněná</b>, proto se během roku střídají <b>roční období</b> – jaro, léto, podzim, zima.</li>" +
        "<li>Země má tvar <b>koule</b> (trochu zploštělé na pólech). Zmenšený model Země je <b>glóbus</b>.</li>" +
        "</ul>" +
        "<h2>Měsíc</h2>" +
        "<ul>" +
        "<li><b>Měsíc</b> je <b>přirozená družice</b> Země – obíhá kolem ní asi za <b>měsíc</b> (cca 28 dní).</li>" +
        "<li>Nesvítí sám, odráží světlo Slunce. Proto vidíme různé <b>fáze Měsíce</b>: <b>nov</b> (není vidět), <b>první čtvrť</b>, <b>úplněk</b> (celý kulatý), <b>poslední čtvrť</b>.</li>" +
        "<li>Na Měsíci není vzduch ani voda. První člověk na Měsíci byl <b>Neil Armstrong</b> v roce <b>1969</b>.</li>" +
        "<li>Prvním člověkem ve vesmíru byl <b>Jurij Gagarin</b> v roce <b>1961</b>.</li>" +
        "</ul>"
    },
    {
      type: "table",
      head: ["těleso", "co to je"],
      rows: [
        ["hvězda", "žhavá koule plynů, svítí vlastním světlem (Slunce)"],
        ["planeta", "velké těleso obíhající kolem hvězdy, nesvítí"],
        ["měsíc (družice)", "těleso obíhající kolem planety"],
        ["kometa", "těleso z ledu a prachu, u Slunce má zářící ohon"],
        ["planetka", "menší kamenné těleso obíhající kolem Slunce"],
        ["meteor", "„padající hvězda“ – svítící stopa kamínku, který shoří v atmosféře"],
        ["meteorit", "kousek kamene z vesmíru, který dopadl na Zemi"],
        ["umělá družice", "přístroj vyrobený lidmi, který obíhá kolem Země"]
      ]
    }
  ],
  sections: [
    {
      id: "slunce-hvezdy",
      title: "Slunce a hvězdy",
      icon: "☀️",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Co je Slunce?", options: ["hvězda", "planeta", "měsíc", "kometa"], answer: "hvězda", explanation: "Slunce je nejbližší hvězda." },
        { prompt: "Čím se liší hvězda od planety?", options: ["hvězda svítí vlastním světlem", "planeta svítí vlastním světlem", "hvězda je vždy menší", "neliší se"], answer: "hvězda svítí vlastním světlem" },
        { prompt: "Jak se jmenuje naše galaxie?", options: ["Mléčná dráha", "Velký vůz", "Sluneční soustava", "Orion"], answer: "Mléčná dráha" },
        { prompt: "Jak dlouho letí světlo ze Slunce na Zemi?", options: ["asi 8 minut", "asi 8 sekund", "asi 8 hodin", "asi 8 dní"], answer: "asi 8 minut" },
        { prompt: "Co je uprostřed sluneční soustavy?", options: ["Slunce", "Země", "Měsíc", "Jupiter"], answer: "Slunce" }
      ]
    },
    {
      id: "planety",
      title: "Planety",
      icon: "🪐",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Kolik planet má sluneční soustava?", options: ["8", "9", "7", "10"], answer: "8", explanation: "Pluto je trpasličí planeta." },
        { prompt: "Která planeta je nejblíž Slunci?", options: ["Merkur", "Venuše", "Země", "Mars"], answer: "Merkur" },
        { prompt: "Kolikátá planeta od Slunce je Země?", options: ["3.", "1.", "4.", "5."], answer: "3." },
        { prompt: "Která planeta je největší?", options: ["Jupiter", "Saturn", "Neptun", "Země"], answer: "Jupiter" },
        { prompt: "Která planeta má nápadné prstence?", options: ["Saturn", "Mars", "Merkur", "Venuše"], answer: "Saturn" },
        { prompt: "Které planetě se říká rudá planeta?", options: ["Mars", "Venuše", "Jupiter", "Uran"], answer: "Mars" },
        { prompt: "Která planeta je nejdál od Slunce?", options: ["Neptun", "Uran", "Saturn", "Pluto"], answer: "Neptun", explanation: "Pluto už mezi planety nepočítáme." },
        { prompt: "Která planeta je nejteplejší?", options: ["Venuše", "Merkur", "Mars", "Jupiter"], answer: "Venuše" },
        { prompt: "Která planeta leží mezi Zemí a Jupiterem?", options: ["Mars", "Venuše", "Saturn", "Merkur"], answer: "Mars" },
        { prompt: "Co je Pluto?", options: ["trpasličí planeta", "hvězda", "měsíc Země", "kometa"], answer: "trpasličí planeta" }
      ]
    },
    {
      id: "zeme",
      title: "Země – den, noc, rok",
      icon: "🌍",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Proč se střídá den a noc?", options: ["Země se otáčí kolem své osy", "Slunce obíhá kolem Země", "Měsíc zakrývá Slunce", "Slunce zhasíná"], answer: "Země se otáčí kolem své osy" },
        { prompt: "Za jak dlouho se Země otočí kolem své osy?", options: ["za 24 hodin", "za 12 hodin", "za 1 měsíc", "za 1 rok"], answer: "za 24 hodin" },
        { prompt: "Za jak dlouho Země oběhne Slunce?", options: ["za 1 rok", "za 1 den", "za 1 měsíc", "za 1 týden"], answer: "za 1 rok" },
        { prompt: "Kolik dní má přestupný rok?", options: ["366", "365", "364", "360"], answer: "366", explanation: "Navíc je 29. února." },
        { prompt: "Proč se střídají roční období?", options: ["zemská osa je skloněná", "Země se otáčí kolem osy", "Měsíc obíhá Zemi", "Slunce mění barvu"], answer: "zemská osa je skloněná" },
        { prompt: "Jak se jmenuje zmenšený model Země?", options: ["glóbus", "mapa", "atlas", "kompas"], answer: "glóbus" }
      ]
    },
    {
      id: "mesic",
      title: "Měsíc",
      icon: "🌙",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Co je Měsíc?", options: ["přirozená družice Země", "hvězda", "planeta", "umělá družice"], answer: "přirozená družice Země" },
        { prompt: "Proč Měsíc v noci svítí?", options: ["odráží světlo Slunce", "svítí vlastním světlem", "hoří na něm oheň", "odráží světlo Země"], answer: "odráží světlo Slunce" },
        { prompt: "Jak se jmenuje fáze, kdy vidíme celý kulatý Měsíc?", options: ["úplněk", "nov", "první čtvrť", "poslední čtvrť"], answer: "úplněk" },
        { prompt: "Jak se jmenuje fáze, kdy Měsíc není vidět?", options: ["nov", "úplněk", "první čtvrť", "zatmění"], answer: "nov" },
        { prompt: "Kdo byl první člověk na Měsíci?", options: ["Neil Armstrong", "Jurij Gagarin", "Vladimír Remek", "Isaac Newton"], answer: "Neil Armstrong" },
        { prompt: "Kdo byl první člověk ve vesmíru?", options: ["Jurij Gagarin", "Neil Armstrong", "Galileo Galilei", "Mikuláš Koperník"], answer: "Jurij Gagarin" }
      ]
    },
    {
      id: "telesa",
      title: "Tělesa ve vesmíru",
      icon: "☄️",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Těleso z ledu a prachu, které má u Slunce zářící ohon:", options: ["kometa", "meteorit", "planeta", "hvězda"], answer: "kometa" },
        { prompt: "„Padající hvězda“ je ve skutečnosti:", options: ["meteor", "kometa", "planeta", "družice"], answer: "meteor" },
        { prompt: "Kámen z vesmíru, který dopadl na Zemi:", options: ["meteorit", "meteor", "kometa", "planetka"], answer: "meteorit" },
        { prompt: "Přístroj vyrobený lidmi, který obíhá kolem Země:", options: ["umělá družice", "Měsíc", "kometa", "planetka"], answer: "umělá družice" }
      ]
    }
  ]
});
