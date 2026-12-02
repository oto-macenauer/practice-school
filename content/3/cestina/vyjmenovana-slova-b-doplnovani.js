// Čeština 3. třída – test: doplňování i/y po B ve slovních spojeních a větách (podle listů z učebnice).
// Every gap has enough context for exactly one spelling (no bare "b___dlo" that fits bydlo and bidlo).
School.register({
  id: "3-cestina-vyjmenovana-slova-b-doplnovani",
  sections: [
    {
      id: "spojeni",
      title: "Doplň i/í, nebo y/ý",
      icon: "✏️",
      type: "choice",
      instructions: "Je to vyjmenované nebo příbuzné slovo? Pak píšeš y/ý.",
      pick: 10,
      items: [
        { prompt: "večer nab___l pušku", options: ["i", "y"], answer: "i", explanation: "Nabil pušku – nabít, od slova bít." },
        { prompt: "pokrývač pob___jel střechu", options: ["í", "ý"], answer: "í", explanation: "Pobíjel střechu – tloukl kladívkem. Od slova bít." },
        { prompt: "můžete u nás pob___t", options: ["ý", "í"], answer: "ý", explanation: "Pobýt = být u někoho. Příbuzné k být." },
        { prompt: "krab___ce hraček", options: ["i", "y"], answer: "i", explanation: "Krabice není vyjmenované slovo." },
        { prompt: "říčka B___střička", options: ["y", "i"], answer: "y", explanation: "Bystřička je bystrá říčka. Příbuzné k bystrý." },
        { prompt: "v ohradě se pase b___k", options: ["ý", "í"], answer: "ý", explanation: "Býk – vyjmenované slovo." },
        { prompt: "malý b___ček se pase", options: ["ý", "í"], answer: "ý", explanation: "Býček je malý býk." },
        { prompt: "hb___tě vyskočil", options: ["i", "y"], answer: "i", explanation: "Hbitě = rychle. Hbitý není vyjmenované slovo." },
        { prompt: "nezb___lo nám nic", options: ["y", "i"], answer: "y", explanation: "Nezbylo = nezůstalo. Příbuzné k být." },
        { prompt: "horská b___střina", options: ["y", "i"], answer: "y", explanation: "Bystřina je rychlý potok. Příbuzné k bystrý." },
        { prompt: "neob___čejná příhoda", options: ["y", "i"], answer: "y", explanation: "Neobyčejná – příbuzné k obyčej." },
        { prompt: "ab___ nám nic nechybělo", options: ["y", "i"], answer: "y", explanation: "Aby – příbuzné k být." },
        { prompt: "kdyb___ se tudy vracel", options: ["y", "i"], answer: "y", explanation: "Kdyby – příbuzné k být." },
        { prompt: "b___t se pěstmi", options: ["í", "ý"], answer: "í", explanation: "Bít se = prát se. Od slova bít." },
        { prompt: "budeme vyb___rat dárky", options: ["í", "ý"], answer: "í", explanation: "Vybírat není vyjmenované slovo." },
        { prompt: "ob___tný přívěs", options: ["y", "i"], answer: "y", explanation: "Obytný přívěs – dá se v něm bydlet. Příbuzné k bydlit." },
        { prompt: "Katka odeb___rá Sluníčko", options: ["í", "ý"], answer: "í", explanation: "Odebírat není vyjmenované slovo." },
        { prompt: "budeš se hrb___t nad knihami", options: ["i", "y"], answer: "i", explanation: "Hrbit se – dělat hrb. Není vyjmenované." },
        { prompt: "v úřadě sedí b___rokrat", options: ["y", "i"], answer: "y", explanation: "Byrokrat je cizí slovo – píše se s y, to si pamatuj." },
        { prompt: "v pokoji je velký b___nec", options: ["i", "y"], answer: "i", explanation: "Binec = nepořádek. Není vyjmenované slovo." },
        { prompt: "hráli jsme odb___jenou", options: ["í", "ý"], answer: "í", explanation: "Odbíjená – míč se odbíjí. Od slova bít." },
        { prompt: "nová nab___ječka na mobil", options: ["í", "ý"], answer: "í", explanation: "Nabíječka nabíjí baterku. Od slova bít." },
        { prompt: "b___valý učitel je v penzi", options: ["ý", "í"], answer: "ý", explanation: "Bývalý = dřív byl. Příbuzné k být." },
        { prompt: "ze sklenice ub___lo medu", options: ["y", "i"], answer: "y", explanation: "Ubylo = je ho méně. Příbuzné k být." },
        { prompt: "dýchací trub___ce", options: ["i", "y"], answer: "i", explanation: "Trubice není vyjmenované slovo." },
        { prompt: "bab___ččiny buchty", options: ["i", "y"], answer: "i", explanation: "Babička není vyjmenované slovo." },
        { prompt: "pozb___l zdravý rozum", options: ["y", "i"], answer: "y", explanation: "Pozbyl = ztratil. Příbuzné k být." },
        { prompt: "chudák žil b___dný život", options: ["í", "ý"], answer: "í", explanation: "Bídný = chudý, smutný. Bída není vyjmenované slovo." },
        { prompt: "děda b___dlel na vesnici", options: ["y", "i"], answer: "y", explanation: "Bydlel – příbuzné k bydlit." },
        { prompt: "pohodlně se ub___tovali", options: ["y", "i"], answer: "y", explanation: "Ubytovat se – najít si bydlení. Příbuzné k byt." },
        { prompt: "turistická ub___tovna", options: ["y", "i"], answer: "y", explanation: "Ubytovna – příbuzné k byt." },
        { prompt: "kob___lka skáče v trávě", options: ["y", "i"], answer: "y", explanation: "Kobylka – příbuzné ke kobyla." },
        { prompt: "rozb___tý hrnek", options: ["i", "y"], answer: "i", explanation: "Rozbitý – od slova bít." },
        { prompt: "b___strozraký orel", options: ["y", "i"], answer: "y", explanation: "Bystrozraký – příbuzné k bystrý." },
        { prompt: "Přib___slav leží na Vysočině", options: ["y", "i"], answer: "y", explanation: "Přibyslav – vyjmenované slovo." },
        { prompt: "koupili nový náb___tek", options: ["y", "i"], answer: "y", explanation: "Nábytek – vyjmenované slovo." },
        { prompt: "b___č na koně", options: ["i", "y"], answer: "i", explanation: "Bič není vyjmenované slovo." },
        { prompt: "rytíři svedli velkou b___tvu", options: ["i", "y"], answer: "i", explanation: "Bitva – tam se bije. Od slova bít." }
      ]
    },
    {
      id: "dve-mezery",
      title: "Dvě mezery",
      icon: "✌️",
      type: "choice",
      instructions: "Doplň obě písmena popořadě.",
      pick: 4,
      items: [
        { prompt: "osedlaná b___lá kob___la", options: ["í, y", "ý, y", "í, i", "ý, i"], answer: "í, y", explanation: "Bílá je barva, kobyla je vyjmenované slovo." },
        { prompt: "Neb___l b___ tam sám.", options: ["y, y", "i, i", "y, i", "i, y"], answer: "y, y", explanation: "Nebyl i by – příbuzné k být." },
        { prompt: "Kdyb___ b___lo hezky, šli bychom ven.", options: ["y, y", "i, i", "y, i", "i, y"], answer: "y, y", explanation: "Kdyby i bylo – příbuzné k být." },
        { prompt: "B___k b___l kopytem do země.", options: ["ý, i", "ý, y", "í, i", "í, y"], answer: "ý, i", explanation: "Býk je vyjmenované slovo. Bil kopytem = tloukl, od slova bít." },
        { prompt: "Ob___vatelé b___dlí v paneláku.", options: ["y, y", "i, i", "y, i", "i, y"], answer: "y, y", explanation: "Obyvatel i bydlí jsou vyjmenovaná a příbuzná slova." },
        { prompt: "Kovář b___l kladivem, ab___ ohnul železo.", options: ["i, y", "y, y", "i, i", "y, i"], answer: "i, y", explanation: "Bil kladivem – od slova bít. Aby – příbuzné k být." },
        { prompt: "Na b___lé zdi b___la skvrna.", options: ["í, y", "ý, y", "í, i", "ý, i"], answer: "í, y", explanation: "Bílá je barva. Byla – od slova být." },
        { prompt: "Hodiny odb___ly, když jsme b___li doma.", options: ["i, y", "y, y", "i, i", "y, i"], answer: "i, y", explanation: "Hodiny odbíjí – tlučou, od bít. Byli doma – od být." },
        { prompt: "Strýc chová dob___tek a suší b___linky.", options: ["y, y", "i, i", "y, i", "i, y"], answer: "y, y", explanation: "Dobytek i bylinky jsou vyjmenovaná a příbuzná slova." }
      ]
    },
    {
      id: "byt-bit",
      title: "Být, nebo bít?",
      icon: "🤔",
      type: "choice",
      instructions: "Být = existovat, někde být. Bít = tlouct, udeřit.",
      pick: 6,
      items: [
        { prompt: "Do třídy přib___l nový žák.", options: ["y", "i"], answer: "y", explanation: "Přibyl = je o jednoho víc. Příbuzné k být." },
        { prompt: "Táta přib___l poličku na zeď.", options: ["i", "y"], answer: "i", explanation: "Přibil hřebíkem – tloukl. Od slova bít." },
        { prompt: "Musím dob___t mobil, je vybitý.", options: ["í", "ý"], answer: "í", explanation: "Dobít baterku – od slova bít." },
        { prompt: "Chci b___t hasičem.", options: ["ý", "í"], answer: "ý", explanation: "Být hasičem – od slova být." },
        { prompt: "Srdce mi b___je rychle.", options: ["i", "y"], answer: "i", explanation: "Srdce bije – tluče. Od slova bít." },
        { prompt: "Na stole zb___l poslední koláč.", options: ["y", "i"], answer: "y", explanation: "Zbyl = zůstal. Příbuzné k být." },
        { prompt: "Kuchař rozb___l vejce do mísy.", options: ["i", "y"], answer: "i", explanation: "Rozbil – od slova bít." },
        { prompt: "Na horách jsme pob___li týden.", options: ["y", "i"], answer: "y", explanation: "Pobyli = byli tam. Příbuzné k být." },
        { prompt: "Brankář odb___l míč do autu.", options: ["i", "y"], answer: "i", explanation: "Odbil míč – udeřil do něj. Od slova bít." },
        { prompt: "Po zimě ub___lo sněhu.", options: ["y", "i"], answer: "y", explanation: "Ubylo = je ho méně. Příbuzné k být." },
        { prompt: "Zvony b___jí na poplach.", options: ["i", "y"], answer: "i", explanation: "Zvony bijí – zvoní údery. Od slova bít." },
        { prompt: "Pohádka b___la o drakovi.", options: ["y", "i"], answer: "y", explanation: "Byla – od slova být." }
      ]
    }
  ]
});
