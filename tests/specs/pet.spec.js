const { test, expect } = require("@playwright/test");
const { createProfile, startItem, finishRun } = require("../helpers");

// PET (B1 Preliminary) daily practice for grade 5, inside Angličtina.
const ITEMS = [
  "5-anglictina-pet-reading-1-signs",
  "5-anglictina-pet-reading-2-matching",
  "5-anglictina-pet-reading-3-long-text",
  "5-anglictina-pet-reading-4-gapped-text",
  "5-anglictina-pet-reading-5-cloze",
  "5-anglictina-pet-reading-6-open-cloze",
  "5-anglictina-pet-listening-1-pictures",
  "5-anglictina-pet-listening-2-dialogues",
  "5-anglictina-pet-listening-3-notes",
  "5-anglictina-pet-listening-4-interview",
  "5-anglictina-pet-mini-test-1"
];

const GRAMMAR = [
  "5-anglictina-pet-grammar-conditionals-0-1",
  "5-anglictina-pet-grammar-conditionals-2",
  "5-anglictina-pet-grammar-passive",
  "5-anglictina-pet-grammar-ing-or-to",
  "5-anglictina-pet-grammar-relative-clauses",
  "5-anglictina-pet-grammar-must-have-to",
  "5-anglictina-pet-grammar-reported-speech",
  "5-anglictina-pet-grammar-used-to",
  "5-anglictina-pet-grammar-for-since",
  "5-anglictina-pet-grammar-comparisons",
  "5-anglictina-pet-grammar-future",
  "5-anglictina-pet-grammar-indirect-questions"
];

for (const id of GRAMMAR) {
  test(`${id}: lesson opens and its practice runs to the results screen`, async ({ page }) => {
    await createProfile(page, "Pátá", 5);
    await page.goto(`/#/lesson/${id}`);
    await expect(page.locator(".lesson .lesson-table").first()).toBeVisible();
    await page.click("a:has-text('Procvičit')");
    await page.click("#start-btn");
    const types = await finishRun(page);
    expect(types.has("choice")).toBe(true);
    await expect(page.locator("#results")).toBeVisible();
  });
}

test("every PET item builds a run", async ({ page }) => {
  const problems = [];
  page.on("pageerror", (e) => problems.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });

  await createProfile(page, "Pátá", 5);
  for (const id of ITEMS) {
    await startItem(page, id);
    await expect(page.locator(".question-card")).toBeVisible();
  }
  expect(problems, problems.join("\n")).toHaveLength(0);
});

test("PET intro lesson opens", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await page.goto("/#/lesson/5-anglictina-pet-o-zkousce");
  await expect(page.locator("main")).toContainText("B1 Preliminary");
});

test("PET mini-test runs to the results screen with a school grade", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startItem(page, "5-anglictina-pet-mini-test-1");
  const types = await finishRun(page);
  expect([...types].sort()).toEqual(["choice", "write"]);
  await expect(page.locator(".results-grade")).toBeVisible();
});

test("Listening 3 plays one talk with its six notes in order", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startItem(page, "5-anglictina-pet-listening-3-notes");
  await expect(page.locator(".progress-text")).toContainText("Otázka 1 z 6");
  await expect(page.locator(".prompt")).toContainText(/The camp lasts|On Friday, the bus leaves/);
  const types = await finishRun(page);
  expect([...types]).toEqual(["write"]);
});

test("subject page filters items by tag and remembers the filter", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await page.goto("/#/g/5/anglictina");
  const cards = page.locator(".item-card");
  const all = await cards.count();
  await expect(page.locator(".item-card[data-id='5-anglictina-unit3-test']")).toBeVisible();

  await page.click(".tag-filter .chip:has-text('PET')");
  await expect(page.locator(".tag-filter .chip.active")).toContainText("PET");
  await expect(page.locator(".item-card[data-id='5-anglictina-unit3-test']")).toHaveCount(0);
  await expect(page.locator(".item-card[data-id='5-anglictina-pet-mini-test-1']")).toBeVisible();
  const pet = await cards.count();
  await expect(page.locator(".item-card .tag", { hasText: "PET" })).toHaveCount(pet);

  // Back from a run keeps the PET filter.
  await page.goto("/#/");
  await page.goto("/#/g/5/anglictina");
  await expect(page.locator(".tag-filter .chip.active")).toContainText("PET");
  await expect(cards).toHaveCount(pet);

  await page.click(".tag-filter .chip:has-text('Ostatní')");
  await expect(page.locator(".item-card[data-id='5-anglictina-pet-mini-test-1']")).toHaveCount(0);
  const other = await cards.count();
  expect(pet + other).toBe(all);

  await page.click(".tag-filter .chip:has-text('Vše')");
  await expect(cards).toHaveCount(all);
});

test("subjects without tagged items show no filter", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await page.goto("/#/g/5/cestina");
  await expect(page.locator(".item-card").first()).toBeVisible();
  await expect(page.locator(".tag-filter")).toHaveCount(0);
});

test("an ordered section keeps its items in text order", async ({ page }) => {
  await page.goto("/");
  const prompts = await page.evaluate(() => {
    const items = ["(1) a ___", "(2) b ___", "(3) c ___", "(4) d ___", "(5) e ___", "(6) f ___"]
      .map((prompt) => ({ prompt, options: ["x", "y"], answer: "x" }));
    const content = { id: "t", sections: [{ id: "cloze", type: "choice", ordered: true, passage: "text", items }] };
    return School.engine.buildRun(content, { length: 10 }).cards.map((c) => c.item.prompt);
  });
  expect(prompts).toEqual(["(1) a ___", "(2) b ___", "(3) c ___", "(4) d ___", "(5) e ___", "(6) f ___"]);
});
