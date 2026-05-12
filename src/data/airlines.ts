// ICAO airline code → friendly name. FR24 returns codes like "JAL" or "BAW"
// in `painted_as` / `operating_as`. Falls back to the raw code via
// `formatAirline` so unknown carriers still render something sensible.

const AIRLINE_NAMES: Record<string, string> = {
  // Asia-Pacific
  JAL: "Japan Airlines",
  ANA: "All Nippon Airways",
  ANK: "ANA Wings",
  KAL: "Korean Air",
  AAR: "Asiana Airlines",
  EVA: "EVA Air",
  CAL: "China Airlines",
  CPA: "Cathay Pacific",
  HDA: "Cathay Dragon",
  CCA: "Air China",
  CES: "China Eastern",
  CSN: "China Southern",
  HVN: "Vietnam Airlines",
  THA: "Thai Airways",
  SIA: "Singapore Airlines",
  SLK: "Scoot",
  MAS: "Malaysia Airlines",
  AXM: "AirAsia",
  GIA: "Garuda Indonesia",
  PAL: "Philippine Airlines",
  AIC: "Air India",
  AXB: "Air India Express",
  IGO: "IndiGo",
  ANZ: "Air New Zealand",
  QFA: "Qantas",
  JST: "Jetstar",
  VOZ: "Virgin Australia",

  // Middle East / Africa
  UAE: "Emirates",
  ETD: "Etihad",
  QTR: "Qatar Airways",
  SVA: "Saudia",
  THY: "Turkish Airlines",
  RAM: "Royal Air Maroc",
  ETH: "Ethiopian Airlines",
  MSR: "EgyptAir",
  ELY: "El Al",
  KAC: "Kuwait Airways",

  // Europe
  BAW: "British Airways",
  EZY: "easyJet",
  RYR: "Ryanair",
  VIR: "Virgin Atlantic",
  AFR: "Air France",
  KLM: "KLM",
  DLH: "Lufthansa",
  CFG: "Condor",
  EWG: "Eurowings",
  BER: "Air Berlin",
  SWR: "Swiss",
  AUA: "Austrian",
  IBE: "Iberia",
  VLG: "Vueling",
  TAP: "TAP Air Portugal",
  SAS: "SAS",
  FIN: "Finnair",
  AZA: "ITA Airways",
  LOT: "LOT Polish",
  AEE: "Aegean",

  // Americas
  AAL: "American Airlines",
  DAL: "Delta Air Lines",
  UAL: "United Airlines",
  SWA: "Southwest",
  ASA: "Alaska Airlines",
  JBU: "JetBlue",
  FFT: "Frontier",
  NKS: "Spirit",
  HAL: "Hawaiian Airlines",
  ACA: "Air Canada",
  WJA: "WestJet",
  POE: "Porter",
  AMX: "Aeroméxico",
  VOI: "Volaris",
  TAM: "LATAM Brasil",
  LAN: "LATAM",
  ARG: "Aerolíneas Argentinas",
  AVA: "Avianca",
  CMP: "Copa Airlines",

  // Cargo (often appears in airport feeds)
  FDX: "FedEx Express",
  UPS: "UPS Airlines",
  CLX: "Cargolux",
  CKS: "Atlas Air",
  GTI: "Atlas Air",
  GEC: "Lufthansa Cargo",
  ABW: "AirBridgeCargo",
  CKK: "China Cargo",
};

export function formatAirline(
  code: string | undefined | null,
  fallback?: string,
): string {
  if (!code) return fallback ?? "Unknown";
  const upper = code.toUpperCase();
  return AIRLINE_NAMES[upper] ?? fallback ?? upper;
}
