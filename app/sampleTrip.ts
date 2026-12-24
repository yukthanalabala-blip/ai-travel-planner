import type { DayPlan, Trip, TripRequest } from "./types";

export function createSampleTrip(request: TripRequest): Trip {
  const itinerary: DayPlan[] = [];

  for (let day = 1; day <= request.days; day++) {
    itinerary.push({
      day,
      places: [
        { name: `Sample museum ${day}`, description: "Morning visit" },
        { name: `Sample park ${day}`, description: "Afternoon walk" },
      ],
      restaurant: { name: `Sample restaurant ${day}`, description: "Dinner" },
    });
  }

  return { request, itinerary };
}