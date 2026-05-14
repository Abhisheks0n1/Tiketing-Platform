import { describe, it, expect } from "vitest";
import { calculatePrice } from "./pricing.js";

describe("Pricing Engine", () => {
  const defaultRules = {
    timeWeight: 1.0,
    demandWeight: 1.0,
    inventoryWeight: 1.0,
  };

  const defaultFactors = {
    daysUntilEvent: 31,
    bookingsInLastHour: 0,
    remainingInventoryPercent: 100,
  };

  it("returns base price when no rules triggered", () => {
    const result = calculatePrice(100, defaultRules, defaultFactors, 50, 200);
    expect(result.finalPrice).toBe(100);
  });

  it("applies time-based rule (+20% within 7 days)", () => {
    const factors = { ...defaultFactors, daysUntilEvent: 7 };
    const result = calculatePrice(100, defaultRules, factors, 50, 200);
    expect(result.finalPrice).toBe(120);
  });

  it("applies time-based rule (+50% tomorrow)", () => {
    const factors = { ...defaultFactors, daysUntilEvent: 1 };
    const result = calculatePrice(100, defaultRules, factors, 50, 200);
    expect(result.finalPrice).toBe(150);
  });

  it("applies demand-based rule (+15% for high velocity)", () => {
    const factors = { ...defaultFactors, bookingsInLastHour: 11 };
    const result = calculatePrice(100, defaultRules, factors, 50, 200);
    expect(result.finalPrice).toBe(115);
  });

  it("applies inventory-based rule (+25% when low inventory)", () => {
    const factors = { ...defaultFactors, remainingInventoryPercent: 19 };
    const result = calculatePrice(100, defaultRules, factors, 50, 200);
    expect(result.finalPrice).toBe(125);
  });

  it("combines multiple rules with weights", () => {
    const rules = {
      timeWeight: 0.5,
      demandWeight: 0.5,
      inventoryWeight: 0.0,
    };
    const factors = { 
      daysUntilEvent: 1, 
      bookingsInLastHour: 15, 
      remainingInventoryPercent: 100 
    };
    const result = calculatePrice(100, rules, factors, 50, 200);
    expect(result.finalPrice).toBe(132.5);
  });

  it("respects the price floor", () => {
    const rules = { timeWeight: 1, demandWeight: 1, inventoryWeight: 1 };
    const result = calculatePrice(100, rules, defaultFactors, 150, 200);
    expect(result.finalPrice).toBe(150);
  });

  it("respects the price ceiling", () => {
    const factors = { 
      daysUntilEvent: 1, 
      bookingsInLastHour: 15, 
      remainingInventoryPercent: 10 
    };
    const result = calculatePrice(100, defaultRules, factors, 50, 150);
    expect(result.finalPrice).toBe(150);
  });
});
