import { useCallback, useEffect, useMemo, useState } from "react";
import { loadAirports, searchAirports, type Airport } from "../data/airports";

/**
 * Lifted airport search state so the suggestion list can render in a docked panel
 * (Flightradar24-style “bubble”) while the input stays on the map.
 */
export function useAirportSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [databaseReady, setDatabaseReady] = useState(false);
  const [databaseError, setDatabaseError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadAirports()
      .then(() => {
        if (!cancelled) setDatabaseReady(true);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setDatabaseError(
          error instanceof Error ? error.message : "Failed to load airports.",
        );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const results = useMemo(
    () => (databaseReady ? searchAirports(query) : []),
    [query, databaseReady],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const showSuggestionPanel = open && query.trim().length > 0;

  const confirmSelection = useCallback((airport: Airport) => {
    setQuery(`${airport.name} (${airport.iata})`);
    setOpen(false);
  }, []);

  return {
    query,
    setQuery,
    open,
    setOpen,
    activeIndex,
    setActiveIndex,
    databaseReady,
    databaseError,
    results,
    showSuggestionPanel,
    confirmSelection,
  };
}

export type AirportSearchState = ReturnType<typeof useAirportSearch>;
