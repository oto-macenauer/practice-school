// PET Reading Part 2: five people, eight short texts. Each person wants three things –
// only one text has all three. Three texts are not used. Original sets in the exam format.
School.register({
  id: "5-anglictina-pet-reading-2-matching",
  sections: [
    {
      id: "matching",
      title: "Match the people to the texts",
      icon: "🧑‍🤝‍🧑",
      type: "choice",
      instructions: "Read about the people and the eight texts. Which text is best for each person? Each person wants THREE things.",
      passages: [
        {
          passage:
            "Summer camps\n\n" +
            "Forest Adventure Camp – Ages 10–14. Build shelters, cook on a fire and sleep in tents for five nights. No phones allowed – a real escape from screens! July only.\n\n" +
            "City Art Week – Painting, comics and making short films with real artists. Ages 9–13. Every day 9–3, so you sleep at home. July and August.\n\n" +
            "Splash Sports – Sailing and kayaking on Lake Lipno. Ages 12–16. You must be able to swim 200 metres. One week in August in our lakeside cabins.\n\n" +
            "Little Coders – Learn to make your own computer games. Ages 8–11. No experience needed – we start from zero. Mornings only, Monday to Friday, in August.\n\n" +
            "Horse Ranch Holidays – Ride every day and learn to look after horses. Ages 10–15, beginners welcome. Stay a week in our farmhouse. July and August.\n\n" +
            "Music Stars – Sing, play in a band and give a concert for parents on the last day. Ages 11–15. You must already play an instrument. Day camp, 10–4, in July.\n\n" +
            "Science Explorers – Experiments, robots and a trip to the planetarium. Ages 9–12. Day camp in August, 9–4. Lunch included.\n\n" +
            "Ocean Kids – Swimming lessons for beginners and games on the beach in Croatia. Ages 8–12. Ten days in July with our teachers.",
          items: [
            {
              prompt: "Tom (11) wants to make his own video game, but he has never done any programming. He can only go in the mornings because he helps on his grandparents' farm in the afternoons.",
              options: ["Forest Adventure Camp", "City Art Week", "Splash Sports", "Little Coders", "Horse Ranch Holidays", "Music Stars", "Science Explorers", "Ocean Kids"],
              answer: "Little Coders",
              explanation: "Hry ✔, začátečníci ✔, jen dopoledne ✔. Science Explorers má roboty, ale trvá do 16.00."
            },
            {
              prompt: "Klara (12) plays the guitar and loves performing for people. She wants to sleep at home every night. She is only free in July.",
              options: ["Forest Adventure Camp", "City Art Week", "Splash Sports", "Little Coders", "Horse Ranch Holidays", "Music Stars", "Science Explorers", "Ocean Kids"],
              answer: "Music Stars",
              explanation: "Hraje na nástroj ✔, koncert ✔, denní tábor v červenci ✔. City Art Week je taky denní, ale nevystupuje se tam."
            },
            {
              prompt: "Adam (13) is a strong swimmer and wants to try sports on the water. He'd like to sleep away from home for a week. He is free in August.",
              options: ["Forest Adventure Camp", "City Art Week", "Splash Sports", "Little Coders", "Horse Ranch Holidays", "Music Stars", "Science Explorers", "Ocean Kids"],
              answer: "Splash Sports",
              explanation: "Sporty na vodě ✔, týden v chatkách ✔, srpen ✔. Ocean Kids je pro začátečníky a v červenci."
            },
            {
              prompt: "Eva (10) loves animals and wants to learn to ride, but she has never done it before. She wants to stay somewhere for a whole week. She can only go in July.",
              options: ["Forest Adventure Camp", "City Art Week", "Splash Sports", "Little Coders", "Horse Ranch Holidays", "Music Stars", "Science Explorers", "Ocean Kids"],
              answer: "Horse Ranch Holidays",
              explanation: "Koně ✔, začátečníci vítáni ✔, týden na farmě i v červenci ✔."
            },
            {
              prompt: "Jakub (12) loves building things and wants to find out how machines work. He doesn't want to stay away from home at night. He is free in August.",
              options: ["Forest Adventure Camp", "City Art Week", "Splash Sports", "Little Coders", "Horse Ranch Holidays", "Music Stars", "Science Explorers", "Ocean Kids"],
              answer: "Science Explorers",
              explanation: "Roboti ✔, denní tábor ✔, srpen ✔. Little Coders je jen do 11 let – Jakubovi je 12."
            }
          ]
        },
        {
          passage:
            "Books for young readers\n\n" +
            "The Secret of Owl Island – A mystery. Four friends find a strange map on a school trip. Short chapters and lots of pictures – perfect for readers who don't usually like long books.\n\n" +
            "Mars Kids – A funny science-fiction story about a family who move to Mars. Over 400 pages – great for confident readers who want a long adventure.\n\n" +
            "My Dog Rex – The true story of a dog that saved a boy from a fire. Short and very sad in places, with real photos.\n\n" +
            "Football Dreams – A girl wants to play in the boys' team. Exciting matches and lots of jokes. Also available as an audiobook.\n\n" +
            "How Things Work – Not a story: clear explanations of how phones, planes and fridges work, with hundreds of drawings.\n\n" +
            "The Dragon's Egg – A fantasy adventure, the first of five books in a series. Long chapters and a bit scary at times.\n\n" +
            "Space Facts – Amazing true facts about planets and astronauts, with real photos. Short pages you can read in any order.\n\n" +
            "The Lost Kitten – A gentle story about a girl who finds a kitten. For young readers aged 6–8.",
          items: [
            {
              prompt: "Petra (11) loves animals and wants to read about something that really happened. She doesn't mind sad stories.",
              options: ["The Secret of Owl Island", "Mars Kids", "My Dog Rex", "Football Dreams", "How Things Work", "The Dragon's Egg", "Space Facts", "The Lost Kitten"],
              answer: "My Dog Rex",
              explanation: "Zvíře ✔, skutečný příběh ✔, smutný ✔. The Lost Kitten je vymyšlený a pro malé děti."
            },
            {
              prompt: "Ondra (10) doesn't enjoy reading long books, but he loves solving mysteries. He likes books with pictures.",
              options: ["The Secret of Owl Island", "Mars Kids", "My Dog Rex", "Football Dreams", "How Things Work", "The Dragon's Egg", "Space Facts", "The Lost Kitten"],
              answer: "The Secret of Owl Island",
              explanation: "Záhada ✔, krátké kapitoly ✔, obrázky ✔."
            },
            {
              prompt: "Lena (12) plays football and wants a funny story. She'd like to listen to it in the car on a long journey.",
              options: ["The Secret of Owl Island", "Mars Kids", "My Dog Rex", "Football Dreams", "How Things Work", "The Dragon's Egg", "Space Facts", "The Lost Kitten"],
              answer: "Football Dreams",
              explanation: "Fotbal ✔, vtipy ✔, audiokniha ✔."
            },
            {
              prompt: "Filip (11) wants a book that isn't a story. He's interested in space and likes to read a little at a time.",
              options: ["The Secret of Owl Island", "Mars Kids", "My Dog Rex", "Football Dreams", "How Things Work", "The Dragon's Egg", "Space Facts", "The Lost Kitten"],
              answer: "Space Facts",
              explanation: "Skutečná fakta ✔, vesmír ✔, krátké stránky ✔. How Things Work taky není příběh, ale není o vesmíru."
            },
            {
              prompt: "Sara (12) reads a lot and wants a really long book. She loves stories about other planets and books that make her laugh.",
              options: ["The Secret of Owl Island", "Mars Kids", "My Dog Rex", "Football Dreams", "How Things Work", "The Dragon's Egg", "Space Facts", "The Lost Kitten"],
              answer: "Mars Kids",
              explanation: "Dlouhá ✔, jiná planeta ✔, vtipná ✔. The Dragon's Egg je dlouhá, ale strašidelná fantasy."
            }
          ]
        },
        {
          passage:
            "Things to do in town\n\n" +
            "Climbing Wall – Indoor climbing for ages 8+. Beginners get a free first lesson. Open Saturday and Sunday, 10–6.\n\n" +
            "Pottery Workshop – Make your own cup or bowl and take it home a week later. Ages 10+. Saturdays only, 2–4 p.m.\n\n" +
            "Park Run – A free 5 km run every Saturday at 9 a.m. All ages, walkers welcome too. Outside in all weathers.\n\n" +
            "Escape Room – Teams of 3–6 solve puzzles to escape in 60 minutes. Ages 12+, or 10+ with an adult. Open every day, 12–8.\n\n" +
            "Animal Farm – Feed the goats, hold the rabbits and ride a pony. Sundays only. Mostly outdoors.\n\n" +
            "Board Game Café – Hundreds of games to play with friends, plus hot chocolate and cakes. Saturdays and Sundays from 11 a.m.\n\n" +
            "Ice Rink – Skating with music, skates for hire. Weekends 1–5 p.m. Lessons for beginners on Saturday mornings.\n\n" +
            "Cinema Club – Family films on Sunday mornings at 10. Tickets only 3 euros.",
          items: [
            {
              prompt: "Marek (11) and his dad love solving puzzles together. It's going to rain, so they want to be indoors. They are free on Monday afternoon.",
              options: ["Climbing Wall", "Pottery Workshop", "Park Run", "Escape Room", "Animal Farm", "Board Game Café", "Ice Rink", "Cinema Club"],
              answer: "Escape Room",
              explanation: "Hádanky ✔, uvnitř ✔, otevřeno každý den ✔ (a s tátou může i v 11). Board Game Café je jen o víkendu."
            },
            {
              prompt: "Julie (10) has never climbed before and wants to try it. She can only go on Sunday afternoon.",
              options: ["Climbing Wall", "Pottery Workshop", "Park Run", "Escape Room", "Animal Farm", "Board Game Café", "Ice Rink", "Cinema Club"],
              answer: "Climbing Wall",
              explanation: "Lezení ✔, lekce pro začátečníky ✔, v neděli do 18.00 ✔."
            },
            {
              prompt: "Tereza (12) wants to make something with her hands that she can keep. She is free on Saturday afternoons.",
              options: ["Climbing Wall", "Pottery Workshop", "Park Run", "Escape Room", "Animal Farm", "Board Game Café", "Ice Rink", "Cinema Club"],
              answer: "Pottery Workshop",
              explanation: "Vyrobí si hrnek ✔, nechá si ho ✔, sobota 14–16 ✔."
            },
            {
              prompt: "Dan (11) wants someone to teach him how to skate. He is free on Saturday morning.",
              options: ["Climbing Wall", "Pottery Workshop", "Park Run", "Escape Room", "Animal Farm", "Board Game Café", "Ice Rink", "Cinema Club"],
              answer: "Ice Rink",
              explanation: "Bruslení ✔, lekce ✔, v sobotu ráno ✔. Pozor: veřejné bruslení je až od 13.00, ale lekce jsou dopoledne."
            },
            {
              prompt: "Hana (10) loves animals and wants to spend Sunday outside. She'd like to try riding.",
              options: ["Climbing Wall", "Pottery Workshop", "Park Run", "Escape Room", "Animal Farm", "Board Game Café", "Ice Rink", "Cinema Club"],
              answer: "Animal Farm",
              explanation: "Zvířata ✔, venku ✔, neděle ✔, jízda na poníkovi ✔."
            }
          ]
        }
      ]
    }
  ]
});
