// PET Listening Part 4: a radio interview with a young person, six questions with three options.
// Each question has its own piece of the interview. All three options are usually mentioned –
// listen for "but", "what I'd really like" and changes over time ("it used to be…, now…").
School.register({
  id: "5-anglictina-pet-listening-4-interview",
  groups: { interviews: 1 },
  sections: [
    {
      id: "climber",
      title: "Interview: Mia, a young climber",
      icon: "🧗",
      type: "choice",
      group: "interviews",
      ordered: true,
      instructions: "You will hear an interview with Mia, a fourteen-year-old climber. Listen twice and choose the correct answer.",
      items: [
        {
          say: "Mia, when did you start climbing? — I was eight. My dad wanted me to try tennis, and my best friend did gymnastics. But then I went to a birthday party at a climbing wall, and I loved it straight away.",
          prompt: "Mia started climbing after…",
          options: ["her dad suggested it.", "she went to a party at a climbing wall.", "her friend took her to gymnastics."], answer: "she went to a party at a climbing wall.",
          explanation: "Táta chtěl tenis, kamarádka dělala gymnastiku – lézt začala po oslavě na lezecké stěně."
        },
        {
          say: "What's the hardest thing about climbing? — People think it's being strong, but it isn't really. And I'm not afraid of heights. For me, it's staying calm when I'm tired and I can't find the next hold.",
          prompt: "What does Mia find most difficult?",
          options: ["being strong enough", "not being afraid of being high above the ground", "keeping calm when she's tired"], answer: "keeping calm when she's tired",
          explanation: "Síla „isn't really“, výšek se nebojí. Nejtěžší je zůstat v klidu, když je unavená."
        },
        {
          say: "How often do you train? — Four times a week. It used to be every day, but my coach said my body needed more rest. And now I'm climbing better than before.",
          prompt: "Why does Mia train less now?",
          options: ["Her coach told her to rest more.", "She doesn't have enough time for it now.", "She hurt herself climbing."], answer: "Her coach told her to rest more.",
          explanation: "„It used to be every day, but my coach said my body needed more rest.“"
        },
        {
          say: "Do you get nervous before competitions? — Of course! But I've learned to listen to music before I climb. Some climbers talk to their friends, but I prefer to be alone.",
          prompt: "Before a competition, Mia…",
          options: ["chats to her friends.", "listens to music on her own.", "never feels nervous."], answer: "listens to music on her own.",
          explanation: "Nervózní je („Of course!“). Poslouchá hudbu a chce být sama."
        },
        {
          say: "What's your best memory? — Winning the national championship was great. But my favourite moment was climbing a real rock in Spain with my dad. The view from the top was incredible.",
          prompt: "Mia's favourite memory is…",
          options: ["winning the national championship.", "a climb outdoors with her father.", "her first visit to Spain."], answer: "a climb outdoors with her father.",
          explanation: "Mistrovství bylo „great“, ale „my favourite moment“ = skála ve Španělsku s tátou."
        },
        {
          say: "And what about the future? — Lots of people ask if I want to go to the Olympics. Maybe one day. But what I'd really like is to open my own climbing centre for kids.",
          prompt: "In the future, Mia would most like to…",
          options: ["compete for her country at the Olympics.", "start a climbing centre for children.", "become a coach in Spain."], answer: "start a climbing centre for children.",
          explanation: "Olympiáda „maybe one day“. „What I'd really like“ = vlastní lezecké centrum pro děti."
        }
      ]
    },
    {
      id: "beekeeper",
      title: "Interview: Oliver, a young beekeeper",
      icon: "🐝",
      type: "choice",
      group: "interviews",
      ordered: true,
      instructions: "You will hear an interview with Oliver, a thirteen-year-old beekeeper. Listen twice and choose the correct answer.",
      items: [
        {
          say: "Oliver, how did you become a beekeeper? — My neighbour, Mr Green, had bees. I was scared of them at first, but he showed me how calm they are. When he got too old to look after them, he gave me two of his hives.",
          prompt: "Oliver got his first bees from…",
          options: ["his neighbour.", "his parents.", "a beekeeping club."], answer: "his neighbour.",
          explanation: "Pan Green, soused, mu dal dva úly."
        },
        {
          say: "What do your friends think? — Some of them think it's a strange hobby. My best friend, Jack, was really nervous the first time he came. But now he helps me every weekend.",
          prompt: "How does Jack feel about the bees now?",
          options: ["He is still nervous.", "He thinks it's a strange hobby.", "He is happy to help."], answer: "He is happy to help.",
          explanation: "Nervózní byl jen poprvé. Teď pomáhá každý víkend."
        },
        {
          say: "What do you have to do? — In summer I check the hives every week. In winter the bees stay inside, so there isn't much to do. I just make sure they have enough food.",
          prompt: "What does Oliver say about winter?",
          options: ["He checks the hives every week.", "There is very little work.", "The bees need a new hive."], answer: "There is very little work.",
          explanation: "Každý týden kontroluje úly v létě. V zimě „there isn't much to do“."
        },
        {
          say: "Have you ever been stung? — Yes, about ten times! It hurts, but it's usually my fault, because I move too fast. Bees only sting when they feel they're in danger.",
          prompt: "Oliver thinks he gets stung because…",
          options: ["the bees are angry.", "he moves too quickly.", "he forgets his gloves."], answer: "he moves too quickly.",
          explanation: "„It's usually my fault, because I move too fast.“"
        },
        {
          say: "What do you do with the honey? — We eat some, of course! I give jars to Mr Green and to my teachers. And last year I sold forty jars at the market, and I spent the money on a new hive.",
          prompt: "What did Oliver buy with the honey money?",
          options: ["new jars", "a new hive", "presents for his teachers"], answer: "a new hive",
          explanation: "Učitelům sklenice dává, za peníze z trhu koupil nový úl."
        },
        {
          say: "Why should more young people keep bees? — Bees are really important for flowers and fruit, and there are fewer of them every year. If more people look after bees, we can help nature. And it's fun!",
          prompt: "Oliver thinks young people should keep bees mainly because…",
          options: ["it helps nature.", "they can make money.", "honey is good for you."], answer: "it helps nature.",
          explanation: "Včely jsou důležité pro květiny a ovoce a ubývá jich – „we can help nature“."
        }
      ]
    }
  ]
});
