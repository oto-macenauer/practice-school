// PET Listening Part 3: one person gives information (a talk or an announcement); complete the notes
// with one or two words, a number or a time. Each gap has its own short piece of the talk, so a daily
// run stays short. Two or three possible answers are mentioned – write the one that fits the note.
School.register({
  id: "5-anglictina-pet-listening-3-notes",
  groups: { talks: 1 },
  sections: [
    {
      id: "art-camp",
      title: "Summer art camp",
      icon: "🎨",
      type: "write",
      group: "talks",
      ordered: true,
      instructions: "You will hear a teacher talking about a summer art camp. Listen twice and write ONE or TWO words or a number.",
      items: [
        {
          say: "Hello everyone, and welcome to the Riverside Summer Art Camp. The camp lasts for two weeks. Last year it was only one week, but so many of you asked for more, so this year it's two.",
          prompt: "The camp lasts for ___ weeks.", answer: "two", accept: ["2"],
          explanation: "Loni jeden týden, letos dva – „this year it's two“."
        },
        {
          say: "Lessons start every day at nine o'clock. Please don't come before half past eight, because the doors are locked until then. We finish at three.",
          prompt: "Lessons start at ___ o'clock.", answer: "nine", accept: ["9"],
          explanation: "V půl deváté se jen odemyká, ve tři se končí. Lekce začínají v devět."
        },
        {
          say: "You don't need to bring paints – we've got plenty. Forget about brushes, too. What you will need is an old T-shirt, because it gets really messy!",
          prompt: "Bring an old ___ to wear.", answer: "T-shirt", accept: ["tshirt", "t shirt", "tee shirt", "tee-shirt"],
          explanation: "Barvy ani štětce nepotřebuješ. Staré tričko ano."
        },
        {
          say: "On Wednesday afternoons we'll leave the classroom. In the first week we'll visit the castle to draw it, and in the second week we're going to the zoo to draw the animals.",
          prompt: "In the second week, students will draw at the ___.", answer: "zoo",
          explanation: "První týden hrad, druhý týden zoo."
        },
        {
          say: "Lunch isn't included, so please bring a packed lunch. There's a fridge in the kitchen where you can keep it. Drinks are free – we have water and juice.",
          prompt: "Students should bring their own ___.", answer: "lunch", accept: ["packed lunch"],
          explanation: "Pití je zdarma, oběd si musí přinést."
        },
        {
          say: "If you have any questions, please talk to me, Mrs Pike. That's P - I - K - E. I'm in room twelve.",
          prompt: "The teacher's name is Mrs ___.", answer: "Pike",
          explanation: "Jméno se hláskuje: P-I-K-E. Hláskované slovo musí být napsané přesně."
        }
      ]
    },
    {
      id: "museum-trip",
      title: "School trip to the museum",
      icon: "🦖",
      type: "write",
      group: "talks",
      ordered: true,
      instructions: "You will hear a teacher talking about a school trip. Listen twice and write ONE or TWO words or a number.",
      items: [
        {
          say: "Good morning, Class Five! Our bus leaves from the school gate on Friday. Last time we left at eight, but this time we're leaving at half past seven, because the traffic in the city is terrible in the morning.",
          prompt: "On Friday, the bus leaves at ___.", answer: "7.30", accept: ["7:30", "half past seven", "seven thirty", "730"],
          explanation: "Minule v osm, letos v půl osmé – 7.30."
        },
        {
          say: "The tickets cost twelve euros each, but the school is paying half, so you only need to bring six euros.",
          prompt: "Each student should bring ___ euros.", answer: "six", accept: ["6"],
          explanation: "Lístek stojí 12 €, škola platí polovinu – přines 6 €."
        },
        {
          say: "The museum is huge, so we can't see everything. We won't have time for the insect room or the rocks. We're going to spend most of our time in the dinosaur hall.",
          prompt: "Most of the visit will be in the ___ hall.", answer: "dinosaur", accept: ["dinosaurs"],
          explanation: "Hmyz a kameny ne, většinu času v sále dinosaurů."
        },
        {
          say: "Please wear comfortable shoes, because we'll walk a lot. You won't need a coat inside, but bring an umbrella. It might rain when we go to the park after lunch.",
          prompt: "Bring an ___ for the afternoon.", answer: "umbrella",
          explanation: "Kabát uvnitř ne, ale odpoledne v parku může pršet – deštník."
        },
        {
          say: "There's a quiz about the museum, and the winner gets a book about dinosaurs. The second prize is a poster.",
          prompt: "The quiz winner will get a ___.", answer: "book",
          explanation: "Vítěz dostane knihu, druhé místo plakát."
        },
        {
          say: "We'll be back at school at about four o'clock. Your parents can collect you from the library, not the gate, because there are road works outside.",
          prompt: "Parents can collect children from the ___.", answer: "library",
          explanation: "Ne od brány (opravy silnice), ale z knihovny."
        }
      ]
    }
  ]
});
