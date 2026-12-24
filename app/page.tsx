"use client";

import { useState } from "react";
import { createSampleTrip } from "./sampleTrip";
import TripView from "./TripView";
import type { Trip } from "./types";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("3");
  const [travelers, setTravelers] = useState("1");
  const [trip, setTrip] = useState<Trip | null>(null);

  return (
    <main className="mx-auto max-w-md p-10">
      <h1 className="text-3xl font-bold">AI Travel Planner</h1>
      <p className="mt-2">Pick a destination and budget to plan your trip.</p>

      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setTrip(
            createSampleTrip({
              destination,
              budget: Number(budget),
              days: Number(days),
              travelers: Number(travelers),
            })
          );
        }}
      >
        <label className="flex flex-col gap-1">
          Destination
          <input
            className="rounded border p-2"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="Paris"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          Total budget (USD)
          <input
            className="rounded border p-2"
            type="number"
            min="1"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          Number of days
          <input
            className="rounded border p-2"
            type="number"
            min="1"
            max="14"
            value={days}
            onChange={(event) => setDays(event.target.value)}
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          Number of travelers
          <input
            className="rounded border p-2"
            type="number"
            min="1"
            max="10"
            value={travelers}
            onChange={(event) => setTravelers(event.target.value)}
            required
          />
        </label>

        <button className="rounded bg-blue-600 p-2 text-white" type="submit">
          Plan my trip
        </button>
      </form>

      {trip && <TripView trip={trip} />}
    </main>
  );
}