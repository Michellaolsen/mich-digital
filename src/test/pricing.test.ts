import { describe, expect, it } from "vitest";
import { pricingTerms, serviceAddons, websitePlans } from "@/components/site/pricing-data";

describe("Website pricing", () => {
  it("charges 3 kroner for a onepager", () => {
    expect(websitePlans.find((plan) => plan.name === "Onepager")?.priceDkk).toBe(3);
  });
  it("charges 11 kroner for 5–10 subpages", () => {
    expect(websitePlans.find((plan) => plan.name === "5–10 undersider")?.priceDkk).toBe(11);
  });
  it("charges 16 kroner for more than 10 subpages", () => {
    expect(websitePlans.find((plan) => plan.name === "Mere end 10 undersider")?.priceDkk).toBe(16);
  });
  it("excludes personal service from website construction prices", () => {
    expect(pricingTerms.personalServiceIncluded).toBe(false);
  });
  it.each([
    ["launch", 3500],
    ["drone", 2500],
    ["testing", 4500],
    ["photos", 2000],
    ["maintenance", 500],
    ["visit", 750],
  ])("sets the approved starting price for %s to %i kroner", (id, price) => {
    expect(serviceAddons.find((service) => service.id === id)?.priceDkk).toBe(price);
  });
  it("charges maintenance monthly rather than as a one-off addon", () => {
    expect(serviceAddons.filter((service) => service.monthly).map((service) => service.id)).toEqual(["maintenance"]);
  });
});