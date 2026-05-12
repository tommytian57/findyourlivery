// Worldwide airport database.
//
// Loaded lazily from `/airports.json` (served from `public/`) on first use,
// so it doesn't bloat the initial JS bundle. The JSON contains ~6000
// commercial airports (every entry in OpenFlights with a valid IATA code).
//
// Once loaded, the data is kept in module memory; subsequent searches are
// synchronous against the in-memory array.

export interface Airport {
  iata: string;
  icao: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

let cache: Airport[] | null = null;
let inflight: Promise<Airport[]> | null = null;

export function loadAirports(): Promise<Airport[]> {
  if (cache) return Promise.resolve(cache);
  if (inflight) return inflight;
  inflight = fetch("/airports.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Failed to load airports.json: ${response.status} ${response.statusText}`,
        );
      }
      return response.json() as Promise<Airport[]>;
    })
    .then((data) => {
      cache = data;
      inflight = null;
      return data;
    })
    .catch((error: unknown) => {
      inflight = null;
      throw error;
    });
  return inflight;
}

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/**
 * Synchronous fuzzy search against the loaded airport database. Returns an
 * empty array if the database hasn't been loaded yet — call `loadAirports()`
 * first (typically once on focus / mount of the search bar).
 */
export function searchAirports(query: string, limit = 10): Airport[] {
  const list = cache;
  if (!list) return [];
  const q = normalize(query.trim());
  if (!q) return [];

  const scored: { airport: Airport; score: number }[] = [];
  for (const airport of list) {
    const iata = airport.iata.toLowerCase();
    const icao = airport.icao.toLowerCase();
    const name = normalize(airport.name);
    const city = normalize(airport.city);
    const country = normalize(airport.country);

    let score = Infinity;
    if (iata === q || icao === q) score = 0;
    else if (iata.startsWith(q) || icao.startsWith(q)) score = 1;
    else if (city.startsWith(q) || name.startsWith(q)) score = 2;
    else if (city.includes(q) || name.includes(q)) score = 3;
    else if (country.includes(q)) score = 4;

    if (score !== Infinity) scored.push({ airport, score });
  }

  scored.sort((a, b) => {
    if (a.score !== b.score) return a.score - b.score;
    // Tiebreak: prefer well-known airports (those with an ICAO code first,
    // then alphabetical by IATA so results are stable).
    const aHasIcao = a.airport.icao ? 0 : 1;
    const bHasIcao = b.airport.icao ? 0 : 1;
    if (aHasIcao !== bHasIcao) return aHasIcao - bHasIcao;
    return a.airport.iata.localeCompare(b.airport.iata);
  });

  return scored.slice(0, limit).map((entry) => entry.airport);
}
