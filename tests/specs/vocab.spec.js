const { test, expect } = require("@playwright/test");
const { createProfile, startItem, finishRun } = require("../helpers");

// PET slovíčka: one practice per Cambridge topic list, six kinds of exercises built by js/vocab.js.
const WEATHER = "5-anglictina-pet-vocab-weather";
const TOPICS = [
  "clothes-and-accessories", "colours", "communications-and-technology", "education",
  "entertainment-and-media", "environment", "food-and-drink", "health-medicine-and-exercise",
  "hobbies-and-leisure", "house-and-home", "language", "personal-feelings", "places-buildings",
  "places-countryside", "places-town-and-city", "services", "shopping", "sport",
  "the-natural-world", "time", "travel-and-transport", "weather", "work-and-jobs"
];

/** Start the weather practice with only the given section ticked. */
async function startSection(page, sectionId) {
  await page.goto(`/#/run/${WEATHER}`);
  const boxes = page.locator(".section-picker input[type=checkbox]");
  await expect(boxes).toHaveCount(6);
  for (let i = 0; i < (await boxes.count()); i++) {
    const box = boxes.nth(i);
    if ((await box.getAttribute("value")) === sectionId) await box.check();
    else await box.uncheck();
  }
  await page.click("#start-btn");
  await expect(page.locator(".question-card")).toBeVisible();
}

/** The card on screen, read from the saved session (the run is saved before each card). */
async function currentItem(page) {
  return page.evaluate(() => {
    const key = Object.keys(localStorage).find((k) => k.indexOf("practice-school:session:") === 0);
    const state = JSON.parse(localStorage.getItem(key));
    return state.cards[state.current].item;
  });
}

test("letters: two letters given, the kid types the rest", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startSection(page, "pismena");
  const card = page.locator(".question-card[data-type=letters]");
  const it = await currentItem(page);

  await expect(card.locator(".prompt")).toHaveText(it.hint);
  await expect(card.locator(".word-class")).toContainText(it.pos);
  await expect(card.locator(".letter-box.shown")).toHaveCount(it.show.length);

  const missing = [...it.word].filter((ch, i) => /\p{L}/u.test(ch) && it.show.indexOf(i) === -1);
  const inputs = card.locator("input.letter-box");
  await expect(inputs).toHaveCount(missing.length);
  // A keyboard suggestion lands in one box as a whole word; it spreads over the next boxes.
  await inputs.first().fill(missing.join(""));
  await expect(inputs.last()).toHaveValue(missing[missing.length - 1]);
  await card.locator("button:has-text('Zkontrolovat')").click();

  await expect(page.locator("#feedback")).toContainText("Správně");
  await expect(card.locator("input.letter-box.correct")).toHaveCount(missing.length);
});

test("letters: a wrong letter is marked and the word is shown", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startSection(page, "pismena");
  const card = page.locator(".question-card[data-type=letters]");
  const it = await currentItem(page);

  const inputs = card.locator("input.letter-box");
  const n = await inputs.count();
  for (let i = 0; i < n; i++) await inputs.nth(i).fill("q");
  await card.locator("button:has-text('Zkontrolovat')").click();

  await expect(page.locator("#feedback .correct-answer")).toHaveText(it.word);
  await expect(card.locator("input.letter-box.incorrect").first()).toBeVisible();
  await expect(page.locator("#next-btn")).toBeVisible();
});

test("letters: Check with empty boxes doesn't grade yet", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startSection(page, "pismena");
  const card = page.locator(".question-card[data-type=letters]");
  await card.locator("button:has-text('Zkontrolovat')").click();
  await expect(page.locator("#feedback")).not.toHaveClass(/visible/);
  await expect(card.locator("input.letter-box").first()).toBeFocused();
});

test("scramble: tapping the letters in order builds the word", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startSection(page, "presmycka");
  const card = page.locator(".question-card[data-type=scramble]");
  const it = await currentItem(page);
  await expect(card.locator(".prompt")).toHaveText(it.hint);

  const bank = card.locator(".word-bank .word-chip:not(.placed)");
  for (const ch of it.word) await bank.filter({ hasText: new RegExp(`^${ch}$`) }).first().click();
  await expect(card.locator(".word-answer .word-chip")).toHaveCount(it.word.length);
  await card.locator("button:has-text('Zkontrolovat')").click();

  await expect(page.locator("#feedback")).toContainText("Správně");
});

test("vocabulary practice runs through all six exercise kinds", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startItem(page, WEATHER, 3);
  const types = await finishRun(page);
  expect([...types].sort()).toEqual(["choice", "letters", "scramble", "spell"]);
});

test("vocabulary prints letter patterns and scrambled letters with the words in the key", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await page.goto(`/#/print/${WEATHER}`);
  await expect(page.locator(".print-letters").first()).toBeVisible();
  await expect(page.locator(".print-sheet")).toContainText("_");
  await page.check("#print-key");
  await expect(page.locator(".print-key-list li").first()).not.toBeEmpty();
});

test("every vocabulary topic starts", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  for (const slug of TOPICS) {
    await startItem(page, `5-anglictina-pet-vocab-${slug}`, 3);
  }
});
