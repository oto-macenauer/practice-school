/**
 * Slovíčka (PET vocabulary topics): a content file lists the words of one topic,
 * `School.vocab.topic` turns them into six sections of exercises (docs/PLAN.md §4).
 *
 * Word entry: [english, pos, czech, sentence, extra?]
 *   pos      — part of speech as in the Cambridge list: n, v, adj, adv, phr v, prep, …;
 *              "phrase" for a fixed group of words that is no phrasal verb (get wet)
 *   sentence — original English sentence with ___ where the word goes (exact form)
 *   extra    — optional { syn: [english words close enough in meaning to fit the same sentence;
 *              they are never offered as wrong options for this word, nor this word for them] }
 *
 * Wrong options are picked with a fixed seed, so prompts and options stay the same on
 * every load (prompts are mistake keys).
 */
School.vocab = (() => {
  const POS = {
    n: "podstatné jméno",
    "n pl": "podstatné jméno, množné číslo",
    v: "sloveso",
    "phr v": "frázové sloveso",
    phrase: "slovní spojení",
    adj: "přídavné jméno",
    adv: "příslovce",
    prep: "předložka",
    "prep phr": "předložková vazba",
    conj: "spojka",
    pron: "zájmeno",
    exclam: "citoslovce"
  };
  const OPTIONS = 4;
  const MIN_LETTERS = 3;

  function seededRandom(text) {
    let seed = 0;
    for (const ch of text) seed = (Math.imul(seed, 31) + ch.charCodeAt(0)) | 0;
    return function rand() {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(list, rand) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function toWord([en, pos, cz, sentence, extra]) {
    if (!POS[pos]) throw new Error(`vocab: unknown part of speech ${JSON.stringify(pos)} for ${JSON.stringify(en)}`);
    if (sentence && (sentence.match(/_{3,}/g) || []).length !== 1) {
      throw new Error(`vocab: sentence for ${JSON.stringify(en)} needs exactly one ___`);
    }
    return { en, pos, posCz: POS[pos], cz, sentence, syn: (extra && extra.syn) || [] };
  }

  const letterCount = (word) => (word.match(/\p{L}/gu) || []).length;

  /**
   * Same part of speech first, so the wrong options don't give the answer away by grammar.
   * `fits` narrows them further (the article before a gap) while enough are left.
   * Seeded per word and section, so editing one word doesn't reshuffle the others' options.
   */
  function wrongOptions(word, words, field, seed, fits) {
    const rand = seededRandom(seed + "|" + word.en);
    let usable = words.filter((o) => o !== word && o[field] !== word[field] &&
      word.syn.indexOf(o.en) === -1 && o.syn.indexOf(word.en) === -1);
    if (fits && usable.filter(fits).length >= OPTIONS - 1) usable = usable.filter(fits);
    const same = seededShuffle(usable.filter((o) => o.pos === word.pos), rand);
    const other = seededShuffle(usable.filter((o) => o.pos !== word.pos), rand);
    const picked = [];
    same.concat(other).forEach((o) => {
      if (picked.length < OPTIONS - 1 && picked.indexOf(o[field]) === -1) picked.push(o[field]);
    });
    return picked;
  }

  /** The first letter and one more, at a fixed position per word; short words show one. */
  function shownLetters(word) {
    const positions = [];
    [...word].forEach((ch, i) => { if (/\p{L}/u.test(ch)) positions.push(i); });
    if (positions.length <= MIN_LETTERS) return positions.slice(0, 1);
    const rest = positions.slice(1);
    const rand = seededRandom(word);
    return [positions[0], rest[Math.floor(rand() * rest.length)]];
  }

  const explain = (w) => `${w.en} (${w.posCz}) = ${w.cz}`;

  // Close enough for the words in the lists: "an" before a vowel sound.
  const takesAn = (word) => /^(hour|honest)/i.test(word) || (/^[aeiou]/i.test(word) && !/^(uni|use|usu|eu|one)/i.test(word));

  /** "a ___" / "an ___" in a sentence: wrong options must take the same article as the answer. */
  function sameArticle(sentence) {
    const m = /\b(an?) _{3,}/i.exec(sentence);
    if (!m) return null;
    const wantAn = m[1].toLowerCase() === "an";
    return (o) => takesAn(o.en) === wantAn;
  }

  function topic({ id, words: entries }) {
    const words = entries.map(toWord);
    // English and Czech are both prompts (mistake keys) and the answers of the other direction.
    ["en", "cz"].forEach((field) => {
      const seen = new Set();
      words.forEach((w) => {
        if (seen.has(w[field])) throw new Error(`vocab: ${id} lists ${JSON.stringify(w[field])} twice`);
        seen.add(w[field]);
      });
    });
    const typed = words.filter((w) => letterCount(w.en) >= MIN_LETTERS);

    return {
      id,
      sections: [
        {
          id: "vyznam", title: "Co to znamená?", icon: "🔤", type: "choice", pick: "auto",
          instructions: "Přečti si anglické slovo a vyber jeho český význam.",
          items: words.map((w) => ({
            prompt: w.en, say: w.en, answer: w.cz,
            options: [w.cz].concat(wrongOptions(w, words, "cz", id + "|vyznam")),
            explanation: explain(w)
          }))
        },
        {
          id: "preklad", title: "Jak se to řekne anglicky?", icon: "🇬🇧", type: "choice", pick: "auto",
          instructions: "Vyber anglické slovo, které odpovídá českému.",
          items: words.map((w) => ({
            prompt: `${w.cz} (${w.posCz})`, answer: w.en,
            options: [w.en].concat(wrongOptions(w, words, "en", id + "|preklad")),
            explanation: explain(w)
          }))
        },
        {
          id: "veta", title: "Doplň do věty", icon: "📝", type: "choice", pick: "auto",
          instructions: "Které slovo patří do mezery?",
          items: words.filter((w) => w.sentence).map((w) => ({
            prompt: w.sentence, answer: w.en,
            options: [w.en].concat(wrongOptions(w, words, "en", id + "|veta", sameArticle(w.sentence))),
            explanation: explain(w)
          }))
        },
        {
          id: "presmycka", title: "Přesmyčka", icon: "🔀", type: "scramble", pick: "auto",
          instructions: "Písmena se pomíchala. Klepej na ně ve správném pořadí.",
          items: typed.filter((w) => /^\p{L}+$/u.test(w.en)).map((w) => ({ word: w.en, hint: w.cz, pos: w.posCz }))
        },
        {
          id: "pismena", title: "Doplň písmena", icon: "🔡", type: "letters", pick: "auto",
          instructions: "Dvě písmena už jsou napsaná. Doplň ostatní.",
          items: typed.map((w) => ({ word: w.en, hint: w.cz, pos: w.posCz, show: shownLetters(w.en) }))
        },
        {
          id: "diktat", title: "Diktát", icon: "🎧", type: "spell", pick: "auto",
          instructions: "Poslechni si slovo a napiš ho.",
          items: words.map((w) => ({ word: w.en, hint: `${w.cz} (${w.posCz})` }))
        }
      ]
    };
  }

  return { topic, POS };
})();
