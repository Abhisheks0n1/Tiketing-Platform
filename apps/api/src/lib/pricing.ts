export interface PricingRules {
  timeWeight: number;
  demandWeight: number;
  inventoryWeight: number;
}

export interface PricingFactors {
  daysUntilEvent: number;
  bookingsInLastHour: number;
  remainingInventoryPercent: number;
}

export function calculatePrice(
  basePrice: number,
  rules: PricingRules,
  factors: PricingFactors,
  floor: number,
  ceiling: number
) {
  let timeAdj = 0;
 
  if (factors.daysUntilEvent <= 1) {
    timeAdj = 0.5;
  } else if (factors.daysUntilEvent <= 7) {
    timeAdj = 0.2; 
  }

  let demandAdj = 0;
  
  if (factors.bookingsInLastHour > 10) {
    demandAdj = 0.15;
  }

  let inventoryAdj = 0;
  if (factors.remainingInventoryPercent < 20) {
    inventoryAdj = 0.25;
  }

  const weightedAdjustment =
    timeAdj * rules.timeWeight +
    demandAdj * rules.demandWeight +
    inventoryAdj * rules.inventoryWeight;

  let finalPrice = basePrice * (1 + weightedAdjustment);

  finalPrice = Math.max(floor, Math.min(ceiling, finalPrice));

  return {
    finalPrice: Number(finalPrice.toFixed(2)),
    breakdown: {
      basePrice,
      weightedAdjustment,
      rules: {
        time: { adjustment: timeAdj, weight: rules.timeWeight },
        demand: { adjustment: demandAdj, weight: rules.demandWeight },
        inventory: { adjustment: inventoryAdj, weight: rules.inventoryWeight },
      },
    },
  };
}
