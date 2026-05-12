import { useCallback, useEffect, useState } from "react";
import { MapPanel } from "./components/MapPanel";
import { Sidebar } from "./components/Sidebar";
import type { Airport } from "./data/airports";
import { useAirportSearch } from "./hooks/useAirportSearch";
import { useSpecialLiveriesAtAirport } from "./lib/useSpecialLiveriesAtAirport";

export default function App() {
  const airportSearch = useAirportSearch();
  const { confirmSelection } = airportSearch;
  const [searchedAirport, setSearchedAirport] = useState<Airport | null>(null);

  const handleAirportPick = useCallback(
    (airport: Airport) => {
      setSearchedAirport(airport);
      confirmSelection(airport);
    },
    [confirmSelection],
  );
  const [focusedRegistration, setFocusedRegistration] = useState<string | null>(null);

  const {
    liveries,
    loading,
    error,
    totalLiveFlights,
    specialMatchCount,
    lastUpdated,
  } = useSpecialLiveriesAtAirport(searchedAirport);

  // Drop the focus when the airport changes; the previously-focused tail
  // very likely isn't in the new airport's airspace.
  useEffect(() => {
    setFocusedRegistration(null);
  }, [searchedAirport]);

  // If the focused registration disappears from the live feed (landed,
  // out of range, repainted), clear the focus so the map re-centers.
  useEffect(() => {
    if (!focusedRegistration) return;
    const stillHere = liveries.some(
      (entry) => entry.flight.reg === focusedRegistration,
    );
    if (!stillHere) setFocusedRegistration(null);
  }, [liveries, focusedRegistration]);

  return (
    <div className="relative flex h-screen overflow-hidden bg-night-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[700] h-px bg-sky-accent/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[700] h-px bg-sky-accent/5" />

      <MapPanel
        searchedAirport={searchedAirport}
        liveries={liveries}
        loading={loading}
        error={error}
        focusedRegistration={focusedRegistration}
        airportSearch={airportSearch}
        onAirportPick={handleAirportPick}
        onLiverySelect={setFocusedRegistration}
      />

      <Sidebar
        airport={searchedAirport}
        liveries={liveries}
        loading={loading}
        error={error}
        totalLiveFlights={totalLiveFlights}
        specialMatchCount={specialMatchCount}
        lastUpdated={lastUpdated}
        focusedRegistration={focusedRegistration}
        airportSearch={airportSearch}
        onAirportPick={handleAirportPick}
        onSelectFlight={setFocusedRegistration}
      />
    </div>
  );
}
