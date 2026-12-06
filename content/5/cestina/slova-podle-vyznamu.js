// Čeština 5. třída – druhy slov podle významu: slova jednoznačná a mnohoznačná,
// synonyma, antonyma, homonyma, slova nadřazená a podřazená, citově zabarvená.
School.register({
  id: "5-cestina-slova-podle-vyznamu",
  sections: [
    {
      id: "pojmy",
      title: "Co je co?",
      icon: "📚",
      type: "choice",
      instructions: "Vyber správný pojem.",
      pick: "auto",
      items: [
        { prompt: "Slova souznačná (stejný nebo podobný význam) jsou:", options: ["synonyma", "antonyma", "homonyma", "citoslovce"], answer: "synonyma", explanation: "Např. hezký – pěkný." },
        { prompt: "Slova opačného významu jsou:", options: ["antonyma", "synonyma", "homonyma", "příslovce"], answer: "antonyma", explanation: "Např. velký – malý." },
        { prompt: "Slova, která znějí a píšou se stejně, ale mají různý význam, jsou:", options: ["homonyma", "synonyma", "antonyma", "slova příbuzná"], answer: "homonyma", explanation: "Např. kolej (vlaková × studentská)." },
        { prompt: "Slovo, které má jen jeden význam, je:", options: ["jednoznačné", "mnohoznačné", "citově zabarvené", "nadřazené"], answer: "jednoznačné", explanation: "Např. tužka, kladivo, pondělí." },
        { prompt: "Slovo, které má více významů, je:", options: ["mnohoznačné", "jednoznačné", "spisovné", "zdrobnělé"], answer: "mnohoznačné", explanation: "Např. koruna (stromu, královská, peníze)." },
        { prompt: "Slova jako „sluníčko, pejsek, babička“ jsou:", options: ["citově zabarvená", "nadřazená", "jednoznačná", "homonyma"], answer: "citově zabarvená", explanation: "Zdrobněliny vyjadřují kladný cit." }
      ]
    },
    {
      id: "synonyma",
      title: "Synonyma",
      icon: "🟰",
      type: "choice",
      instructions: "Najdi slovo s podobným významem.",
      pick: "auto",
      items: [
        { prompt: "hezký", options: ["pěkný", "ošklivý", "hezoun", "veselý"], answer: "pěkný" },
        { prompt: "rychle", options: ["hbitě", "pomalu", "rychlík", "brzy"], answer: "hbitě" },
        { prompt: "kluk", options: ["chlapec", "holka", "táta", "kamarádka"], answer: "chlapec" },
        { prompt: "smutný", options: ["zarmoucený", "veselý", "smát se", "rozzlobený"], answer: "zarmoucený" },
        { prompt: "mluvit", options: ["hovořit", "mlčet", "poslouchat", "psát"], answer: "hovořit" },
        { prompt: "dům", options: ["stavení", "byt", "dvůr", "střecha"], answer: "stavení" }
      ]
    },
    {
      id: "antonyma",
      title: "Antonyma",
      icon: "↔️",
      type: "choice",
      instructions: "Najdi slovo opačného významu.",
      pick: "auto",
      items: [
        { prompt: "velký", options: ["malý", "obrovský", "veliký", "široký"], answer: "malý" },
        { prompt: "den", options: ["noc", "ráno", "týden", "poledne"], answer: "noc" },
        { prompt: "otevřít", options: ["zavřít", "odemknout", "vejít", "otočit"], answer: "zavřít" },
        { prompt: "nahoře", options: ["dole", "uvnitř", "vedle", "venku"], answer: "dole" },
        { prompt: "pravda", options: ["lež", "jistota", "pravdivý", "skutečnost"], answer: "lež" },
        { prompt: "smát se", options: ["plakat", "usmívat se", "chechtat se", "mluvit"], answer: "plakat" }
      ]
    },
    {
      id: "homonyma-mnohoznacna",
      title: "Homonyma a mnohoznačná slova",
      icon: "🔀",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Které slovo je homonymum (dva různé významy)?", options: ["kolej", "stůl", "jablko", "pondělí"], answer: "kolej", explanation: "kolej vlaková × kolej, kde bydlí studenti." },
        { prompt: "Které slovo je mnohoznačné?", options: ["koruna", "tužka", "mrkev", "středa"], answer: "koruna", explanation: "koruna stromu, královská, peníze." },
        { prompt: "Které slovo je jednoznačné?", options: ["kladivo", "list", "hlava", "oko"], answer: "kladivo", explanation: "Kladivo má jen jeden význam." },
        { prompt: "Ve které větě znamená „list“ část rostliny?", options: ["Ze stromu spadl list.", "Napsal jsem dopis na list papíru.", "Ukaž mi list v sešitě.", "Koupil jsem si jízdní list."], answer: "Ze stromu spadl list." },
        { prompt: "„Oko“ v síti, oko jako část těla, oko na polévce. Slovo oko je:", options: ["mnohoznačné", "jednoznačné", "antonymum", "citoslovce"], answer: "mnohoznačné" }
      ]
    },
    {
      id: "nadrazena",
      title: "Slova nadřazená a podřazená",
      icon: "🌳",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Které slovo je nadřazené slovům „jablko, hruška, švestka“?", options: ["ovoce", "zelenina", "strom", "sad"], answer: "ovoce" },
        { prompt: "Které slovo je nadřazené slovům „pes, kočka, kráva“?", options: ["zvířata", "ptáci", "hmyz", "rostliny"], answer: "zvířata" },
        { prompt: "Které slovo je podřazené slovu „nábytek“?", options: ["skříň", "dům", "kuchyně", "koberec na zdi"], answer: "skříň" },
        { prompt: "Které slovo NEPATŘÍ mezi podřazená slovu „nástroje“?", options: ["jablko", "kladivo", "pila", "šroubovák"], answer: "jablko" },
        { prompt: "Které slovo je nadřazené slovům „růže, tulipán, sedmikráska“?", options: ["květiny", "stromy", "keře", "houby"], answer: "květiny" }
      ]
    },
    {
      id: "citove",
      title: "Citově zabarvená slova",
      icon: "💗",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Které slovo je citově zabarvené (zdrobnělina)?", options: ["kočička", "kočka", "kocour", "zvíře"], answer: "kočička" },
        { prompt: "Které slovo vyjadřuje záporný cit (hanlivě)?", options: ["psisko", "pes", "pejsek", "štěně"], answer: "psisko" },
        { prompt: "Které slovo je citově NEzabarvené (neutrální)?", options: ["ruka", "ručička", "pracička", "ručka"], answer: "ruka" },
        { prompt: "Zdrobnělina slova „dům“ je:", options: ["domeček", "domov", "domácí", "dómy"], answer: "domeček" }
      ]
    }
  ]
});
