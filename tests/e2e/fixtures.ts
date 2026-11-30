import { test as base, expect } from "@playwright/test";

// Keine echten Messdaten aus Tests: Umami und Lovable-Telemetrie werden blockiert,
// Web3Forms wird pro Test gemockt.
export const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route(/analytics\.oli-vera\.eu/, (r) => r.abort());
    await page.route(/\/__l5e\//, (r) => r.abort());
    await page.route(/api\.web3forms\.com/, (r) => r.abort());
    await provide(page);
  },
});

export { expect };
