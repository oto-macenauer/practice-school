// Matematika 5. třída – čtverec a obdélník (vlastnosti, obvod, obsah),
// aritmetický průměr a pořadí početních operací.
School.register({
  id: "5-matematika-obvod-obsah-prumer",
  sections: [
    {
      id: "vlastnosti",
      title: "Čtverec a obdélník – vlastnosti",
      icon: "⬜",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Kolik stran má čtverec stejně dlouhých?", options: ["všechny 4", "jen 2", "žádnou", "3"], answer: "všechny 4", explanation: "Čtverec má všechny strany stejně dlouhé." },
        { prompt: "Jaké úhly má čtverec i obdélník?", options: ["pravé", "ostré", "tupé", "různé"], answer: "pravé", explanation: "Všechny čtyři úhly jsou pravé (90°)." },
        { prompt: "Které strany obdélníku jsou stejně dlouhé?", options: ["protější", "sousední", "žádné", "všechny"], answer: "protější", explanation: "Protější strany obdélníku jsou stejně dlouhé a rovnoběžné." },
        { prompt: "Jak jsou na sebe sousední strany čtverce?", options: ["kolmé", "rovnoběžné", "různoběžné, ale ne kolmé", "stejné jako úhlopříčky"], answer: "kolmé", explanation: "Svírají pravý úhel → jsou kolmé." },
        { prompt: "Čím rýsujeme pravý úhel?", options: ["trojúhelníkem s ryskou", "kružítkem", "jen pravítkem bez rysky", "úhloměrem nikdy"], answer: "trojúhelníkem s ryskou", explanation: "Ryska na trojúhelníku je kolmá k jeho delší straně." },
        { prompt: "Jak se jmenuje úsečka, která spojuje protější vrcholy?", options: ["úhlopříčka", "strana", "výška", "poloměr"], answer: "úhlopříčka", explanation: "Čtverec i obdélník mají dvě úhlopříčky." }
      ]
    },
    {
      id: "obvod",
      title: "Obvod",
      icon: "📏",
      type: "choice",
      instructions: "Obvod čtverce o = 4 · a. Obvod obdélníku o = 2 · (a + b).",
      pick: "auto",
      items: [
        { prompt: "Obvod čtverce se stranou 5 cm:", options: ["20 cm", "25 cm", "10 cm", "15 cm"], answer: "20 cm", explanation: "4 · 5 = 20 cm." },
        { prompt: "Obvod čtverce se stranou 12 m:", options: ["48 m", "144 m", "24 m", "36 m"], answer: "48 m", explanation: "4 · 12 = 48 m." },
        { prompt: "Obvod obdélníku 6 cm × 4 cm:", options: ["20 cm", "24 cm", "10 cm", "48 cm"], answer: "20 cm", explanation: "2 · (6 + 4) = 20 cm." },
        { prompt: "Obvod obdélníku 15 m × 8 m:", options: ["46 m", "120 m", "23 m", "38 m"], answer: "46 m", explanation: "2 · (15 + 8) = 46 m." },
        { prompt: "Čtverec má obvod 36 cm. Jak dlouhá je jeho strana?", options: ["9 cm", "6 cm", "12 cm", "18 cm"], answer: "9 cm", explanation: "36 : 4 = 9 cm." },
        { prompt: "Zahrada 20 m × 10 m. Kolik metrů pletiva potřebujeme na plot kolem?", options: ["60 m", "200 m", "30 m", "40 m"], answer: "60 m", explanation: "2 · (20 + 10) = 60 m." }
      ]
    },
    {
      id: "obsah",
      title: "Obsah",
      icon: "🟩",
      type: "choice",
      instructions: "Obsah čtverce S = a · a. Obsah obdélníku S = a · b. Jednotky: cm², m².",
      pick: "auto",
      items: [
        { prompt: "Obsah čtverce se stranou 5 cm:", options: ["25 cm²", "20 cm²", "10 cm²", "25 cm"], answer: "25 cm²", explanation: "5 · 5 = 25 cm²." },
        { prompt: "Obsah čtverce se stranou 9 m:", options: ["81 m²", "36 m²", "18 m²", "81 m"], answer: "81 m²", explanation: "9 · 9 = 81 m²." },
        { prompt: "Obsah obdélníku 6 cm × 4 cm:", options: ["24 cm²", "20 cm²", "10 cm²", "24 cm"], answer: "24 cm²", explanation: "6 · 4 = 24 cm²." },
        { prompt: "Obsah obdélníku 12 m × 5 m:", options: ["60 m²", "34 m²", "17 m²", "60 m"], answer: "60 m²", explanation: "12 · 5 = 60 m²." },
        { prompt: "V jakých jednotkách měříme obsah?", options: ["cm², m²", "cm, m", "kg, g", "l, ml"], answer: "cm², m²", explanation: "Obsah = čtverečné jednotky." },
        { prompt: "Pokoj 4 m × 3 m. Kolik m² koberce potřebujeme?", options: ["12 m²", "14 m²", "7 m²", "24 m²"], answer: "12 m²", explanation: "4 · 3 = 12 m²." },
        { prompt: "Obdélník má obsah 40 cm² a jednu stranu 8 cm. Jak dlouhá je druhá strana?", options: ["5 cm", "32 cm", "4 cm", "10 cm"], answer: "5 cm", explanation: "40 : 8 = 5 cm." },
        { prompt: "Co je obvod a co obsah?", options: ["obvod = délka okraje, obsah = plocha uvnitř", "obvod = plocha, obsah = okraj", "obojí je totéž", "obvod se měří v m²"], answer: "obvod = délka okraje, obsah = plocha uvnitř", explanation: "Obvod v cm/m, obsah v cm²/m²." }
      ]
    },
    {
      id: "prumer",
      title: "Aritmetický průměr",
      icon: "📊",
      type: "choice",
      instructions: "Průměr = součet všech čísel : počet čísel.",
      pick: "auto",
      items: [
        { prompt: "Průměr čísel 4, 6, 8:", options: ["6", "18", "5", "8"], answer: "6", explanation: "(4 + 6 + 8) : 3 = 18 : 3 = 6." },
        { prompt: "Průměr čísel 10, 20, 30, 40:", options: ["25", "100", "20", "30"], answer: "25", explanation: "100 : 4 = 25." },
        { prompt: "Známky 1, 2, 1, 4. Jaký je průměr?", options: ["2", "8", "1", "3"], answer: "2", explanation: "(1 + 2 + 1 + 4) : 4 = 8 : 4 = 2." },
        { prompt: "Průměr čísel 15, 25, 35:", options: ["25", "75", "20", "30"], answer: "25", explanation: "75 : 3 = 25." },
        { prompt: "Teploty za 5 dní: 2, 4, 6, 3, 5 °C. Průměrná teplota?", options: ["4 °C", "20 °C", "5 °C", "3 °C"], answer: "4 °C", explanation: "(2 + 4 + 6 + 3 + 5) : 5 = 20 : 5 = 4." },
        { prompt: "Jak vypočítáme průměr?", options: ["sečteme čísla a vydělíme jejich počtem", "vezmeme největší číslo", "odečteme nejmenší od největšího", "vynásobíme všechna čísla"], answer: "sečteme čísla a vydělíme jejich počtem", explanation: "Součet : počet." },
        { prompt: "Za 3 dny ušel Jirka 6 km, 9 km a 12 km. Kolik ušel průměrně za den?", options: ["9 km", "27 km", "6 km", "12 km"], answer: "9 km", explanation: "27 : 3 = 9 km." }
      ]
    },
    {
      id: "poradi-operaci",
      title: "Pořadí početních operací",
      icon: "🔢",
      type: "choice",
      instructions: "Nejdřív závorky, pak násobení a dělení, nakonec sčítání a odčítání.",
      pick: "auto",
      items: [
        { prompt: "2 + 3 · 4 =", options: ["14", "20", "24", "9"], answer: "14", explanation: "Nejdřív 3 · 4 = 12, pak 2 + 12 = 14." },
        { prompt: "(2 + 3) · 4 =", options: ["20", "14", "24", "9"], answer: "20", explanation: "Závorka: 5 · 4 = 20." },
        { prompt: "20 − 12 : 4 =", options: ["17", "2", "8", "5"], answer: "17", explanation: "12 : 4 = 3, 20 − 3 = 17." },
        { prompt: "(20 − 12) : 4 =", options: ["2", "17", "8", "5"], answer: "2", explanation: "8 : 4 = 2." },
        { prompt: "5 · 6 − 4 · 3 =", options: ["18", "78", "42", "6"], answer: "18", explanation: "30 − 12 = 18." },
        { prompt: "100 − 4 · (10 + 5) =", options: ["40", "1440", "90", "75"], answer: "40", explanation: "Závorka 15, 4 · 15 = 60, 100 − 60 = 40." },
        { prompt: "36 : 6 + 3 · 2 =", options: ["12", "18", "4", "15"], answer: "12", explanation: "6 + 6 = 12." },
        { prompt: "Co počítáme jako první v 8 + 2 · 5?", options: ["2 · 5", "8 + 2", "je to jedno", "zleva doprava"], answer: "2 · 5", explanation: "Násobení má přednost před sčítáním." }
      ]
    }
  ]
});
