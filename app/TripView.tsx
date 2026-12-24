import type { Trip } from "./types";

export default function TripView({ trip }: { trip: Trip }) {
  const { destination, budget, days, travelers } = trip.request;

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold">Your trip to {destination}</h2>
      <p className="mt-1">
        Days: {days} · Travelers: {travelers} · Budget: ${budget}
      </p>

      {trip.itinerary.map((plan) => (
        <div key={plan.day} className="mt-4 rounded border p-4">
          <h3 className="text-lg font-bold">Day {plan.day}</h3>
          <ul className="mt-2 list-disc pl-5">
            {plan.places.map((place) => (
              <li key={place.name}>
                {place.name}: {place.description}
              </li>
            ))}
          </ul>
          <p className="mt-2">
            Eat at {plan.restaurant.name} ({plan.restaurant.description})
          </p>
        </div>
      ))}
    </section>
  );
}