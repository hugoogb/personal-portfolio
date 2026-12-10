// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startLinkClicks } from "@/client/linkClicks";
import { CONTACT } from "@/constants/strings.constants";
import { PLACE_BY_ID } from "@/content/places";
import { copyEmail, runPrimary, runSecondary } from "@/hud/actions";

const track = vi.fn();

startLinkClicks();

beforeEach(() => {
  track.mockClear();
  vi.stubGlobal("umami", { track });
  vi.stubGlobal("open", vi.fn());
});
afterEach(() => vi.unstubAllGlobals());

const click = (href: string) => {
  document.body.innerHTML = `<a href="${href}"><span>link</span></a>`;
  const event = new MouseEvent("click", { bubbles: true, cancelable: true });
  document.querySelector("span")!.dispatchEvent(event);
  return event;
};

describe("link clicks", () => {
  it("names the contact method", () => {
    click(`mailto:${CONTACT.EMAIL}`);
    click(CONTACT.GITHUB);
    click(CONTACT.LINKEDIN);
    expect(track.mock.calls).toEqual([
      ["contact-click", { method: "email" }],
      ["contact-click", { method: "github" }],
      ["contact-click", { method: "linkedin" }],
    ]);
  });

  it("records the address of a project link", () => {
    click("https://readledger.app");
    expect(track).toHaveBeenCalledWith("project-click", { url: "https://readledger.app" });
  });

  it("ignores links within the page", () => {
    click("#about");
    expect(track).not.toHaveBeenCalled();
  });

  it("never holds up the link, even without the analytics script", () => {
    expect(click("https://readledger.app").defaultPrevented).toBe(false);
    vi.stubGlobal("umami", undefined);
    expect(() => click("https://readledger.app")).not.toThrow();
  });

  it("counts the town's keyboard shortcuts and the copied email", async () => {
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
    runPrimary(PLACE_BY_ID.rl);
    runSecondary(PLACE_BY_ID.post);
    await copyEmail();
    expect(track.mock.calls).toEqual([
      ["project-click", { url: "https://readledger.app" }],
      ["contact-click", { method: "linkedin" }],
      ["contact-click", { method: "email" }],
    ]);
  });
});
