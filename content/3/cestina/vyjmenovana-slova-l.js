// Čeština 3. třída – vyjmenovaná slova po L a slova příbuzná, zákeřné dvojice (mlýn × mlít, blýská se × blízká, lyska × líska).
School.register({
  id: "3-cestina-vyjmenovana-slova-l",
  sections: [
    {
      id: "rada-l",
      title: "Vyjmenovaná slova po L",
      icon: "🎿",
      type: "choice",
      instructions: "slyšet, mlýn, blýskat se, polykat, plynout, plýtvat, vzlykat, lysý, lýtko, lýko, lyže, pelyněk, plyš. Které slovo je vyjmenované?",
      pick: "auto",
      items: [
        { prompt: "Které slovo je vyjmenované? (melou se v něm zrna)", options: ["mlýn", "mlíko", "mísa", "lis"], answer: "mlýn", explanation: "Mlýn patří mezi vyjmenovaná slova po L." },
        { prompt: "Které slovo je vyjmenované? (jezdíme na nich po sněhu)", options: ["lyže", "líce", "lilie", "lišky"], answer: "lyže", explanation: "Lyže je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (bez vlasů)", options: ["lysý", "líný", "lihový", "listový"], answer: "lysý", explanation: "Lysý = bez vlasů nebo bez srsti." },
        { prompt: "Které slovo je vyjmenované? (část nohy)", options: ["lýtko", "loket", "líčko", "lícní kost"], answer: "lýtko", explanation: "Lýtko je vzadu na noze pod kolenem." },
        { prompt: "Které slovo je vyjmenované? (měkká látka)", options: ["plyš", "plíce", "plech", "plíšek"], answer: "plyš", explanation: "Plyš je měkká látka, třeba na medvídky." },
        { prompt: "Které slovo je vyjmenované? (slyšíme ušima)", options: ["slyšet", "slibovat", "slintat", "slídit"], answer: "slyšet", explanation: "Slyšet je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (hořká bylina)", options: ["pelyněk", "pelikán", "lilek", "lípa"], answer: "pelyněk", explanation: "Pelyněk je léčivá hořká bylina." },
        { prompt: "Které slovo je vyjmenované? (vrstva pod kůrou stromu)", options: ["lýko", "lískový", "líheň", "lizátko"], answer: "lýko", explanation: "Lýko je pod kůrou stromu." },
        { prompt: "Které slovo je vyjmenované? (tiše plakat)", options: ["vzlykat", "vzlétnout", "vzít", "slibovat"], answer: "vzlykat", explanation: "Vzlykat = tiše, přerývaně plakat." },
        { prompt: "Které slovo je vyjmenované? (zbytečně utrácet)", options: ["plýtvat", "plivat", "plížit", "plískat"], answer: "plýtvat", explanation: "Plýtvat = zbytečně spotřebovat." },
        { prompt: "Kolik je vyjmenovaných slov po L?", options: ["13", "10", "12", "15"], answer: "13", explanation: "slyšet, mlýn, blýskat se, polykat, plynout, plýtvat, vzlykat, lysý, lýtko, lýko, lyže, pelyněk, plyš." },
        { prompt: "Které slovo do řady po L nepatří? (lyže, lýko…)", options: ["líska", "lyže", "lýko", "lýtko"], answer: "líska", explanation: "Líska je keř s oříšky, píše se s í." },
        { prompt: "Které slovo do řady po L nepatří? (mlýn, plyš…)", options: ["mlít", "mlýn", "plyš", "plynout"], answer: "mlít", explanation: "Mlít není vyjmenované slovo, píše se s í." }
      ]
    },
    {
      id: "slova",
      title: "Doplň i/í, nebo y/ý",
      icon: "✏️",
      type: "choice",
      instructions: "Je to vyjmenované nebo příbuzné slovo? Pak píšeš y/ý.",
      pick: "auto",
      items: [
        { prompt: "ml___n", options: ["ý", "í"], answer: "ý", explanation: "Vyjmenované slovo mlýn." },
        { prompt: "ml___nář", options: ["y", "i"], answer: "y", explanation: "Mlynář pracuje ve mlýně. Příbuzné k mlýn." },
        { prompt: "ml___t mouku", options: ["í", "ý"], answer: "í", explanation: "Mlít není vyjmenované slovo." },
        { prompt: "sl___šet", options: ["y", "i"], answer: "y", explanation: "Vyjmenované slovo slyšet." },
        { prompt: "l___žař", options: ["y", "i"], answer: "y", explanation: "Lyžař jezdí na lyžích. Příbuzné k lyže." },
        { prompt: "l___ška", options: ["i", "y"], answer: "i", explanation: "Liška není vyjmenované slovo." },
        { prompt: "pl___šový medvídek", options: ["y", "i"], answer: "y", explanation: "Plyšový – příbuzné k plyš." },
        { prompt: "pl___ce", options: ["í", "ý"], answer: "í", explanation: "Plíce dýchají. Není vyjmenované slovo." },
        { prompt: "pol___kat", options: ["y", "i"], answer: "y", explanation: "Vyjmenované slovo polykat." },
        { prompt: "pl___n", options: ["y", "i"], answer: "y", explanation: "Plyn – příbuzné k plynout." },
        { prompt: "l___sina", options: ["y", "i"], answer: "y", explanation: "Lysina – příbuzné k lysý." },
        { prompt: "l___pa", options: ["í", "ý"], answer: "í", explanation: "Lípa je strom, není vyjmenované slovo." },
        { prompt: "bl___skavice", options: ["y", "i"], answer: "y", explanation: "Blýskavice je blesk. Příbuzné k blýskat se." },
        { prompt: "l___kový košík", options: ["ý", "í"], answer: "ý", explanation: "Lýkový – příbuzné k lýko." },
        { prompt: "vzl___kot", options: ["y", "i"], answer: "y", explanation: "Vzlykot – příbuzné k vzlykat." },
        { prompt: "pl___tvání", options: ["ý", "í"], answer: "ý", explanation: "Plýtvání – příbuzné k plýtvat." },
        { prompt: "kl___č", options: ["í", "ý"], answer: "í", explanation: "Klíč není vyjmenované slovo." },
        { prompt: "pel___něk", options: ["y", "i"], answer: "y", explanation: "Vyjmenované slovo pelyněk." }
      ]
    },
    {
      id: "ve-vetach",
      title: "Vyjmenovaná slova ve větách",
      icon: "📖",
      type: "choice",
      instructions: "Doplň správné písmeno.",
      pick: "auto",
      items: [
        { prompt: "V údolí u řeky stál starý ml___n.", options: ["ý", "í"], answer: "ý", explanation: "Mlýn – vyjmenované slovo." },
        { prompt: "Ve mlýně bylo sl___šet vítr.", options: ["y", "i"], answer: "y", explanation: "Slyšet – vyjmenované slovo." },
        { prompt: "Na obloze se začalo bl___skat.", options: ["ý", "í"], answer: "ý", explanation: "Blýskat se – vyjmenované slovo." },
        { prompt: "Pes se bál a tiše vzl___kal.", options: ["y", "i"], answer: "y", explanation: "Vzlykat – vyjmenované slovo." },
        { prompt: "Mlynář nemohl ze strachu pol___kat.", options: ["y", "i"], answer: "y", explanation: "Polykat – vyjmenované slovo." },
        { prompt: "Z pytle vykukovala l___sá myš.", options: ["y", "i"], answer: "y", explanation: "Lysá – vyjmenované slovo lysý." },
        { prompt: "Pepa si protáhl unavené l___tko.", options: ["ý", "í"], answer: "ý", explanation: "Lýtko – vyjmenované slovo." },
        { prompt: "Čas tu bude pl___nout klidně dál.", options: ["y", "i"], answer: "y", explanation: "Plynout – vyjmenované slovo." },
        { prompt: "Nesmíme pl___tvat vodou.", options: ["ý", "í"], answer: "ý", explanation: "Plýtvat – vyjmenované slovo." },
        { prompt: "Kočka l___že mléko z misky.", options: ["í", "ý"], answer: "í", explanation: "Líže – od slova lízat. Není vyjmenované." },
        { prompt: "V zimě jezdíme na l___žích.", options: ["y", "i"], answer: "y", explanation: "Lyže – vyjmenované slovo." },
        { prompt: "Na pasece rostla l___ska s oříšky.", options: ["í", "y"], answer: "í", explanation: "Líska je keř s oříšky." }
      ]
    },
    {
      id: "dvojice",
      title: "Zákeřné dvojice",
      icon: "⚠️",
      type: "choice",
      instructions: "mlýn × mlít, blýská se × blízká, lyska × líska, lyže × líže. Co to slovo znamená?",
      pick: "auto",
      items: [
        { prompt: "Mlynář bude ml___t obilí.", options: ["í", "ý"], answer: "í", explanation: "Mlít – dělat z obilí mouku. Není vyjmenované." },
        { prompt: "Obilí vezeme do ml___na.", options: ["ý", "í"], answer: "ý", explanation: "Mlýn – budova, kde se mele. Vyjmenované slovo." },
        { prompt: "Venku hřmí a bl___ská se.", options: ["ý", "í"], answer: "ý", explanation: "Blýská se – blesky. Vyjmenované slovo." },
        { prompt: "Škola je bl___zko našeho domu.", options: ["í", "ý"], answer: "í", explanation: "Blízko – nedaleko. Není vyjmenované." },
        { prompt: "Bl___ží se zima.", options: ["í", "ý"], answer: "í", explanation: "Blíží se – je čím dál blíž. Není vyjmenované." },
        { prompt: "Na rybníku plave černá l___ska.", options: ["y", "í"], answer: "y", explanation: "Lyska je vodní pták s bílou lysinou na hlavě." },
        { prompt: "Veverka sbírá oříšky z l___sky.", options: ["í", "y"], answer: "í", explanation: "Líska je keř s lískovými oříšky." },
        { prompt: "Pes mi l___že ruku.", options: ["í", "y"], answer: "í", explanation: "Líže – od slova lízat." },
        { prompt: "Táta mi koupil nové l___že.", options: ["y", "í"], answer: "y", explanation: "Lyže – jezdíme na nich po sněhu." },
        { prompt: "Které slovo píšeme s y?", options: ["mlýn", "mlít", "blízko", "líska"], answer: "mlýn", explanation: "Mlýn je vyjmenované slovo." },
        { prompt: "Které slovo píšeme s í?", options: ["blízká", "blýská se", "lyska", "lyže"], answer: "blízká", explanation: "Blízká = nedaleko. Není vyjmenované." }
      ]
    },
    {
      id: "pribuzna",
      title: "Slova příbuzná",
      icon: "🌳",
      type: "choice",
      instructions: "Příbuzná slova mají stejný kořen a podobný význam.",
      pick: "auto",
      items: [
        { prompt: "Které slovo je příbuzné ke slovu mlýn?", options: ["mlynář", "mlít", "mléko", "mlha"], answer: "mlynář", explanation: "Mlynář pracuje ve mlýně." },
        { prompt: "Které slovo je příbuzné ke slovu lyže?", options: ["lyžař", "líže", "liška", "líný"], answer: "lyžař", explanation: "Lyžař jezdí na lyžích." },
        { prompt: "Které slovo je příbuzné ke slovu plynout?", options: ["plyn", "plivat", "plíce", "plíšek"], answer: "plyn", explanation: "Plyn i plynout mají kořen plyn-." },
        { prompt: "Které slovo je příbuzné ke slovu lysý?", options: ["lysina", "líska", "lis", "list"], answer: "lysina", explanation: "Lysina = místo bez vlasů." },
        { prompt: "Které slovo je příbuzné ke slovu slyšet?", options: ["neslyšící", "slibovat", "slívka", "slimák"], answer: "neslyšící", explanation: "Neslyšící člověk neslyší." },
        { prompt: "Které slovo je příbuzné ke slovu polykat?", options: ["spolknout", "políčko", "polibek", "polštář"], answer: "spolknout", explanation: "Spolknout i polykat – jídlo jde do krku." },
        { prompt: "Které slovo je příbuzné ke slovu plyš?", options: ["plyšák", "plíšek", "plíce", "plivat"], answer: "plyšák", explanation: "Plyšák je hračka z plyše." },
        { prompt: "Které slovo NENÍ příbuzné k mlýn?", options: ["mlít", "mlynář", "mlýnek", "mlynářka"], answer: "mlít", explanation: "Mlít se píše s í, není to vyjmenované slovo." },
        { prompt: "Které slovo NENÍ příbuzné k blýskat se?", options: ["blízko", "blýskavice", "blýskavý", "zablýsknout se"], answer: "blízko", explanation: "Blízko = nedaleko. Píše se s í." }
      ]
    },
    {
      id: "pocitani",
      title: "Kolik slov po L?",
      icon: "🔢",
      type: "choice",
      instructions: "Spočítej ve větě vyjmenovaná a příbuzná slova po L (slova s ly, lý).",
      pick: "auto",
      items: [
        { prompt: "V údolí stál starý mlýn.", options: ["1", "0", "2", "3"], answer: "1", explanation: "mlýn" },
        { prompt: "Mlynář slyšel, jak se venku blýská.", options: ["3", "1", "2", "4"], answer: "3", explanation: "mlynář, slyšel, blýská" },
        { prompt: "Pes začal tiše vzlykat.", options: ["1", "0", "2", "3"], answer: "1", explanation: "vzlykat" },
        { prompt: "Mlynář sotva dokázal polykat chleba.", options: ["2", "1", "3", "0"], answer: "2", explanation: "mlynář, polykat" },
        { prompt: "Na zahradě rostl pelyněk a lýkovec.", options: ["2", "1", "3", "0"], answer: "2", explanation: "pelyněk, lýkovec" },
        { prompt: "Nad lesem svítil měsíc.", options: ["0", "1", "2", "3"], answer: "0", explanation: "Žádné slovo po L tu není." },
        { prompt: "Lyžař si koupil plyšového medvídka.", options: ["2", "1", "3", "0"], answer: "2", explanation: "lyžař, plyšového" },
        { prompt: "Lysý krtek vylezl na vzduch.", options: ["1", "0", "2", "3"], answer: "1", explanation: "lysý" }
      ]
    }
  ]
});
