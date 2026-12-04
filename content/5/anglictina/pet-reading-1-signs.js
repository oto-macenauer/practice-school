// PET Reading Part 1: a short real-world text (sign, notice, message, label) and three
// paraphrases – which one says the same thing? Original items in the exam format.
// Wrong options re-use words from the text but change who, when or whether something is a must.
School.register({
  id: "5-anglictina-pet-reading-1-signs",
  sections: [
    {
      id: "signs",
      title: "Signs and notices",
      icon: "🪧",
      type: "choice",
      instructions: "Read the text. What does it say? Choose the correct answer.",
      pick: "auto",
      items: [
        {
          prompt: "🏊 SWIMMING POOL: “Children under 12 may not use the deep end without an adult.”",
          options: ["Children under 12 can swim in the deep end if an adult is there.", "Only adults are allowed to swim in the deep end at any time.", "Children under 12 must have swimming lessons first."],
          answer: "Children under 12 can swim in the deep end if an adult is there.",
          explanation: "„Without an adult“ = bez dospělého ne, ale s dospělým ano. O lekcích plavání cedule nic neříká."
        },
        {
          prompt: "🍽️ SCHOOL CANTEEN: “From Monday, lunch will be served from 12.15 instead of 12.30. The doors close at 1 p.m.”",
          options: ["Lunch will start earlier than before.", "Students must arrive at the canteen by 12.15.", "The canteen will be closed on Monday."],
          answer: "Lunch will start earlier than before.",
          explanation: "„Instead of 12.30“ = místo 12.30, tedy dřív. Přijít musíš do 13.00, ne do 12.15."
        },
        {
          prompt: "🎫 MUSEUM: “Free entry for students on Wednesdays – just show your student card at the desk.”",
          options: ["Students can get a student card at the desk.", "Students pay nothing on Wednesdays if they have a card.", "The museum is open only to students on Wednesdays."],
          answer: "Students pay nothing on Wednesdays if they have a card.",
          explanation: "„Free entry“ = vstup zdarma. Kartu u pokladny jen ukážeš, nedostaneš ji tam."
        },
        {
          prompt: "📧 Email from Jake: “Hi Sam, I can't come to the cinema tonight – I've got a cold. Could you watch the film and tell me if it's good?”",
          options: ["Jake wants Sam to watch the film with him later.", "Jake has already seen the film and liked it.", "Jake is asking Sam for his opinion of the film."],
          answer: "Jake is asking Sam for his opinion of the film.",
          explanation: "„Tell me if it's good“ = řekni mi, jestli je dobrý – Jake chce Samův názor."
        },
        {
          prompt: "🐕 PARK: “Please keep dogs on a lead near the children's playground.”",
          options: ["Dogs are not allowed in the park.", "Dogs must not run free close to where children play.", "Children are not allowed to play with any dogs in the park."],
          answer: "Dogs must not run free close to where children play.",
          explanation: "„On a lead“ = na vodítku. Psi do parku smí, jen u hřiště musí být na vodítku."
        },
        {
          prompt: "📦 CEREAL PACKET: “Once opened, keep in a dry place and eat within four weeks.”",
          options: ["You must keep the cereal in the fridge.", "You should finish the cereal within a month of opening it.", "The cereal is only good for four weeks after you buy it."],
          answer: "You should finish the cereal within a month of opening it.",
          explanation: "„Once opened“ = jakmile ho otevřeš. Čtyři týdny se počítají od otevření, ne od nákupu."
        },
        {
          prompt: "🚌 BUS STOP: “Because of road works, the number 5 bus will stop on Station Road until 20th May.”",
          options: ["The number 5 bus won't run until 20th May.", "For a while, the number 5 bus will use a different stop.", "The road works will start on 20th May."],
          answer: "For a while, the number 5 bus will use a different stop.",
          explanation: "Autobus jezdí dál, jen zastavuje jinde – do 20. května."
        },
        {
          prompt: "📝 Note on the fridge: “Emma – I've taken the dog for a walk. Can you feed the cat? Her food is in the cupboard, not the fridge! Dad”",
          options: ["Dad wants Emma to take the dog out.", "Emma should give the cat food from the cupboard.", "Dad has already fed the cat."],
          answer: "Emma should give the cat food from the cupboard.",
          explanation: "Se psem už šel táta. Emma má nakrmit kočku – jídlo je ve skříňce."
        },
        {
          prompt: "🏫 SCHOOL TRIP: “Students who haven't returned the form signed by a parent by Thursday can't go on the trip.”",
          options: ["Parents must come on the trip on Thursday.", "Without a signed form, a student can't go on the trip.", "Students must sign the form themselves before Thursday."],
          answer: "Without a signed form, a student can't go on the trip.",
          explanation: "Formulář podepisuje rodič a musí být zpátky do čtvrtka. Rodiče na výlet nejedou."
        },
        {
          prompt: "💬 Text from Lucy: “The concert's sold out! Shall we watch it online at my house instead?”",
          options: ["Lucy has bought tickets for the concert.", "Lucy is suggesting a different plan.", "Lucy is too busy to go to the concert."],
          answer: "Lucy is suggesting a different plan.",
          explanation: "„Sold out“ = vyprodáno. „Shall we… instead?“ = navrhuje něco jiného."
        },
        {
          prompt: "🛍️ SHOP WINDOW: “SALE – all T-shirts half price. Jackets 20% off this weekend only.”",
          options: ["Everything in the shop costs half the usual price.", "The jackets are cheaper only for a short time.", "T-shirts are half price this weekend only."],
          answer: "The jackets are cheaper only for a short time.",
          explanation: "„This weekend only“ patří k bundám. U triček žádný termín není a za půl ceny nejsou všechny věci."
        },
        {
          prompt: "🎨 ART CLUB: “No Art Club this week because Mr Brown is ill. We will meet as usual next Tuesday.”",
          options: ["Mr Brown will teach on Tuesday this week.", "Art Club will move to a new day.", "Students won't have Art Club for a few days."],
          answer: "Students won't have Art Club for a few days.",
          explanation: "Tento týden kroužek není, příští úterý bude jako obvykle – den se nemění."
        },
        {
          prompt: "🍕 CAFÉ: “Please order at the counter and we'll bring your food to your table.”",
          options: ["Customers have to collect their food from the counter.", "Customers order in one place and are served at their seats.", "Customers pay after they eat."],
          answer: "Customers order in one place and are served at their seats.",
          explanation: "Objednáš u pultu, jídlo ti přinesou ke stolu. O placení text nic neříká."
        },
        {
          prompt: "📞 Phone message: “Hi Ben, it's Coach Taylor. Training's at the sports centre tomorrow, not the park, because of the rain. Same time.”",
          options: ["Tomorrow's training will be indoors at the usual time.", "Training is cancelled because of the rain.", "Training will start later than usual tomorrow."],
          answer: "Tomorrow's training will be indoors at the usual time.",
          explanation: "Trénink se nezrušil, jen se přesunul do sportovní haly. „Same time“ = ve stejný čas."
        },
        {
          prompt: "🚲 SCHOOL GATE: “Bikes must not be ridden in the playground. Please push them to the bike shed.”",
          options: ["Students may not leave bikes in the playground.", "Students must walk next to their bikes in the playground.", "Students must leave their bikes outside the gate."],
          answer: "Students must walk next to their bikes in the playground.",
          explanation: "„Push them“ = tlač je. Na kole se po dvoře nejezdí, ale kolo vést můžeš."
        },
        {
          prompt: "📚 BOOK LABEL: “Suitable for readers aged 9–12. Contains some scary moments.”",
          options: ["This book is only for children over twelve.", "Some parts of this book might frighten readers.", "This book is too difficult for most nine-year-old readers."],
          answer: "Some parts of this book might frighten readers.",
          explanation: "„Scary moments“ = strašidelná místa. Kniha je pro děti od 9 do 12 let."
        },
        {
          prompt: "📧 Email from Mrs Lake: “The class photo will be taken on Monday morning. Please wear your school sweatshirt – no hats!”",
          options: ["Students must wear a particular top for the photo.", "Students can choose whatever they want to wear for the photo.", "The photo will be taken outside in the cold."],
          answer: "Students must wear a particular top for the photo.",
          explanation: "„School sweatshirt“ = školní mikina, takže oblečení si vybrat nemůžeš."
        },
        {
          prompt: "🔐 LOCKERS: “Lockers need a 1-euro coin. You will get the coin back when you open the locker.”",
          options: ["Using a locker costs nothing in the end.", "You pay 1 euro every time you open the locker.", "You can buy a coin at the desk."],
          answer: "Using a locker costs nothing in the end.",
          explanation: "Minci dostaneš zpátky, takže tě skříňka nakonec nic nestojí."
        },
        {
          prompt: "💬 Text from Max: “Running late – start the game without me. I'll be there by half past.”",
          options: ["Max wants his friends to wait for him before they play.", "Max won't come to the game today.", "Max's friends can begin before he arrives."],
          answer: "Max's friends can begin before he arrives.",
          explanation: "„Start without me“ = začněte beze mě. Max přijde později, do půl."
        },
        {
          prompt: "🎒 LOST PROPERTY: “Anything left in the changing rooms will be kept at reception for two weeks.”",
          options: ["You can collect lost things at reception for a limited time.", "Don't leave your things in the changing rooms for two weeks.", "Reception is closed for the next two weeks."],
          answer: "You can collect lost things at reception for a limited time.",
          explanation: "Zapomenuté věci jsou na recepci dva týdny – pak už je tam možná nenajdeš."
        }
      ]
    }
  ]
});
