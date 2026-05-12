// Thin client for the FlightRadar24 API. All requests go through Vite's
// dev proxy (see `vite.config.ts`), which attaches the bearer token
// server-side so the secret never reaches the browser.
//
// Reference: https://fr24api.flightradar24.com/docs

const BASE = "/api/fr24";

async function fr24<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.headers || {}),
    },
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `FR24 ${response.status} ${response.statusText}: ${body.slice(0, 200)}`,
    );
  }
  return response.json() as Promise<T>;
}

export interface LiveFlight {
  fr24_id: string;
  flight?: string;
  callsign?: string;
  lat: number;
  lon: number;
  track?: number;
  alt?: number;
  gspeed?: number;
  vspeed?: number;
  squawk?: string;
  timestamp?: string;
  source?: string;
  hex?: string;
  type?: string;
  reg?: string;
  painted_as?: string;
  operating_as?: string;
  orig_iata?: string;
  orig_icao?: string;
  dest_iata?: string;
  dest_icao?: string;
  eta?: string | null;
}

interface FlightPositionsResponse {
  data: LiveFlight[];
}

/**
 * Fetch live flight positions inbound to / outbound from a given airport
 * using the lightweight endpoint (positions only — no aircraft type, reg,
 * route, or ETA).
 */
export async function getLiveFlightsForAirport(
  iata: string,
  signal?: AbortSignal,
): Promise<LiveFlight[]> {
  const params = new URLSearchParams({
    airports: `both:${iata}`,
    limit: "30",
  });
  const data = await fr24<FlightPositionsResponse>(
    `/live/flight-positions/light?${params.toString()}`,
    { signal },
  );
  return data.data ?? [];
}

/**
 * Fetch the FULL set of live flight positions for an airport. Includes
 * `type`, `reg`, `painted_as`, `operating_as`, `orig_iata`, `dest_iata`,
 * and `eta` — needed to render special-livery cards (aircraft model + ETA
 * countdown) and to intersect by registration against our curated catalog.
 *
 * `limit` defaults to 100 because we want to catch every flight currently
 * within the airport's airspace, not just the closest few.
 */
export async function getLiveFullFlightsForAirport(
  iata: string,
  signal?: AbortSignal,
  limit = 200,
): Promise<LiveFlight[]> {
  const params = new URLSearchParams({
    airports: `both:${iata}`,
    limit: String(limit),
  });
  const data = await fr24<FlightPositionsResponse>(
    `/live/flight-positions/full?${params.toString()}`,
    { signal },
  );
  return data.data ?? [];
}
