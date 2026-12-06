// Test: zlomky – čtení a zápis, část z celku, porovnávání, sčítání a odčítání
// zlomků se stejným jmenovatelem, slovní úlohy. Test v týdnu od 7. 12. 2026.
School.register({
  id: "5-matematika-zlomky-test",
  sections: [
    {
      id: "pojmy",
      title: "Zlomky – zápis a pojmy",
      icon: "🍕",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Jak zapíšeme pět osmin?", options: ["5/8", "8/5", "5,8", "58"], answer: "5/8" },
        { prompt: "Jak čteme 2/3?", options: ["dvě třetiny", "tři poloviny", "dvě trojky", "třetina dvou"], answer: "dvě třetiny" },
        { prompt: "Ve zlomku 4/9 je jmenovatel:", options: ["9", "4", "13", "5"], answer: "9", explanation: "Jmenovatel je dole." },
        { prompt: "Ve zlomku 4/9 je čitatel:", options: ["4", "9", "13", "36"], answer: "4", explanation: "Čitatel je nahoře." },
        { prompt: "Čokoláda má 12 dílků, snědl jsem 5. Jakou část jsem snědl?", options: ["5/12", "12/5", "7/12", "5/7"], answer: "5/12" },
        { prompt: "Čokoláda má 12 dílků, snědl jsem 5. Jaká část zbyla?", options: ["7/12", "5/12", "12/7", "7/5"], answer: "7/12" },
        { prompt: "Který zlomek se rovná celku?", options: ["7/7", "1/7", "7/1", "6/7"], answer: "7/7" },
        { prompt: "Kolik čtvrtin má celek?", options: ["4", "2", "1", "8"], answer: "4" }
      ]
    },
    {
      id: "cast-z-celku",
      title: "Část z celku",
      icon: "🧮",
      type: "write",
      instructions: "Vypočítej a napiš jen číslo.",
      pick: "auto",
      items: [
        { prompt: "1/2 z 18 =", answer: "9", explanation: "18 : 2 = 9." },
        { prompt: "1/5 z 35 =", answer: "7", explanation: "35 : 5 = 7." },
        { prompt: "3/4 z 24 =", answer: "18", explanation: "24 : 4 = 6, 6 · 3 = 18." },
        { prompt: "2/3 z 21 =", answer: "14", explanation: "21 : 3 = 7, 7 · 2 = 14." },
        { prompt: "4/5 z 50 =", answer: "40", explanation: "50 : 5 = 10, 10 · 4 = 40." },
        { prompt: "3/8 z 40 =", answer: "15", explanation: "40 : 8 = 5, 5 · 3 = 15." },
        { prompt: "5/7 z 49 =", answer: "35", explanation: "49 : 7 = 7, 7 · 5 = 35." },
        { prompt: "7/10 z 90 =", answer: "63", explanation: "90 : 10 = 9, 9 · 7 = 63." },
        { prompt: "2/9 z 72 =", answer: "16", explanation: "72 : 9 = 8, 8 · 2 = 16." },
        { prompt: "5/6 z 48 =", answer: "40", explanation: "48 : 6 = 8, 8 · 5 = 40." }
      ]
    },
    {
      id: "porovnavani",
      title: "Porovnávání zlomků",
      icon: "⚖️",
      type: "choice",
      instructions: "Doplň znaménko <, > nebo =.",
      pick: "auto",
      items: [
        { prompt: "3/5 ___ 4/5", options: ["<", ">", "="], answer: "<" },
        { prompt: "7/9 ___ 2/9", options: [">", "<", "="], answer: ">" },
        { prompt: "6/11 ___ 6/11", options: ["=", "<", ">"], answer: "=" },
        { prompt: "8/8 ___ 1", options: ["=", "<", ">"], answer: "=" },
        { prompt: "5/6 ___ 1", options: ["<", ">", "="], answer: "<" },
        { prompt: "1/10 ___ 9/10", options: ["<", ">", "="], answer: "<" },
        { prompt: "Seřaď od největšího: 3/7, 6/7, 1/7", options: ["6/7, 3/7, 1/7", "1/7, 3/7, 6/7", "3/7, 6/7, 1/7", "6/7, 1/7, 3/7"], answer: "6/7, 3/7, 1/7" },
        { prompt: "Který zlomek je menší než 2/5?", options: ["1/5", "3/5", "4/5", "5/5"], answer: "1/5" }
      ]
    },
    {
      id: "scitani-odcitani",
      title: "Sčítání a odčítání zlomků",
      icon: "➕",
      type: "write",
      instructions: "Vypočítej. Výsledek napiš jako zlomek, např. 3/7.",
      pick: "auto",
      items: [
        { prompt: "1/7 + 4/7 =", answer: "5/7", explanation: "1 + 4 = 5." },
        { prompt: "3/8 + 2/8 =", answer: "5/8", explanation: "3 + 2 = 5." },
        { prompt: "2/9 + 5/9 =", answer: "7/9", explanation: "2 + 5 = 7." },
        { prompt: "6/10 + 3/10 =", answer: "9/10", explanation: "6 + 3 = 9." },
        { prompt: "5/6 − 2/6 =", answer: "3/6", accept: ["1/2"], explanation: "5 − 2 = 3." },
        { prompt: "9/11 − 4/11 =", answer: "5/11", explanation: "9 − 4 = 5." },
        { prompt: "7/12 − 7/12 =", answer: "0", accept: ["0/12"], explanation: "7 − 7 = 0." },
        { prompt: "1/5 + 1/5 + 1/5 =", answer: "3/5", explanation: "1 + 1 + 1 = 3." },
        { prompt: "1 − 2/5 =", answer: "3/5", explanation: "1 = 5/5, 5 − 2 = 3." },
        { prompt: "4/9 + 3/9 − 2/9 =", answer: "5/9", explanation: "4 + 3 − 2 = 5." }
      ]
    },
    {
      id: "chyby",
      title: "Najdi správný výpočet",
      icon: "🔍",
      type: "choice",
      instructions: "Vyber správně spočítaný příklad.",
      pick: "auto",
      items: [
        { prompt: "1/4 + 2/4 =", options: ["3/4", "3/8", "2/8", "3/16"], answer: "3/4", explanation: "Jmenovatel zůstává 4." },
        { prompt: "6/7 − 2/7 =", options: ["4/7", "4/0", "8/7", "4/14"], answer: "4/7", explanation: "Jmenovatel se neodčítá." },
        { prompt: "2/5 + 3/5 =", options: ["1", "5/10", "6/5", "1/5"], answer: "1", explanation: "5/5 = 1 celek." },
        { prompt: "Který výpočet je správně?", options: ["2/9 + 4/9 = 6/9", "2/9 + 4/9 = 6/18", "2/9 + 4/9 = 8/9", "2/9 + 4/9 = 6/81"], answer: "2/9 + 4/9 = 6/9", explanation: "Sčítáme jen čitatele." }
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
        { prompt: "Ve třídě je 28 žáků. 3/4 z nich jezdí na kole. Kolik žáků jezdí na kole?", options: ["21", "7", "12", "24"], answer: "21", explanation: "28 : 4 = 7, 7 · 3 = 21." },
        { prompt: "Kniha má 120 stran. Jana přečetla 2/3. Kolik stran přečetla?", options: ["80", "40", "60", "90"], answer: "80", explanation: "120 : 3 = 40, 40 · 2 = 80." },
        { prompt: "Kniha má 120 stran, Jana přečetla 2/3. Kolik stran jí zbývá?", options: ["40", "80", "60", "20"], answer: "40", explanation: "Zbývá 1/3: 120 : 3 = 40." },
        { prompt: "Táta měl 500 Kč. 1/5 dal za benzín do sekačky. Kolik zaplatil?", options: ["100 Kč", "50 Kč", "250 Kč", "400 Kč"], answer: "100 Kč", explanation: "500 : 5 = 100 Kč." },
        { prompt: "Zahrada je rozdělená na 10 záhonů. Na 3/10 je zelenina, na 4/10 květiny. Jaká část zahrady je osázená?", options: ["7/10", "7/20", "1/10", "12/10"], answer: "7/10", explanation: "3/10 + 4/10 = 7/10." },
        { prompt: "Lucka měla 9/10 litru džusu a vypila 4/10 litru. Kolik jí zbylo?", options: ["5/10 litru", "13/10 litru", "5/0 litru", "4/10 litru"], answer: "5/10 litru", explanation: "9/10 − 4/10 = 5/10." },
        { prompt: "Film trvá 2 hodiny. Viděli jsme 1/4 filmu. Kolik minut jsme viděli?", options: ["30 minut", "25 minut", "15 minut", "60 minut"], answer: "30 minut", explanation: "2 h = 120 min, 120 : 4 = 30 min." },
        { prompt: "V košíku je 36 jablek. 1/6 je nahnilých. Kolik jablek je dobrých?", options: ["30", "6", "24", "32"], answer: "30", explanation: "36 : 6 = 6 nahnilých, 36 − 6 = 30 dobrých." }
      ]
    }
  ]
});
