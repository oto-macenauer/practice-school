// PET Reading Part 4: five sentences are missing from a text; choose them from eight.
// Look at the words just before and after the gap: it / they / that, but / so, the same topic.
(() => {
  // The same eight sentences are offered for every gap of a text.
  const BAND = [
    "We also needed a drummer, and none of us could play the drums.",
    "In fact, our neighbours asked us to close the windows!",
    "We were excited, but also a bit scared.",
    "That one was my favourite.",
    "At the end, everyone clapped and asked for more.",
    "The basement was dark and full of spiders.",
    "They didn't have enough time to practise.",
    "Our teacher bought us two new guitars."
  ];

  const HEDGEHOG = [
    "We knew it should be much bigger at that time of year.",
    "He asked if we could look after it at home until spring.",
    "It was great to see her getting stronger.",
    "We were sad to say goodbye.",
    "Our neighbours have done the same.",
    "The vet's cat didn't like it at all.",
    "They were all very hungry.",
    "We decided to keep her for ever."
  ];

  School.register({
    id: "5-anglictina-pet-reading-4-gapped-text",
    sections: [
      {
        id: "gapped-text",
        title: "Missing sentences",
        icon: "🧷",
        type: "choice",
        instructions: "Five sentences are missing from the text. Choose the sentence that fits each gap. There are three extra sentences.",
        ordered: true,
        passages: [
          {
            passage:
              "Our school band\n\n" +
              "Last year, my friends and I decided to start a band. There was one problem: we only had a guitar and a keyboard. (1) ______ Luckily, our music teacher found an old drum kit in the school basement and said we could use it.\n\n" +
              "We practised every Wednesday after school. At first, we sounded terrible. (2) ______ But we didn't give up, and slowly we got better.\n\n" +
              "In spring, the head teacher asked if we wanted to play at the school summer party. (3) ______ We had never played in front of an audience before!\n\n" +
              "For the next two months, we practised almost every day. We chose five songs and even wrote one of our own. (4) ______ It was about our town and the river that runs through it.\n\n" +
              "On the day of the party, I was so nervous that my hands were shaking. But as soon as we started playing, I forgot about the audience. (5) ______ Now we're planning our next concert.",
            items: [
              { prompt: "Band – gap (1)", options: BAND, answer: "We also needed a drummer, and none of us could play the drums.", explanation: "Problém (jen kytara a klávesy) → chybí bubeník → „Luckily“ učitel našel bicí." },
              { prompt: "Band – gap (2)", options: BAND, answer: "In fact, our neighbours asked us to close the windows!", explanation: "„We sounded terrible“ → sousedi chtěli zavřít okna → „But we didn't give up“." },
              { prompt: "Band – gap (3)", options: BAND, answer: "We were excited, but also a bit scared.", explanation: "Nabídka hrát na slavnosti → pocity → „We had never played in front of an audience“ vysvětluje strach." },
              { prompt: "Band – gap (4)", options: BAND, answer: "That one was my favourite.", explanation: "„One of our own“ → „That one“ = ta naše písnička → „It was about our town“." },
              { prompt: "Band – gap (5)", options: BAND, answer: "At the end, everyone clapped and asked for more.", explanation: "Hraní → potlesk na konci → „Now we're planning our next concert“." }
            ]
          },
          {
            passage:
              "Saving a hedgehog\n\n" +
              "Two years ago, my sister and I found a small hedgehog in our garden. It was October, and it was very thin. (1) ______ So we put it in a box with some old towels and took it to a vet.\n\n" +
              "The vet told us that the hedgehog was too small to survive the winter outside. (2) ______ He gave us a list of things to do and said we could call him if we had any questions.\n\n" +
              "We called her Spike. Every evening we gave her cat food and fresh water, and we weighed her every week. (3) ______ By March, she was more than twice as heavy as when we found her.\n\n" +
              "When spring came, it was time to let Spike go. (4) ______ But we knew that she belonged in the wild, not in a box in our kitchen.\n\n" +
              "Now we've made a small hole in our fence so that hedgehogs can move between gardens. (5) ______ Last summer we saw three hedgehogs in our street – and we're sure one of them was Spike!",
            items: [
              { prompt: "Hedgehog – gap (1)", options: HEDGEHOG, answer: "We knew it should be much bigger at that time of year.", explanation: "„Very thin“ → měl by být větší → „So“ jsme ho vzali k veterináři." },
              { prompt: "Hedgehog – gap (2)", options: HEDGEHOG, answer: "He asked if we could look after it at home until spring.", explanation: "Ježek by zimu venku nepřežil → veterinář chce, ať se o něj starají doma → dal jim seznam, co dělat." },
              { prompt: "Hedgehog – gap (3)", options: HEDGEHOG, answer: "It was great to see her getting stronger.", explanation: "Vážili ji každý týden → sílila → v březnu vážila dvakrát víc." },
              { prompt: "Hedgehog – gap (4)", options: HEDGEHOG, answer: "We were sad to say goodbye.", explanation: "Pustit ji → smutek → „But we knew she belonged in the wild“." },
              { prompt: "Hedgehog – gap (5)", options: HEDGEHOG, answer: "Our neighbours have done the same.", explanation: "Díra v plotě → sousedi taky → ježci chodí po celé ulici." }
            ]
          }
        ]
      }
    ]
  });
})();
