// PET Reading Part 3: one longer text by a teenager, five questions with four options.
// Questions 1–4 follow the text; the last one is about the whole text (feelings, purpose).
School.register({
  id: "5-anglictina-pet-reading-3-long-text",
  sections: [
    {
      id: "long-text",
      title: "Read the text",
      icon: "📖",
      type: "choice",
      instructions: "Read the text and choose the correct answer.",
      ordered: true,
      passages: [
        {
          passage:
            "My year of learning to cook – by Lucy, 13\n\n" +
            "When I was twelve, I couldn't even make toast without burning it. My mum is a chef, so everyone thought I would be good at cooking, but I was never interested. I preferred playing computer games in my room.\n\n" +
            "Everything changed last winter, when Mum broke her arm. For six weeks she couldn't cook, and Dad works late, so someone had to make dinner. I didn't want to, but my little brother was always hungry, so I had no choice.\n\n" +
            "The first week was terrible. I made pasta that was hard in the middle and soup that was far too salty. My brother laughed at me, which made me really angry, but Mum sat in the kitchen and told me what to do. She never took the spoon from me – she just explained things patiently.\n\n" +
            "By the end of the six weeks, I could make five different meals, and some of them were actually good! The best moment was when Dad tasted my chicken curry and asked for a second plate.\n\n" +
            "Now I cook dinner every Friday, and I've started a cooking channel online with my friend Zoe. We don't have many followers yet, but we have fun. I still play computer games, but not as much as before.",
          items: [
            {
              prompt: "Lucy (1): Why did Lucy start cooking?",
              options: ["Her mother wanted her to become a chef.", "Nobody else at home could make dinner.", "Her brother asked her to teach him.", "She was bored of computer games."],
              answer: "Nobody else at home could make dinner.",
              explanation: "Máma měla zlomenou ruku, táta pracuje dlouho – „I had no choice“."
            },
            {
              prompt: "Lucy (2): How did Lucy feel when her brother laughed at her food?",
              options: ["She laughed too.", "She was angry with him.", "She wanted to give up.", "She asked him to cook instead."],
              answer: "She was angry with him.",
              explanation: "„Which made me really angry“ = to mě naštvalo."
            },
            {
              prompt: "Lucy (3): What does Lucy say about her mother in the kitchen?",
              options: ["She cooked with only one arm.", "She let Lucy do the cooking herself.", "She was angry when Lucy made mistakes.", "She tasted every meal before dinner."],
              answer: "She let Lucy do the cooking herself.",
              explanation: "„She never took the spoon from me“ = nikdy jí nevzala vařečku, nechala ji vařit."
            },
            {
              prompt: "Lucy (4): What was Lucy's best moment?",
              options: ["when her brother stopped laughing", "when her father wanted more of her food", "when she learned her fifth meal", "when she started her cooking channel"],
              answer: "when her father wanted more of her food",
              explanation: "„Dad… asked for a second plate“ = chtěl přidat."
            },
            {
              prompt: "Lucy (5): What would Lucy probably write to a friend now?",
              options: ["“I've stopped playing computer games – cooking is much more fun!”", "“Cooking is OK, but I only do it because I have to.”", "“I never thought I'd enjoy cooking, but now I do it every week.”", "“Our cooking channel is really famous now!”"],
              answer: "“I never thought I'd enjoy cooking, but now I do it every week.”",
              explanation: "Vaří každý pátek a baví ji to. Hry hraje dál, jen méně. Kanál ještě nemá moc sledujících."
            }
          ]
        },
        {
          passage:
            "The day I got lost – by Ben, 12\n\n" +
            "Last October my class went on a school trip to the mountains. On the second day we walked to a lake, and our teacher, Mr Black, told us to stay together. But I wanted to take photos of a deer I'd seen, so I walked away from the path without telling anyone.\n\n" +
            "When I turned round, the others had gone, and fog had come down from the mountain. I couldn't see more than ten metres. At first I wasn't worried – I thought I'd find the path easily. But after twenty minutes, I realised I'd been walking in circles.\n\n" +
            "Then I remembered what my grandad, who used to be a mountain guide, always says: 'If you're lost, stop and stay where you are.' So I sat on a rock, put on my warm jacket and blew the whistle that Mum had made me pack. I felt a bit silly, but it worked. After about half an hour, I heard Mr Black shouting my name.\n\n" +
            "He wasn't angry, which surprised me. He just said I'd been lucky. Back at the hostel, though, I had to explain to the whole class what had happened, and that was worse than being lost!\n\n" +
            "Now I always tell someone before I go anywhere, and I never go hiking without a whistle.",
          items: [
            {
              prompt: "Ben (1): Why did Ben leave the path?",
              options: ["He was looking for the lake.", "He wanted to photograph an animal.", "He was tired of walking with the class.", "His teacher sent him to find someone."],
              answer: "He wanted to photograph an animal.",
              explanation: "„I wanted to take photos of a deer“ – jelen je zvíře."
            },
            {
              prompt: "Ben (2): When did Ben start to feel worried?",
              options: ["as soon as the fog came down", "when he saw the deer", "when he understood he was walking in circles", "when he heard someone shouting"],
              answer: "when he understood he was walking in circles",
              explanation: "„At first I wasn't worried… But after twenty minutes, I realised…“"
            },
            {
              prompt: "Ben (3): Why did Ben sit down on a rock?",
              options: ["He was too tired to walk any more.", "He followed his grandfather's advice.", "His teacher had told him to wait there.", "He wanted to take more photos."],
              answer: "He followed his grandfather's advice.",
              explanation: "Děda říká: „stop and stay where you are“."
            },
            {
              prompt: "Ben (4): What was the worst part for Ben?",
              options: ["Mr Black being angry with him", "walking alone in the fog", "telling his classmates what happened", "waiting for half an hour"],
              answer: "telling his classmates what happened",
              explanation: "„That was worse than being lost!“ Pan Black se nezlobil."
            },
            {
              prompt: "Ben (5): What is Ben trying to do in the text?",
              options: ["explain why school trips are dangerous", "tell a story and say what he learned", "complain about his teacher", "describe the animals in the mountains"],
              answer: "tell a story and say what he learned",
              explanation: "Vypráví, co se stalo, a na konci říká, co teď dělá jinak."
            }
          ]
        }
      ]
    }
  ]
});
