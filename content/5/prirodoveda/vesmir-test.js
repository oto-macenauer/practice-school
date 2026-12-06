// Test: přírodověda 5. třída – vesmír a sluneční soustava (Slunce a hvězdy, planety,
// pohyby Země, Měsíc a jeho fáze, další tělesa ve vesmíru).
School.register({
  id: "5-prirodoveda-vesmir-test",
  sections: [
    {
      id: "zaklad",
      title: "Vesmír a Slunce",
      icon: "☀️",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Slunce je:", options: ["hvězda", "planeta", "družice", "galaxie"], answer: "hvězda" },
        { prompt: "Která tělesa svítí vlastním světlem?", options: ["hvězdy", "planety", "měsíce", "planetky"], answer: "hvězdy" },
        { prompt: "Velká skupina hvězd se nazývá:", options: ["galaxie", "souhvězdí planet", "sluneční soustava", "kometa"], answer: "galaxie" },
        { prompt: "Naše galaxie je:", options: ["Mléčná dráha", "Velká medvědice", "Andromeda", "Polárka"], answer: "Mléčná dráha" },
        { prompt: "Sluneční soustavu tvoří:", options: ["Slunce a tělesa, která kolem něj obíhají", "jen Země a Měsíc", "všechny hvězdy na obloze", "jen 8 planet bez Slunce"], answer: "Slunce a tělesa, která kolem něj obíhají" }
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
        { prompt: "Kolik planet obíhá kolem Slunce?", options: ["8", "9", "10", "7"], answer: "8" },
        { prompt: "Nejmenší planeta, nejblíž Slunci:", options: ["Merkur", "Mars", "Venuše", "Pluto"], answer: "Merkur" },
        { prompt: "Největší planeta sluneční soustavy:", options: ["Jupiter", "Saturn", "Uran", "Země"], answer: "Jupiter" },
        { prompt: "Planeta s nápadnými prstenci:", options: ["Saturn", "Neptun", "Mars", "Merkur"], answer: "Saturn" },
        { prompt: "Rudá planeta:", options: ["Mars", "Venuše", "Jupiter", "Neptun"], answer: "Mars" },
        { prompt: "Jediná planeta, o které víme, že je na ní život:", options: ["Země", "Mars", "Venuše", "Jupiter"], answer: "Země" },
        { prompt: "Která planeta je nejdál od Slunce?", options: ["Neptun", "Uran", "Pluto", "Saturn"], answer: "Neptun" },
        { prompt: "Které planety jsou kamenné?", options: ["Merkur, Venuše, Země, Mars", "Jupiter, Saturn, Uran, Neptun", "Země, Jupiter, Saturn, Mars", "jen Země"], answer: "Merkur, Venuše, Země, Mars" },
        { prompt: "Správné pořadí od Slunce:", options: ["Merkur, Venuše, Země, Mars", "Venuše, Merkur, Země, Mars", "Země, Mars, Venuše, Merkur", "Merkur, Země, Venuše, Mars"], answer: "Merkur, Venuše, Země, Mars" },
        { prompt: "Která planeta je hned za Jupiterem?", options: ["Saturn", "Mars", "Uran", "Neptun"], answer: "Saturn" }
      ]
    },
    {
      id: "zeme-pohyby",
      title: "Pohyby Země",
      icon: "🌍",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Otáčení Země kolem osy trvá:", options: ["24 hodin", "365 dní", "1 měsíc", "12 hodin"], answer: "24 hodin" },
        { prompt: "Oběh Země kolem Slunce trvá:", options: ["365 dní a asi 6 hodin", "24 hodin", "28 dní", "100 dní"], answer: "365 dní a asi 6 hodin" },
        { prompt: "Díky otáčení Země kolem osy se střídá:", options: ["den a noc", "jaro a podzim", "nov a úplněk", "příliv a sucho"], answer: "den a noc" },
        { prompt: "Díky skloněné ose a oběhu kolem Slunce se střídají:", options: ["roční období", "den a noc", "fáze Měsíce", "hvězdy"], answer: "roční období" },
        { prompt: "Proč máme přestupný rok?", options: ["oběh trvá o asi 6 hodin déle než 365 dní", "Měsíc obíhá pomaleji", "Země se zastaví", "kvůli zatmění Slunce"], answer: "oběh trvá o asi 6 hodin déle než 365 dní" },
        { prompt: "Jaký tvar má Země?", options: ["koule", "placka", "krychle", "vejce"], answer: "koule" }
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
        { prompt: "Měsíc obíhá kolem:", options: ["Země", "Slunce přímo, ne kolem Země", "Marsu", "Jupiteru"], answer: "Země" },
        { prompt: "Jak dlouho trvá Měsíci oběh kolem Země?", options: ["asi měsíc", "jeden den", "jeden rok", "jeden týden"], answer: "asi měsíc" },
        { prompt: "Měsíc je vidět celý kulatý při:", options: ["úplňku", "novu", "první čtvrti", "poslední čtvrti"], answer: "úplňku" },
        { prompt: "Proč vidíme fáze Měsíce?", options: ["Slunce osvětluje různou část Měsíce, kterou vidíme", "Měsíc mění tvar", "Měsíc se zmenšuje", "mraky ho zakrývají"], answer: "Slunce osvětluje různou část Měsíce, kterou vidíme" },
        { prompt: "V roce 1969 přistál na Měsíci:", options: ["Neil Armstrong", "Jurij Gagarin", "Vladimír Remek", "Albert Einstein"], answer: "Neil Armstrong" }
      ]
    },
    {
      id: "napis",
      title: "Napiš pojem",
      icon: "✏️",
      type: "write",
      instructions: "Napiš jedno slovo.",
      pick: "auto",
      items: [
        { prompt: "Nejbližší hvězda k Zemi.", answer: "Slunce" },
        { prompt: "Planeta, na které žijeme.", answer: "Země" },
        { prompt: "Přirozená družice Země.", answer: "Měsíc" },
        { prompt: "Zmenšený model Země.", answer: "glóbus" },
        { prompt: "Těleso z ledu a prachu se zářícím ohonem.", answer: "kometa" },
        { prompt: "Kámen z vesmíru, který dopadl na Zemi.", answer: "meteorit" },
        { prompt: "Fáze Měsíce, kdy ho není vidět.", answer: "nov" }
      ]
    }
  ]
});
