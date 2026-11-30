import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DataChart } from "@/components/site/DataChart";
import { translations } from "@/lib/i18n";

describe("DataChart im Server-HTML", () => {
  const d = translations.de.data;
  const html = renderToString(
    <DataChart
      regions={d.regions}
      caption={d.chartCaption}
      source={d.chartSource}
      chooseYear={d.chooseYear}
      changeLabel={d.changeLabel}
      regionLabel={d.regionLabel}
      unit={d.unit}
    />,
  );
  const text = html.replace(/<!-- -->/g, "");

  it("zeigt ohne JavaScript die echten Werte für 2020", () => {
    expect(text).toContain("width:89.6%");
    for (const v of ["90%", "73%", "54%", "36%", "30%", "24%"]) expect(text).toContain(v);
    expect(text).not.toContain("width:0%");
  });

  it("enthält eine Tabelle für Screenreader mit beiden Jahren und Deltas", () => {
    expect(text).toContain('<table class="sr-only">');
    expect(text).toContain('<th scope="row">China</th><td>87%</td><td>90%</td><td>+2</td>');
    expect(text).toContain('<th scope="row">Niederlande</th><td>46%</td><td>54%</td><td>+9</td>');
  });
});
