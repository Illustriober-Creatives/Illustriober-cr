import { describe, expect, it } from "vitest";
import { findServiceLabel, services } from "./services";

describe("findServiceLabel", () => {
  it("maps a home page service id to the enquiry form label", () => {
    expect(findServiceLabel("mobile-app")).toBe("Mobile app");
  });

  it("returns an empty string for unknown or missing ids", () => {
    expect(findServiceLabel("logo-design")).toBe("");
    expect(findServiceLabel(null)).toBe("");
  });

  it("keeps ids unique so each row opens the right option", () => {
    expect(new Set(services.map((service) => service.id)).size).toBe(services.length);
  });
});
