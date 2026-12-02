// Čeština 3. třída – test: vyjmenovaná slova po B a slova příbuzná, být × bít, bílý × býlí.
// Sections pick from bigger pools, so every retake is a slightly different test.
School.register({
  id: "3-cestina-vyjmenovana-slova-b-test",
  sections: [
    {
      id: "rada",
      title: "Řada po B",
      icon: "🅱️",
      type: "choice",
      instructions: "Které slovo je vyjmenované?",
      pick: 4,
      items: [
        { prompt: "Které slovo je vyjmenované? (kdo bydlí ve městě)", options: ["obyvatel", "obilí", "obíhat", "obinadlo"], answer: "obyvatel", explanation: "Obyvatel je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (kde někdo bydlí)", options: ["příbytek", "přibít", "příbuzný", "přibrat"], answer: "příbytek", explanation: "Příbytek je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (chytrý, rychlý)", options: ["bystrý", "bič", "bizon", "bílek"], answer: "bystrý", explanation: "Bystrý je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (koňská máma)", options: ["kobyla", "kobliha", "koblížek", "kabina"], answer: "kobyla", explanation: "Kobyla je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (stůl, skříň, židle)", options: ["nábytek", "nabít", "nábřeží", "nabírat"], answer: "nábytek", explanation: "Nábytek je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (krávy na statku)", options: ["dobytek", "dobít", "dobírka", "dobírat"], answer: "dobytek", explanation: "Dobytek je vyjmenované slovo." },
        { prompt: "Které město je mezi vyjmenovanými slovy po B?", options: ["Přibyslav", "Bílina", "Brno", "Benešov"], answer: "Přibyslav", explanation: "Přibyslav je město na Vysočině." },
        { prompt: "Které slovo do řady po B nepatří?", options: ["bitva", "býk", "byt", "bylina"], answer: "bitva", explanation: "Bitva je od slova bít, píše se s i." }
      ]
    },
    {
      id: "slova",
      title: "Doplň i/í, nebo y/ý",
      icon: "✏️",
      type: "choice",
      instructions: "Vyber správné písmeno.",
      pick: 8,
      items: [
        { prompt: "pes má teplé b___dlo v boudě", options: ["y", "i"], answer: "y", explanation: "Bydlo = bydlení. Příbuzné k bydlit." },
        { prompt: "b___dlo na šplhání", options: ["i", "y"], answer: "i", explanation: "Bidlo je dlouhá tyč." },
        { prompt: "b___lá barva", options: ["í", "ý"], answer: "í", explanation: "Bílá je barva, není vyjmenované." },
        { prompt: "b___ložravec", options: ["ý", "í"], answer: "ý", explanation: "Býložravec jí býlí. Příbuzné k bylina." },
        { prompt: "zb___tek", options: ["y", "i"], answer: "y", explanation: "Zbytek = co zbylo. Příbuzné k být." },
        { prompt: "ob___dlí", options: ["y", "i"], answer: "y", explanation: "Obydlí = kde bydlíme. Příbuzné k bydlit." },
        { prompt: "b___čík", options: ["ý", "í"], answer: "ý", explanation: "Býčík je malý býk." },
        { prompt: "b___cí souprava", options: ["i", "y"], answer: "i", explanation: "Na bicí se bubnuje – tluče. Od slova bít." },
        { prompt: "pob___t u moře", options: ["y", "i"], answer: "y", explanation: "Pobyt = někde být. Příbuzné k být." },
        { prompt: "b___tový dům", options: ["y", "i"], answer: "y", explanation: "Bytový – příbuzné k byt." },
        { prompt: "ob___lí na poli", options: ["i", "y"], answer: "i", explanation: "Obilí není vyjmenované slovo." },
        { prompt: "b___strozraký", options: ["y", "i"], answer: "y", explanation: "Bystrozraký = má bystré oči. Příbuzné k bystrý." },
        { prompt: "ob___čejný den", options: ["y", "i"], answer: "y", explanation: "Obyčejný – příbuzné k obyčej." },
        { prompt: "nab___t baterku", options: ["í", "ý"], answer: "í", explanation: "Nabít baterku – dát do ní proud. Od slova bít." },
        { prompt: "nab___t odvahu", options: ["ý", "í"], answer: "ý", explanation: "Nabýt = získat. Příbuzné k být." }
      ]
    },
    {
      id: "vety",
      title: "Vyjmenovaná slova ve větách",
      icon: "📖",
      type: "choice",
      instructions: "Doplň správná písmena.",
      pick: 5,
      items: [
        { prompt: "Strýc b___dlí na vesnici a chová dob___tek.", options: ["y, y", "i, i", "y, i", "i, y"], answer: "y, y", explanation: "Bydlí (bydlit), dobytek – vyjmenovaná slova." },
        { prompt: "Kob___la se pásla na louce plné b___lin.", options: ["y, y", "i, i", "y, i", "i, y"], answer: "y, y", explanation: "Kobyla, bylina – vyjmenovaná slova." },
        { prompt: "Hodiny na věži odb___ly poledne.", options: ["i", "y"], answer: "i", explanation: "Hodiny odbíjejí – tlučou. Od slova bít." },
        { prompt: "Na stole leží b___lý ubrus.", options: ["í", "ý"], answer: "í", explanation: "Bílý je barva." },
        { prompt: "Z dortu zb___l jen malý kousek.", options: ["y", "i"], answer: "y", explanation: "Zbyl = zůstal. Příbuzné k být." },
        { prompt: "Kluci se zb___li kvůli hračce.", options: ["i", "y"], answer: "i", explanation: "Zbili se = zmlátili se. Od slova bít." },
        { prompt: "Ob___vatelé města slavili svátek.", options: ["y", "i"], answer: "y", explanation: "Obyvatel – vyjmenované slovo." },
        { prompt: "Pes je b___strý a rychle se učí.", options: ["y", "i"], answer: "y", explanation: "Bystrý – vyjmenované slovo." },
        { prompt: "Na pastvě stál velký b___k.", options: ["ý", "í"], answer: "ý", explanation: "Býk – vyjmenované slovo." },
        { prompt: "Táta přib___l obraz na zeď.", options: ["i", "y"], answer: "i", explanation: "Přibil hřebíkem – tloukl. Od slova bít." },
        { prompt: "Do třídy přib___l nový žák.", options: ["y", "i"], answer: "y", explanation: "Přibyl = je o jednoho víc. Příbuzné k být." }
      ]
    },
    {
      id: "pribuzna",
      title: "Slova příbuzná",
      icon: "🌳",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: 3,
      items: [
        { prompt: "Které slovo je příbuzné ke slovu bydlit?", options: ["obydlí", "bidlo", "bitka", "bílý"], answer: "obydlí", explanation: "Obydlí = kde bydlíme." },
        { prompt: "Které slovo je příbuzné ke slovu být?", options: ["pobyt", "bitva", "bič", "bít"], answer: "pobyt", explanation: "Pobyt = být někde nějakou dobu." },
        { prompt: "Které slovo je příbuzné ke slovu kobyla?", options: ["kobylka", "kobliha", "kabelka", "kabát"], answer: "kobylka", explanation: "Kobylka je malá kobyla (i hmyz)." },
        { prompt: "Které slovo NENÍ příbuzné ke slovu být?", options: ["odbít", "zbytek", "pobyt", "přibýt"], answer: "odbít", explanation: "Odbít = udeřit, od slova bít." },
        { prompt: "Které slovo NENÍ příbuzné ke slovu bylina?", options: ["bílek", "býlí", "bylinka", "býložravec"], answer: "bílek", explanation: "Bílek je bílá část vajíčka." }
      ]
    }
  ]
});
