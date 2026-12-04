// PET Reading Part 5: multiple-choice cloze. Four options of the same kind, only one fits –
// collocations (make / do / take), verb + preposition, near-synonyms (win / beat / earn).
// Stage 1: single sentences. Stage 2: a short text with six gaps, like the exam.
School.register({
  id: "5-anglictina-pet-reading-5-cloze",
  sections: [
    {
      id: "sentences",
      title: "Choose the word",
      icon: "🧩",
      type: "choice",
      instructions: "Choose the word that fits the gap.",
      pick: "auto",
      items: [
        { prompt: "Our class is going to ___ part in a charity run.", options: ["take", "make", "do", "have"], answer: "take", explanation: "take part in = zúčastnit se." },
        { prompt: "I always ___ my homework before dinner.", options: ["do", "make", "take", "give"], answer: "do", explanation: "do homework. Česky „dělat“, anglicky u úkolů a práce do." },
        { prompt: "Don't worry, everyone ___ mistakes sometimes.", options: ["makes", "does", "takes", "gets"], answer: "makes", explanation: "make a mistake = udělat chybu. Make u věcí, které vytvoříš: make a cake, make friends, make a decision." },
        { prompt: "Could you ___ me your pencil? I've forgotten mine.", options: ["lend", "borrow", "take", "keep"], answer: "lend", explanation: "lend = půjčit někomu. borrow = půjčit si od někoho." },
        { prompt: "Can I ___ your bike this afternoon?", options: ["borrow", "lend", "hire", "give"], answer: "borrow", explanation: "Can I borrow…? = Můžu si půjčit…? Hire = půjčit si za peníze." },
        { prompt: "Our team ___ the match 3–1!", options: ["won", "beat", "earned", "gained"], answer: "won", explanation: "win a match / a prize. beat + soupeř: We beat the other team." },
        { prompt: "We ___ the best team in the league last Saturday.", options: ["beat", "won", "earned", "passed"], answer: "beat", explanation: "beat = porazit (soupeře). win = vyhrát (zápas, cenu)." },
        { prompt: "My brother ___ some money by washing cars.", options: ["earns", "wins", "gains", "pays"], answer: "earns", explanation: "earn money = vydělat (prací). win money = vyhrát (v soutěži)." },
        { prompt: "Please ___ me to buy milk on the way home.", options: ["remind", "remember", "forget", "notice"], answer: "remind", explanation: "remind sb to do = připomenout někomu. remember = pamatovat si sám." },
        { prompt: "I'm really looking forward ___ the holidays.", options: ["to", "for", "at", "on"], answer: "to", explanation: "look forward to = těšit se na. Po něm sloveso s -ing: looking forward to seeing you." },
        { prompt: "My sister is very interested ___ dinosaurs.", options: ["in", "on", "about", "for"], answer: "in", explanation: "interested in. Česky „zajímat se o“, ale anglicky in, ne about." },
        { prompt: "Are you afraid ___ spiders?", options: ["of", "from", "at", "for"], answer: "of", explanation: "afraid of = bát se (čeho). Česky „bát se před“ svádí k from – to je chyba." },
        { prompt: "Students are not ___ to use phones in class.", options: ["allowed", "let", "agreed", "accepted"], answer: "allowed", explanation: "be allowed to = smět. Let nejde použít takhle v trpném rodě: ne „are not let to“." },
        { prompt: "We ___ a lot of time on the beach last summer.", options: ["spent", "passed", "used", "took"], answer: "spent", explanation: "spend time / money = trávit čas, utrácet peníze." },
        { prompt: "I didn't break the window on ___ – it was an accident!", options: ["purpose", "aim", "reason", "plan"], answer: "purpose", explanation: "on purpose = schválně. Pevné spojení." },
        { prompt: "We need to book the tickets in ___ because the show is very popular.", options: ["advance", "before", "first", "early"], answer: "advance", explanation: "in advance = předem. Pevné spojení." },
        { prompt: "My parents can't ___ to buy a new car this year.", options: ["afford", "pay", "cost", "spend"], answer: "afford", explanation: "can't afford to = nemůžu si dovolit (nemám na to peníze)." },
        { prompt: "The rain ___ us from playing tennis.", options: ["prevented", "avoided", "cancelled", "refused"], answer: "prevented", explanation: "prevent sb from doing = zabránit někomu v něčem." },
        { prompt: "Did you ___ that Tom has a new haircut?", options: ["notice", "look", "watch", "remind"], answer: "notice", explanation: "notice = všimnout si. Look a watch nemůžou mít za sebou „that…“." },
        { prompt: "Our grandparents ___ us up from the station.", options: ["picked", "took", "got", "brought"], answer: "picked", explanation: "pick sb up = vyzvednout někoho." },
        { prompt: "We've ___ out of milk – can you buy some?", options: ["run", "gone", "got", "used"], answer: "run", explanation: "run out of = dojít (už nemáme)." },
        { prompt: "My cousin wants to ___ up a book club at school.", options: ["set", "put", "take", "make"], answer: "set", explanation: "set up = založit (klub, firmu). take up = začít s koníčkem." },
        { prompt: "I've ___ up chocolate for a month – it's hard!", options: ["given", "put", "taken", "left"], answer: "given", explanation: "give up = vzdát se, přestat s něčím." },
        { prompt: "Can you ___ out what time the film starts?", options: ["find", "look", "know", "search"], answer: "find", explanation: "find out = zjistit." },
        { prompt: "It ___ on the weather – if it's sunny, we'll go to the lake.", options: ["depends", "relies", "counts", "decides"], answer: "depends", explanation: "It depends on… = záleží na…" },
        { prompt: "She ___ in passing her piano exam.", options: ["succeeded", "managed", "achieved", "reached"], answer: "succeeded", explanation: "succeed in doing = uspět. manage to do: She managed to pass." }
      ]
    },
    {
      id: "texts",
      title: "Exam-style text",
      icon: "📰",
      type: "choice",
      instructions: "Read the text. Choose the word that fits each gap.",
      ordered: true,
      passages: [
        {
          passage:
            "The school garden\n\n" +
            "Last spring, our class decided to take (1) ______ in a gardening competition. At first, it wasn't easy, because none of us had ever (2) ______ vegetables before. " +
            "Our teacher, Mr Novak, (3) ______ us how to plant seeds, and we took turns to water them every day. Nothing happened for weeks! " +
            "Then, one morning, we (4) ______ tiny green leaves everywhere. By June, we had so many tomatoes that we couldn't (5) ______ them all ourselves, " +
            "so we sold some to parents. We (6) ______ eighty euros, which we gave to the local animal shelter.",
          items: [
            { prompt: "Garden (1): our class decided to take ___ in a gardening competition.", options: ["part", "place", "time", "turn"], answer: "part", explanation: "take part in = zúčastnit se. take place = konat se (o akci)." },
            { prompt: "Garden (2): none of us had ever ___ vegetables before.", options: ["grown", "made", "built", "increased"], answer: "grown", explanation: "grow vegetables = pěstovat zeleninu." },
            { prompt: "Garden (3): Mr Novak ___ us how to plant seeds.", options: ["showed", "explained", "said", "described"], answer: "showed", explanation: "show sb how = ukázat někomu, jak. Explain, say ani describe nemůžou mít hned za sebou „us“." },
            { prompt: "Garden (4): one morning, we ___ tiny green leaves everywhere.", options: ["noticed", "watched", "looked", "minded"], answer: "noticed", explanation: "notice = všimnout si. Look by potřebovalo at." },
            { prompt: "Garden (5): we couldn't ___ them all ourselves.", options: ["eat", "feed", "cook", "taste"], answer: "eat", explanation: "Tolik rajčat, že jsme je nemohli všechna sníst. Feed = krmit někoho jiného." },
            { prompt: "Garden (6): We ___ eighty euros.", options: ["earned", "won", "gained", "paid"], answer: "earned", explanation: "Peníze za prodej jsme vydělali – earn. Win by bylo za výhru v soutěži." }
          ]
        },
        {
          passage:
            "My first summer camp\n\n" +
            "Last summer I spent a week at a camp in the mountains. I was a bit nervous before I (1) ______ off, because I had never been away from home for so long. " +
            "But I (2) ______ friends on the very first day. Every morning we went hiking, and in the afternoons we could (3) ______ between swimming and rock climbing. " +
            "I chose climbing, even though I'm (4) ______ of heights! The instructor was very patient and helped me (5) ______ my fear. " +
            "On the last evening, we had a party around the campfire. I'm already looking forward (6) ______ going back next year.",
          items: [
            { prompt: "Camp (1): I was a bit nervous before I ___ off.", options: ["set", "took", "went", "got"], answer: "set", explanation: "set off = vyrazit na cestu. take off = vzlétnout (letadlo)." },
            { prompt: "Camp (2): I ___ friends on the very first day.", options: ["made", "did", "took", "had"], answer: "made", explanation: "make friends = najít si kamarády." },
            { prompt: "Camp (3): we could ___ between swimming and rock climbing.", options: ["choose", "prefer", "want", "like"], answer: "choose", explanation: "choose between A and B = vybrat si mezi." },
            { prompt: "Camp (4): even though I'm ___ of heights!", options: ["afraid", "worried", "anxious", "frightening"], answer: "afraid", explanation: "afraid of. Worried a anxious mají about; frightening = děsivý (věc)." },
            { prompt: "Camp (5): The instructor helped me ___ my fear.", options: ["overcome", "win", "earn", "pass"], answer: "overcome", explanation: "overcome a fear = překonat strach." },
            { prompt: "Camp (6): I'm already looking forward ___ going back next year.", options: ["to", "for", "on", "at"], answer: "to", explanation: "look forward to + -ing." }
          ]
        }
      ]
    }
  ]
});
