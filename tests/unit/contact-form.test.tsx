// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CONTACT_ENDPOINT,
  CONTACT_LIMITS,
  CONTACT_TIMEOUT_MS,
  ContactForm,
} from "@/components/site/ContactForm";
import { translations } from "@/lib/i18n";

const c = translations.de.contact;

function fill() {
  fireEvent.change(screen.getByLabelText(c.nameLabel), { target: { value: "Ada" } });
  fireEvent.change(screen.getByLabelText(c.emailLabel), { target: { value: "ada@example.org" } });
  fireEvent.change(screen.getByLabelText(c.messageLabel), { target: { value: "Hallo" } });
  fireEvent.click(screen.getByRole("checkbox", { name: c.consent }));
}

describe("ContactForm", () => {
  beforeEach(() => render(<ContactForm c={c} />));
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("begrenzt die Eingaben", () => {
    expect(screen.getByLabelText(c.nameLabel).getAttribute("maxlength")).toBe(
      String(CONTACT_LIMITS.name),
    );
    expect(screen.getByLabelText(c.emailLabel).getAttribute("maxlength")).toBe(
      String(CONTACT_LIMITS.email),
    );
    expect(screen.getByLabelText(c.messageLabel).getAttribute("maxlength")).toBe(
      String(CONTACT_LIMITS.message),
    );
  });

  it("sendet Honeypot, Einwilligung und Schlüssel mit und meldet Erfolg", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ success: true })));
    vi.stubGlobal("fetch", fetchMock);
    fill();
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: c.submit }).closest("form")!);
    });
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(CONTACT_ENDPOINT);
    const body = init.body as FormData;
    expect(body.get("consent")).toBe("yes");
    expect(body.get("access_key")).toBeTruthy();
    expect(body.has("botcheck")).toBe(false); // nicht angehakt → nicht gesendet
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(await screen.findByText(c.success)).toBeTruthy();
  });

  it("meldet einen Fehler bei HTTP-Fehler", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ success: true }), { status: 500 })),
    );
    fill();
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: c.submit }).closest("form")!);
    });
    expect(await screen.findByText(c.error)).toBeTruthy();
  });

  it("bricht nach dem Timeout ab", async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "fetch",
      vi.fn(
        (_url: string, init: RequestInit) =>
          new Promise((_, reject) => {
            init.signal?.addEventListener("abort", () =>
              reject(new DOMException("aborted", "AbortError")),
            );
          }),
      ),
    );
    fill();
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: c.submit }).closest("form")!);
    });
    expect(screen.getByRole("button", { name: c.sending })).toBeTruthy();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(CONTACT_TIMEOUT_MS + 1);
    });
    expect(screen.getByText(c.error)).toBeTruthy();
  });
});
