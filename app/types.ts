export type TripRequest = {
  destination: string;
  budget: number;
  days: number;
  travelers: number;
};

export type Place = {
  name: string;
  description: string;
};

export type DayPlan = {
  day: number;
  places: Place[];
  restaurant: Place;
};

export type Trip = {
  request: TripRequest;
  itinerary: DayPlan[];
};