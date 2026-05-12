import { useEffect, useState } from "react";
import type { Airport } from "../data/airports";
import { findSpecialLiveryByRegistration, type SpecialLivery } from "../data/specialLiveries";
import { getLiveFullFlightsForAirport, type LiveFlight } from "./fr24";

/**
 * A live flight at the searched airport. `catalog` is populated when the
 * registration matches our curated special-livery list (used to render the
 * SPECIAL LIVERY badge + livery name). Most flights have `catalog: null`.
 */
export interface LiveSpecialLivery {
  catalog: SpecialLivery | null;
  flight: LiveFlight;
}

interface State {
  liveries: LiveSpecialLivery[];
  loading: boolean;
  error: string | null;
  /** Total flights returned (same as `liveries.length` now). */
  totalLiveFlights: number;
  /** How many of the live flights matched our curated catalog. */
  specialMatchCount: number;
  lastUpdated: Date | null;
}

const REFRESH_MS = 30_000;

/**
 * Fetches live FR24 flights at the chosen airport on a 30-second cadence.
 * Returns every flight (not just catalog matches) and tags the ones whose
 * registration is in our curated special-livery catalog.
 */
export function useSpecialLiveriesAtAirport(airport: Airport | null): State {
  const [state, setState] = useState<State>({
    liveries: [],
    loading: false,
    error: null,
    totalLiveFlights: 0,
    specialMatchCount: 0,
    lastUpdated: null,
  });

  useEffect(() => {
    if (!airport) {
      setState({
        liveries: [],
        loading: false,
        error: null,
        totalLiveFlights: 0,
        specialMatchCount: 0,
        lastUpdated: null,
      });
      return;
    }

    let cancelled = false;
    let controller: AbortController | null = null;

    const fetchOnce = async () => {
      controller?.abort();
      controller = new AbortController();
      setState((prev) => ({ ...prev, loading: true, error: null }));
      try {
        const flights = await getLiveFullFlightsForAirport(
          airport.iata,
          controller.signal,
        );
        if (cancelled) return;

        const enriched: LiveSpecialLivery[] = flights.map((flight) => ({
          catalog: findSpecialLiveryByRegistration(flight.reg) ?? null,
          flight,
        }));

        // Order: catalog matches first (most interesting), then by current
        // status — airborne first, then on the ground; within each, sort by
        // airline / callsign for a stable list.
        enriched.sort((a, b) => {
          if (!!a.catalog !== !!b.catalog) return a.catalog ? -1 : 1;
          const aAirborne = (a.flight.alt ?? 0) > 500 ? 0 : 1;
          const bAirborne = (b.flight.alt ?? 0) > 500 ? 0 : 1;
          if (aAirborne !== bAirborne) return aAirborne - bAirborne;
          const aLabel = a.catalog?.airline ?? a.flight.painted_as ?? a.flight.operating_as ?? a.flight.callsign ?? "";
          const bLabel = b.catalog?.airline ?? b.flight.painted_as ?? b.flight.operating_as ?? b.flight.callsign ?? "";
          return aLabel.localeCompare(bLabel);
        });

        const specialMatchCount = enriched.reduce(
          (acc, entry) => (entry.catalog ? acc + 1 : acc),
          0,
        );

        setState({
          liveries: enriched,
          loading: false,
          error: null,
          totalLiveFlights: flights.length,
          specialMatchCount,
          lastUpdated: new Date(),
        });
      } catch (error: unknown) {
        if (cancelled || (error as { name?: string })?.name === "AbortError") return;
        const message = error instanceof Error ? error.message : "Failed to load flights.";
        const friendly =
          message.includes("401") || message.includes("403")
            ? "FR24 rejected the request. Check FR24_API_TOKEN in .env.local and restart `npm run dev`."
            : message;
        setState((prev) => ({
          ...prev,
          loading: false,
          error: friendly,
        }));
      }
    };

    void fetchOnce();
    const interval = window.setInterval(fetchOnce, REFRESH_MS);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      controller?.abort();
    };
  }, [airport]);

  return state;
}
