const { test, expect } = require("@playwright/test");
const { createProfile, startItem, finishRun } = require("../helpers");

const WRITING = "5-anglictina-pet-writing";

/** Start the writing practice with only the given section ticked. */
async function startSection(page, sectionId) {
  await page.goto(`/#/run/${WRITING}`);
  const boxes = page.locator(".section-picker input[type=checkbox]");
  await expect(boxes).toHaveCount(3);
  for (let i = 0; i < (await boxes.count()); i++) {
    const box = boxes.nth(i);
    if ((await box.getAttribute("value")) === sectionId) await box.check();
    else await box.uncheck();
  }
  await page.click("#start-btn");
  await expect(page.locator(".question-card[data-type=essay]")).toBeVisible();
  await expect(page.locator(".progress-text")).toContainText("Otázka 1 z 1");
}

test("essay: word count, model answer after writing, self-check score", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startSection(page, "email");
  const card = page.locator(".question-card");

  await expect(card.locator(".essay-notes li")).toHaveCount(4);
  await expect(card.locator(".essay-model")).toHaveCount(0);
  const submit = card.locator(".essay-submit");
  await expect(submit).toBeDisabled();

  await card.locator(".essay-input").fill("Dear Mr Hill, that is a great idea.");
  await expect(card.locator(".essay-count")).toContainText("8 slov");
  await expect(submit).toBeDisabled();

  await card.locator(".essay-input").fill(Array(25).fill("great").join(" "));
  await expect(card.locator(".essay-count")).toContainText("25 slov");
  await submit.click();

  await expect(card.locator(".essay-input")).toHaveAttribute("readonly", "");
  await expect(card.locator(".essay-model")).toBeVisible();
  const checks = card.locator(".essay-check input");
  await expect(checks).toHaveCount(4);
  await checks.nth(0).check();
  await checks.nth(2).check();
  await card.locator(".essay-rate").click();

  await expect(page.locator("#feedback")).toContainText("2 / 4");
  await page.click("#next-btn");
  await expect(page.locator("#results .results-score")).toHaveText("2 / 4");
  await expect(page.locator("a:has-text('Procvičit chyby')")).toBeVisible();
});

test("writing practice runs to the results screen", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await startItem(page, WRITING);
  const types = await finishRun(page);
  expect([...types]).toEqual(["essay"]);
});

test("writing guide lesson opens with its practice", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await page.goto("/#/lesson/5-anglictina-pet-writing-navod");
  await expect(page.locator(".lesson")).toContainText("because");
  await page.click("a:has-text('Procvičit')");
  await page.click("#start-btn");
  await expect(page.locator(".question-card")).toBeVisible();
});

test("essay prints with writing lines and the model answer in the key", async ({ page }) => {
  await createProfile(page, "Pátá", 5);
  await page.goto(`/#/print/${WRITING}`);
  await expect(page.locator(".print-essay").first()).toBeVisible();
  await expect(page.locator(".print-essay .print-line").first()).toBeVisible();
  await page.check("#print-key");
  await expect(page.locator(".print-key-list li").first()).not.toBeEmpty();
});
