import { createSampleTrip } from "../../sampleTrip";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const destination = String(body?.destination ?? "").trim();
  const budget = Number(body?.budget);
  const days = Number(body?.days);
  const travelers = Number(body?.travelers);

  const isValid =
    destination.length > 0 &&
    budget > 0 &&
    Number.isInteger(days) && days >= 1 && days <= 14 &&
    Number.isInteger(travelers) && travelers >= 1 && travelers <= 10;

  if (!isValid) {
    return Response.json(
      { error: "Please check your trip details." },
      { status: 400 }
    );
  }

  const trip = createSampleTrip({ destination, budget, days, travelers });
  return Response.json(trip);
}