import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";

// Gate: keine Befunde mit Schwere „critical“ oder „serious“ (WCAG 2.1 A/AA).
for (const lang of ["de", "en", "it"] as const) {
  for (const scheme of ["light", "dark"] as const) {
    test(`axe: ${lang}, ${scheme} @mobile`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await page.goto(lang === "de" ? "/" : `/?lang=${lang}`);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const blocking = results.violations
        .filter((v) => v.impact === "critical" || v.impact === "serious")
        .map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× – ${v.nodes[0]?.target.join(" ")}`);
      expect(blocking).toEqual([]);
    });
  }
}
