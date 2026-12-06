// Matematika 5. třída – zlomky: čtení a zápis, část z celku, porovnávání,
// sčítání a odčítání zlomků se stejným jmenovatelem.
School.register({
  id: "5-matematika-zlomky",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Co je zlomek</h2>" +
        "<p>Zlomek říká, na kolik <b>stejných dílů</b> jsme celek rozdělili a kolik dílů z nich bereme.</p>" +
        "<ul>" +
        "<li>Zápis <b>3/4</b> čteme <b>tři čtvrtiny</b>.</li>" +
        "<li>Číslo <b>dole</b> je <b>jmenovatel</b> – na kolik dílů je celek rozdělený (4 díly).</li>" +
        "<li>Číslo <b>nahoře</b> je <b>čitatel</b> – kolik dílů bereme (3 díly).</li>" +
        "<li>Čára mezi nimi je <b>zlomková čára</b> a znamená dělení.</li>" +
        "</ul>"
    },
    {
      type: "table",
      head: ["zlomek", "čteme", "zlomek", "čteme"],
      rows: [
        ["1/2", "jedna polovina", "1/5", "jedna pětina"],
        ["1/3", "jedna třetina", "3/8", "tři osminy"],
        ["2/3", "dvě třetiny", "7/10", "sedm desetin"],
        ["1/4", "jedna čtvrtina", "4/4", "čtyři čtvrtiny = celek"]
      ]
    },
    {
      type: "text",
      html:
        "<h2>Část z celku</h2>" +
        "<p>Jak vypočítat <b>3/4 z 20</b>?</p>" +
        "<ol>" +
        "<li><b>Vyděl jmenovatelem</b> – kolik je jeden díl: 20 : 4 = <b>5</b> (to je 1/4 z 20).</li>" +
        "<li><b>Vynásob čitatelem</b> – kolik je dílů, které chceme: 5 · 3 = <b>15</b>.</li>" +
        "</ol>" +
        "<p>Takže <b>3/4 z 20 = 15</b>. Zkratka: <b>nejdřív dělím (dole), pak násobím (nahoře)</b>.</p>" +
        "<p>Příklad: <i>Ve třídě je 24 dětí, 2/3 z nich jsou dívky. Kolik je dívek?</i> 24 : 3 = 8, 8 · 2 = <b>16 dívek</b>.</p>"
    },
    {
      type: "text",
      html:
        "<h2>Porovnávání zlomků se stejným jmenovatelem</h2>" +
        "<p>Když mají zlomky <b>stejného jmenovatele</b> (díly jsou stejně velké), je větší ten, který má <b>větší čitatele</b>.</p>" +
        "<ul>" +
        "<li>5/8 &gt; 3/8 (pět osmin je víc než tři osminy)</li>" +
        "<li>2/7 &lt; 6/7</li>" +
        "<li>Zlomek, kde je čitatel <b>stejný</b> jako jmenovatel, je <b>celek</b>: 5/5 = 1.</li>" +
        "<li>Když je čitatel <b>menší</b> než jmenovatel, je zlomek <b>menší než 1</b>.</li>" +
        "</ul>" +
        "<h2>Sčítání a odčítání se stejným jmenovatelem</h2>" +
        "<p><b>Jmenovatel zůstává stejný</b>, sčítáme nebo odčítáme jen <b>čitatele</b>.</p>" +
        "<ul>" +
        "<li>2/7 + 3/7 = <b>5/7</b> (2 + 3 = 5, sedminy zůstanou)</li>" +
        "<li>7/9 − 4/9 = <b>3/9</b></li>" +
        "<li>3/5 + 2/5 = 5/5 = <b>1 celek</b></li>" +
        "<li>⚠️ Jmenovatele <b>nesčítáme</b>: 1/4 + 1/4 není 2/8, ale <b>2/4</b> (dvě čtvrtiny = polovina).</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "cteni",
      title: "Čtení a zápis zlomků",
      icon: "🍕",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Jak čteme zlomek 3/4?", options: ["tři čtvrtiny", "čtyři třetiny", "tři čtyřky", "třičtvrt"], answer: "tři čtvrtiny", explanation: "Nahoře 3 (kolik dílů bereme), dole 4 (čtvrtiny)." },
        { prompt: "Jak zapíšeme dvě pětiny?", options: ["2/5", "5/2", "2,5", "25"], answer: "2/5", explanation: "Čitatel 2 nahoře, jmenovatel 5 dole." },
        { prompt: "Jak se jmenuje číslo pod zlomkovou čarou?", options: ["jmenovatel", "čitatel", "dělitel", "součet"], answer: "jmenovatel", explanation: "Jmenovatel – jmenuje díly (čtvrtiny, pětiny…)." },
        { prompt: "Jak se jmenuje číslo nad zlomkovou čarou?", options: ["čitatel", "jmenovatel", "činitel", "rozdíl"], answer: "čitatel", explanation: "Čitatel – počítá, kolik dílů bereme." },
        { prompt: "Dort je rozkrojený na 8 stejných dílů, snědli jsme 3. Jakou část jsme snědli?", options: ["3/8", "8/3", "5/8", "3/5"], answer: "3/8", explanation: "8 dílů (osminy), snědli jsme 3 → 3/8." },
        { prompt: "Dort je na 8 dílů, snědli jsme 3. Jaká část zbyla?", options: ["5/8", "3/8", "8/5", "5/3"], answer: "5/8", explanation: "8 − 3 = 5 dílů → 5/8." },
        { prompt: "Kolik je 6/6?", options: ["1 celek", "6", "0", "12"], answer: "1 celek", explanation: "Všech 6 šestin = celek." },
        { prompt: "Který zlomek znamená polovinu?", options: ["1/2", "2/1", "1/3", "2/3"], answer: "1/2", explanation: "Celek na 2 díly, bereme 1." }
      ]
    },
    {
      id: "cast-z-celku",
      title: "Část z celku",
      icon: "🧮",
      type: "choice",
      instructions: "Nejdřív vyděl jmenovatelem, pak vynásob čitatelem.",
      pick: "auto",
      items: [
        { prompt: "Kolik je 1/4 z 20?", options: ["5", "4", "80", "16"], answer: "5", explanation: "20 : 4 = 5." },
        { prompt: "Kolik je 3/4 z 20?", options: ["15", "5", "60", "12"], answer: "15", explanation: "20 : 4 = 5, 5 · 3 = 15." },
        { prompt: "Kolik je 1/3 z 27?", options: ["9", "3", "81", "24"], answer: "9", explanation: "27 : 3 = 9." },
        { prompt: "Kolik je 2/3 z 27?", options: ["18", "9", "54", "13"], answer: "18", explanation: "27 : 3 = 9, 9 · 2 = 18." },
        { prompt: "Kolik je 2/5 ze 40?", options: ["16", "8", "20", "80"], answer: "16", explanation: "40 : 5 = 8, 8 · 2 = 16." },
        { prompt: "Kolik je 5/6 z 36?", options: ["30", "6", "25", "42"], answer: "30", explanation: "36 : 6 = 6, 6 · 5 = 30." },
        { prompt: "Kolik je 3/10 ze 100?", options: ["30", "10", "300", "3"], answer: "30", explanation: "100 : 10 = 10, 10 · 3 = 30." },
        { prompt: "Kolik je 7/8 ze 64?", options: ["56", "8", "49", "72"], answer: "56", explanation: "64 : 8 = 8, 8 · 7 = 56." },
        { prompt: "Kolik je 1/2 z 1 hodiny?", options: ["30 minut", "20 minut", "50 minut", "15 minut"], answer: "30 minut", explanation: "60 : 2 = 30 minut." },
        { prompt: "Kolik je 3/4 z 1 hodiny?", options: ["45 minut", "34 minut", "15 minut", "40 minut"], answer: "45 minut", explanation: "60 : 4 = 15, 15 · 3 = 45 minut." }
      ]
    },
    {
      id: "porovnavani",
      title: "Porovnávání zlomků",
      icon: "⚖️",
      type: "choice",
      instructions: "Stejný jmenovatel → větší je ten s větším čitatelem.",
      pick: "auto",
      items: [
        { prompt: "5/8 ___ 3/8", options: [">", "<", "="], answer: ">", explanation: "5 > 3, osminy jsou stejné." },
        { prompt: "2/7 ___ 6/7", options: ["<", ">", "="], answer: "<", explanation: "2 < 6." },
        { prompt: "4/9 ___ 4/9", options: ["=", "<", ">"], answer: "=", explanation: "Stejné zlomky." },
        { prompt: "5/5 ___ 1", options: ["=", "<", ">"], answer: "=", explanation: "5/5 je celek = 1." },
        { prompt: "3/4 ___ 1", options: ["<", ">", "="], answer: "<", explanation: "3 čtvrtiny jsou méně než 4 čtvrtiny (celek)." },
        { prompt: "Který zlomek je největší?", options: ["7/10", "3/10", "5/10", "1/10"], answer: "7/10", explanation: "Stejný jmenovatel, největší čitatel je 7." },
        { prompt: "Který zlomek je nejmenší?", options: ["2/12", "5/12", "11/12", "8/12"], answer: "2/12", explanation: "Nejmenší čitatel je 2." },
        { prompt: "Seřaď od nejmenšího: 4/6, 1/6, 5/6", options: ["1/6, 4/6, 5/6", "5/6, 4/6, 1/6", "4/6, 1/6, 5/6", "1/6, 5/6, 4/6"], answer: "1/6, 4/6, 5/6", explanation: "Čitatelé 1 < 4 < 5." }
      ]
    },
    {
      id: "scitani-odcitani",
      title: "Sčítání a odčítání zlomků",
      icon: "➕",
      type: "choice",
      instructions: "Jmenovatel zůstává, počítáme jen s čitateli.",
      pick: "auto",
      items: [
        { prompt: "2/7 + 3/7 =", options: ["5/7", "5/14", "6/7", "1/7"], answer: "5/7", explanation: "2 + 3 = 5, sedminy zůstanou." },
        { prompt: "1/5 + 2/5 =", options: ["3/5", "3/10", "2/5", "1/5"], answer: "3/5", explanation: "1 + 2 = 3." },
        { prompt: "7/9 − 4/9 =", options: ["3/9", "3/0", "11/9", "4/9"], answer: "3/9", explanation: "7 − 4 = 3." },
        { prompt: "5/8 − 1/8 =", options: ["4/8", "4/0", "6/8", "5/8"], answer: "4/8", explanation: "5 − 1 = 4." },
        { prompt: "1/4 + 1/4 =", options: ["2/4", "2/8", "1/8", "1/16"], answer: "2/4", explanation: "Jmenovatele nesčítáme! 1 + 1 = 2 → 2/4." },
        { prompt: "3/5 + 2/5 =", options: ["1 celek", "5/10", "6/5", "1/5"], answer: "1 celek", explanation: "5/5 = 1." },
        { prompt: "1 − 3/10 =", options: ["7/10", "2/10", "3/10", "1/10"], answer: "7/10", explanation: "1 = 10/10, 10 − 3 = 7 → 7/10." },
        { prompt: "2/6 + 1/6 + 2/6 =", options: ["5/6", "5/18", "4/6", "3/6"], answer: "5/6", explanation: "2 + 1 + 2 = 5." }
      ]
    },
    {
      id: "slovni-ulohy",
      title: "Slovní úlohy",
      icon: "📝",
      type: "choice",
      instructions: "Přečti si úlohu a vyber výsledek.",
      pick: "auto",
      items: [
        { prompt: "Ve třídě je 24 dětí. 2/3 z nich jsou dívky. Kolik je ve třídě dívek?", options: ["16", "8", "12", "18"], answer: "16", explanation: "24 : 3 = 8, 8 · 2 = 16." },
        { prompt: "Petr měl 30 Kč. 1/5 utratil za lízátko. Kolik stálo lízátko?", options: ["6 Kč", "5 Kč", "15 Kč", "25 Kč"], answer: "6 Kč", explanation: "30 : 5 = 6 Kč." },
        { prompt: "Cesta do školy měří 800 m. Ušel jsem už 3/4. Kolik metrů jsem ušel?", options: ["600 m", "200 m", "400 m", "750 m"], answer: "600 m", explanation: "800 : 4 = 200, 200 · 3 = 600 m." },
        { prompt: "Cesta měří 800 m, ušel jsem 3/4. Kolik metrů mi zbývá?", options: ["200 m", "600 m", "300 m", "100 m"], answer: "200 m", explanation: "Zbývá 1/4: 800 : 4 = 200 m." },
        { prompt: "Pizza má 8 dílů. Anna snědla 3/8, Tom 2/8. Jakou část snědli dohromady?", options: ["5/8", "5/16", "6/8", "1/8"], answer: "5/8", explanation: "3/8 + 2/8 = 5/8." },
        { prompt: "V sadu je 60 stromů, 1/4 jsou hrušně. Kolik je hrušní?", options: ["15", "4", "20", "240"], answer: "15", explanation: "60 : 4 = 15." }
      ]
    }
  ]
});
