// ICAO aircraft type-designator → human-friendly name.
// FR24 returns codes like "B789" or "A333" in `LiveFlight.type`; this map
// turns them into something a passenger would recognise. Anything missing
// falls back to the raw code via `formatAircraftType`.

const AIRCRAFT_TYPE_NAMES: Record<string, string> = {
  // --- Airbus ---
  A19N: "Airbus A319neo",
  A20N: "Airbus A320neo",
  A21N: "Airbus A321neo",
  A318: "Airbus A318",
  A319: "Airbus A319",
  A320: "Airbus A320",
  A321: "Airbus A321",
  A332: "Airbus A330-200",
  A333: "Airbus A330-300",
  A338: "Airbus A330-800neo",
  A339: "Airbus A330-900neo",
  A342: "Airbus A340-200",
  A343: "Airbus A340-300",
  A345: "Airbus A340-500",
  A346: "Airbus A340-600",
  A359: "Airbus A350-900",
  A35K: "Airbus A350-1000",
  A388: "Airbus A380-800",

  // --- Boeing ---
  B712: "Boeing 717",
  B722: "Boeing 727-200",
  B732: "Boeing 737-200",
  B733: "Boeing 737-300",
  B734: "Boeing 737-400",
  B735: "Boeing 737-500",
  B736: "Boeing 737-600",
  B737: "Boeing 737-700",
  B738: "Boeing 737-800",
  B739: "Boeing 737-900",
  B37M: "Boeing 737 MAX 7",
  B38M: "Boeing 737 MAX 8",
  B39M: "Boeing 737 MAX 9",
  B3XM: "Boeing 737 MAX 10",
  B742: "Boeing 747-200",
  B743: "Boeing 747-300",
  B744: "Boeing 747-400",
  B748: "Boeing 747-8",
  B752: "Boeing 757-200",
  B753: "Boeing 757-300",
  B762: "Boeing 767-200",
  B763: "Boeing 767-300",
  B764: "Boeing 767-400",
  B772: "Boeing 777-200",
  B77L: "Boeing 777-200LR",
  B773: "Boeing 777-300",
  B77W: "Boeing 777-300ER",
  B778: "Boeing 777-8",
  B779: "Boeing 777-9",
  B788: "Boeing 787-8",
  B789: "Boeing 787-9",
  B78X: "Boeing 787-10",

  // --- Embraer ---
  E170: "Embraer E170",
  E175: "Embraer E175",
  E190: "Embraer E190",
  E195: "Embraer E195",
  E290: "Embraer E190-E2",
  E295: "Embraer E195-E2",

  // --- Bombardier / Mitsubishi ---
  CRJ2: "Bombardier CRJ-200",
  CRJ7: "Bombardier CRJ-700",
  CRJ9: "Bombardier CRJ-900",
  CRJX: "Bombardier CRJ-1000",
  BCS1: "Airbus A220-100",
  BCS3: "Airbus A220-300",
};

export function formatAircraftType(typeCode: string | undefined | null): string {
  if (!typeCode) return "Unknown aircraft";
  const upper = typeCode.toUpperCase();
  return AIRCRAFT_TYPE_NAMES[upper] ?? upper;
}
