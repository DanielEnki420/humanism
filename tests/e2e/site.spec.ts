import { translations } from "@/lib/i18n";
import { expect, test } from "./fixtures";

const de = translations.de;
const en = translations.en;
const it_ = translations.it;

test.describe("Sprache", () => {
  test("Umschalten DE → EN → IT ändert Text, html lang und URL", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await page.getByRole("button", { name: "EN", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveURL(/\?lang=en$/);
    await expect(page.getByRole("heading", { name: en.objections.heading })).toBeVisible();
    await page.getByRole("button", { name: "IT", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "it");
    await expect(page.getByRole("heading", { name: it_.objections.heading })).toBeVisible();
    await page.getByRole("button", { name: "DE", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("gewählte Sprache bleibt nach Neuladen ohne ?lang erhalten", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "IT", exact: true }).click();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "it");
  });
});

test.describe("ohne JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const [lang, t] of Object.entries(translations)) {
    test(`?lang=${lang} liefert übersetztes Server-HTML`, async ({ page }) => {
      await page.goto(lang === "de" ? "/" : `/?lang=${lang}`);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { name: t.objections.heading })).toBeVisible();
    });
  }

  test("Diagramm zeigt die echten Werte", async ({ page }) => {
    await page.goto("/");
    const china = page.locator('[data-region="CN"]');
    await expect(china).toContainText("90%");
    await expect(china).toContainText("+2");
    await expect(page.locator('[data-region="NL"]')).toContainText("+9");
    await expect(page.getByRole("table")).toContainText("87%");
  });
});

test("Theme-Umschalter setzt und speichert den dunklen Modus", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: de.ui.toggleTheme }).click();
  await expect(html).toHaveClass(/dark/);
  await page.reload();
  await expect(html).toHaveClass(/dark/);
});

test("Inhaltsverzeichnis springt zum Kapitel", async ({ page }) => {
  await page.goto("/");
  const toc = page.getByRole("navigation", { name: de.ui.contents });
  await toc.getByRole("link", { name: de.data.label }).click();
  await expect(page).toHaveURL(/#daten$/);
  await expect(page.locator("#daten h2")).toBeInViewport();
});

test("Mobile-Menü öffnet und schließt mit Escape @mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "nur mobil");
  await page.goto("/");
  await page.getByRole("button", { name: de.ui.menuOpen }).click();
  const nav = page.locator("#mobile-nav");
  await expect(nav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await page.getByRole("button", { name: de.ui.menuOpen }).click();
  await nav.getByRole("link", { name: de.history.label }).click();
  await expect(nav).toBeHidden();
  await expect(page).toHaveURL(/#geschichte$/);
});

test("Quiz: alle Fragen beantworten und neu starten", async ({ page }) => {
  await page.goto("/#quiz");
  const quiz = page.locator("#quiz");
  const total = de.quiz.items.length;
  for (let i = 0; i < total; i++) {
    const item = de.quiz.items[i];
    await expect(quiz).toContainText(`${de.quiz.questionLabel} ${i + 1}/${total}`);
    await quiz.getByRole("button", { name: item.options[item.correct], exact: true }).click();
    await expect(quiz.getByRole("status")).toHaveText(item.explanation);
    await quiz.getByRole("button", { name: de.quiz.next }).click();
  }
  await expect(quiz).toContainText(`${total}/${total}`);
  await quiz.getByRole("button", { name: de.quiz.restart }).click();
  await expect(quiz).toContainText(`${de.quiz.questionLabel} 1/${total}`);
});

test("Diagramm wechselt zwischen 2020 und 2010", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#daten");
  const china = page.locator('[data-region="CN"]');
  await expect(china).toContainText("90%");
  await page.getByRole("button", { name: "2010", exact: true }).click();
  await expect(china).toContainText("87%");
  await expect(page.locator('[data-region="US"]')).toContainText("17%");
  await expect(page.getByRole("button", { name: "2010", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test.describe("Kontaktformular", () => {
  const fill = async (page: import("@playwright/test").Page) => {
    await page.goto("/#kontakt");
    await page.getByLabel(de.contact.nameLabel).fill("Ada Test");
    await page.getByLabel(de.contact.emailLabel).fill("ada@example.org");
    await page.getByLabel(de.contact.messageLabel).fill("Testnachricht");
    await page.getByRole("checkbox", { name: de.contact.consent }).check();
  };

  test("Erfolg bei positiver Antwort", async ({ page }) => {
    let body = "";
    await page.route(/api\.web3forms\.com/, async (r) => {
      body = r.request().postData() ?? "";
      await r.fulfill({ json: { success: true } });
    });
    await fill(page);
    await page.getByRole("button", { name: de.contact.submit }).click();
    await expect(page.getByText(de.contact.success)).toBeVisible();
    expect(body).toContain('name="consent"');
    expect(body).toContain("Testnachricht");
    await expect(page.getByLabel(de.contact.messageLabel)).toHaveValue("");
  });

  test("Fehlermeldung bei Serverfehler", async ({ page }) => {
    await page.route(/api\.web3forms\.com/, (r) =>
      r.fulfill({ status: 500, json: { success: false } }),
    );
    await fill(page);
    await page.getByRole("button", { name: de.contact.submit }).click();
    await expect(page.getByText(de.contact.error)).toBeVisible();
  });

  test("Pflichtfelder verhindern leeres Absenden", async ({ page }) => {
    let called = false;
    await page.route(/api\.web3forms\.com/, (r) => {
      called = true;
      return r.abort();
    });
    await page.goto("/#kontakt");
    await page.getByRole("button", { name: de.contact.submit }).click();
    expect(called).toBe(false);
    const valid = await page
      .getByLabel(de.contact.nameLabel)
      .evaluate((el: HTMLInputElement) => el.validity.valid);
    expect(valid).toBe(false);
  });
});
