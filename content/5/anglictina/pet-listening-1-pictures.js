// PET Listening Part 1: a short conversation and three pictures. All three things are mentioned –
// listen for what people reject, change or still need ("I wanted…, but…", "in the end…").
// Numbers and times are written as words in `say` so speech synthesis reads them naturally.
School.register({
  id: "5-anglictina-pet-listening-1-pictures",
  sections: [
    {
      id: "pictures",
      title: "Listen and choose the picture",
      icon: "🎧",
      type: "choice",
      instructions: "Listen twice. Then choose the correct picture.",
      pick: "auto",
      items: [
        {
          say: "Mum, what should I take to Lily's picnic? — Well, she's got lots of pizza already, and her dad's making a cake. Why don't you take some fruit? — Good idea. I'll take some apples.",
          prompt: "What will the boy take to the picnic?", options: ["🍕", "🍰", "🍎"], answer: "🍎",
          explanation: "Pizza a dort už tam budou – kluk vezme jablka."
        },
        {
          say: "Is the film at a quarter past four? — No, that was yesterday. Today it starts at a quarter to five. — Great. So let's meet at half past four outside the cinema.",
          prompt: "When does the film start today?", options: ["4.15", "4.30", "4.45"], answer: "4.45",
          explanation: "A quarter to five = 4.45. Ve 4.30 se jen sejdou, 4.15 byl včerejší film."
        },
        {
          say: "Did you go swimming on Saturday? — I wanted to, but the pool was closed. Then we were going to see a film, but it was sold out. So in the end we went to the museum. It was great!",
          prompt: "Where did the girl go on Saturday?", options: ["🏊", "🎬", "🏛️"], answer: "🏛️",
          explanation: "Bazén byl zavřený, kino vyprodané – „in the end“ šli do muzea."
        },
        {
          say: "I played football for years, and I tried tennis last summer, but it wasn't for me. Now I go to basketball training twice a week.",
          prompt: "Which sport does the boy do now?", options: ["⚽", "🎾", "🏀"], answer: "🏀",
          explanation: "Fotbal hrál dřív, tenis zkusil a nebavil ho. „Now“ = basketbal."
        },
        {
          say: "It's really sunny today, isn't it? — Yes, but enjoy it! The forecast says it will rain all weekend. — Oh no. Well, at least it won't snow.",
          prompt: "What will the weather be like at the weekend?", options: ["☀️", "🌧️", "❄️"], answer: "🌧️",
          explanation: "Slunečno je dnes. O víkendu bude pršet, sněžit nebude."
        },
        {
          say: "Nice T-shirt! — Thanks. It was fifteen euros, but it was in the sale, so I only paid eight. — Cool! I paid twelve euros for mine, and it wasn't even in a sale.",
          prompt: "How much did the girl pay for her T-shirt?", options: ["€8", "€12", "€15"], answer: "€8",
          explanation: "Původně 15 €, ve slevě zaplatila 8 €. 12 € zaplatil kamarád."
        },
        {
          say: "Mum, have you seen my phone? — It's on the table, next to your glasses. — Oh, thanks. But I still can't find my keys.",
          prompt: "What can't the boy find?", options: ["📱", "👓", "🔑"], answer: "🔑",
          explanation: "Telefon je na stole vedle brýlí. Pořád nemůže najít klíče."
        },
        {
          say: "Are we going to Grandma's by car? — No, Dad needs the car for work. We'll take the train. It's quicker than the bus.",
          prompt: "How will they get to Grandma's?", options: ["🚗", "🚆", "🚌"], answer: "🚆",
          explanation: "Auto potřebuje táta, autobus je pomalejší – pojedou vlakem."
        },
        {
          say: "How's your knee after the match? — It's fine now. But my arm still hurts from when I fell. — Oh, poor you. — And I've got the dentist tomorrow, too!",
          prompt: "What hurts now?", options: ["🦵", "💪", "🦷"], answer: "💪",
          explanation: "Koleno už je v pořádku, „still hurts“ = ruka. Zubař je jen plán na zítřek."
        },
        {
          say: "Let's see the lions first. — OK, and then the elephants. — And let's finish with the penguins, because they get their fish at four o'clock.",
          prompt: "Which animals will they see last?", options: ["🦁", "🐘", "🐧"], answer: "🐧",
          explanation: "„Finish with the penguins“ = nakonec tučňáci."
        },
        {
          say: "Did you have pancakes for breakfast? — No, we only have those on Sundays. I usually have eggs, but there weren't any left, so I had cereal.",
          prompt: "What did the girl have for breakfast today?", options: ["🥞", "🍳", "🥣"], answer: "🥣",
          explanation: "Palačinky jen v neděli, vajíčka došla – dala si cereálie."
        },
        {
          say: "Let's buy Mum some flowers for her birthday. — She got flowers last year. What about a book? — She's got so many books! Chocolates, then? — Perfect. She loves chocolate.",
          prompt: "What will they buy for Mum?", options: ["💐", "📕", "🍫"], answer: "🍫",
          explanation: "Květiny dostala loni, knih má moc – koupí čokoládu."
        },
        {
          say: "How many people are coming to the barbecue on Saturday? — Ten said yes at first, but two can't come now. — So, eight? — That's right. And six of them don't eat meat!",
          prompt: "How many people are coming to the barbecue?", options: ["6", "8", "10"], answer: "8",
          explanation: "Deset řeklo ano, dva nemůžou – přijde osm. Šest z nich nejí maso."
        },
        {
          say: "Is Tom's party on Friday? — It was going to be, but his grandparents are visiting then. So it's on Saturday now. — Great, because I'm busy on Sunday.",
          prompt: "When is Tom's party?", options: ["Friday", "Saturday", "Sunday"], answer: "Saturday",
          explanation: "„It was going to be“ = mělo to být v pátek, ale změnilo se to na sobotu."
        },
        {
          say: "Did you get new trainers? — They didn't have my size. I wanted a cap too, but they were really expensive. In the end I bought a new rucksack for school.",
          prompt: "What did the boy buy?", options: ["👟", "🧢", "🎒"], answer: "🎒",
          explanation: "Boty neměli v jeho velikosti, kšiltovka byla drahá – koupil batoh."
        }
      ]
    }
  ]
});
