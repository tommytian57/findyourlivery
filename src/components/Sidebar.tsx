import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Loader2,
  PlaneLanding,
  PlaneTakeoff,
  Plane,
  Radio,
  ParkingSquare,
  SearchX,
  Sparkles,
} from "lucide-react";
import type { Airport } from "../data/airports";
import type { AirportSearchState } from "../hooks/useAirportSearch";
import type { LiveSpecialLivery } from "../lib/useSpecialLiveriesAtAirport";
import { LiveryCard } from "./LiveryCard";

interface SidebarProps {
  airport: Airport | null;
  liveries: LiveSpecialLivery[];
  loading: boolean;
  error: string | null;
  totalLiveFlights: number;
  specialMatchCount: number;
  lastUpdated: Date | null;
  focusedRegistration: string | null;
  onSelectFlight: (registration: string) => void;
  airportSearch: AirportSearchState;
  onAirportPick: (airport: Airport) => void;
}

type Bucket = "arriving" | "departed" | "ground" | "transiting";

function bucketize(
  entry: LiveSpecialLivery,
  iata: string,
): Bucket {
  const altitude = entry.flight.alt ?? 0;
  const groundSpeed = entry.flight.gspeed ?? 0;
  const isInbound = entry.flight.dest_iata?.toUpperCase() === iata.toUpperCase();
  const isOutbound = entry.flight.orig_iata?.toUpperCase() === iata.toUpperCase();

  if (altitude < 500 && groundSpeed < 40) return "ground";
  if (isInbound) return "arriving";
  if (isOutbound) return "departed";
  return "transiting";
}

export function Sidebar({
  airport,
  liveries,
  loading,
  error,
  totalLiveFlights,
  specialMatchCount,
  lastUpdated,
  focusedRegistration,
  onSelectFlight,
  airportSearch,
  onAirportPick,
}: SidebarProps) {
  const [showOthers, setShowOthers] = useState(false);

  const {
    showSuggestionPanel,
    query,
    results,
    activeIndex,
    setActiveIndex,
    databaseReady,
    databaseError,
  } = airportSearch;

  const collapsedBubble = !airport && !showSuggestionPanel;

  // Split: special liveries first, grouped by bucket; then everyone else.
  const grouped = useMemo(() => {
    const iata = airport?.iata ?? "";
    const specials: Record<Bucket, LiveSpecialLivery[]> = {
      arriving: [],
      departed: [],
      ground: [],
      transiting: [],
    };
    const others: LiveSpecialLivery[] = [];
    for (const entry of liveries) {
      if (entry.catalog) {
        specials[bucketize(entry, iata)].push(entry);
      } else {
        others.push(entry);
      }
    }
    return { specials, others };
  }, [liveries, airport]);

  return (
    <aside
      id="airport-side-dock"
      className={[
        "fixed z-[590] flex flex-col gap-0 border border-sky-accent/15 shadow-float backdrop-blur-md transition-[padding,box-shadow] duration-200 ease-out",
        collapsedBubble
          ? "right-6 top-28 rounded-2xl bg-night-900/70 px-3.5 py-2.5"
          : "right-6 top-28 flex min-h-0 max-h-[min(596px,calc(100vh-6.5rem))] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl bg-night-900/85 sm:right-8 sm:w-[min(400px,calc(100vw-48px))]",
      ].join(" ")}
    >
      {collapsedBubble ? (
        <div className="flex max-w-[16rem] items-center gap-2.5 pr-1">
          <Plane
            className="size-5 shrink-0 text-sky-accent"
            strokeWidth={2}
            aria-hidden
          />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold leading-tight text-white">
              FindYourLivery
            </p>
            <p className="mt-0.5 truncate font-sans text-[11px] leading-snug text-muted-soft">
              Use the bar above — results open here.
            </p>
          </div>
        </div>
      ) : (
        <>
          <header className="header-gradient shrink-0 border-b border-sky-accent/10 px-4 pb-4 pt-4 sm:px-5">
            <div className="flex items-center gap-2.5">
              <Plane
                className="size-6 shrink-0 text-sky-accent"
                strokeWidth={2}
                aria-hidden
              />
              <h1 className="font-display text-[1.3125rem] font-bold leading-tight tracking-tight text-white sm:text-xl">
                FindYourLivery
              </h1>
            </div>
            <p className="mt-2 font-sans text-sm leading-snug text-muted-soft">
              Live Aviation Monitoring System
            </p>
          </header>

          {showSuggestionPanel ? (
            <section className="flex min-h-0 flex-1 flex-col" aria-busy={!databaseReady}>
              <div className="shrink-0 border-b border-sky-accent/10 px-5 py-2.5">
                <div className="border-l-2 border-sky-accent pl-3">
                  <h2 className="font-display text-[0.6875rem] font-semibold uppercase leading-tight tracking-wide text-sky-accent">
                    Airport results
                  </h2>
                </div>
                <p className="font-sans mt-1 truncate text-[13px] text-muted-strong/85">
                  {databaseReady ? <>Matches for &ldquo;{query.trim()}&rdquo;</> : "Loading airports…"}
                </p>
              </div>

              <ul
                id="airport-suggestions-dock"
                role="listbox"
                aria-label="Airport search results"
                className="livery-scroll min-h-[8rem] flex-1 overflow-y-auto py-2"
              >
                {!databaseReady && !databaseError ? (
                  <li className="flex items-center gap-2 px-5 py-4 text-[14px] text-muted">
                    <Loader2 className="size-4 shrink-0 animate-spin" /> Loading airport index…
                  </li>
                ) : databaseError ? (
                  <li className="px-5 py-4 text-[14px] text-amber-accent">{databaseError}</li>
                ) : results.length === 0 ? (
                  <li className="px-5 py-4 text-[14px] text-muted">
                    No airports found for &ldquo;{query}&rdquo;
                  </li>
                ) : (
                  results.map((a, index) => (
                    <li
                      key={`${a.iata}-${a.icao}-${index}`}
                      id={`airport-opt-${a.iata}-${a.icao}-${index}`}
                      role="option"
                      aria-selected={index === activeIndex}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => onAirportPick(a)}
                        className={[
                          "flex w-full items-center justify-between gap-4 px-5 py-2.5 text-left transition-colors",
                          index === activeIndex
                            ? "bg-sky-accent/10"
                            : "hover:bg-sky-accent/5",
                        ].join(" ")}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-medium text-white">
                            {a.name}
                          </p>
                          <p className="truncate text-[12px] text-muted">
                            {a.city ? `${a.city} · ` : ""}{a.country}
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="font-mono text-[13px] font-semibold tracking-normal text-sky-accent">
                            {a.iata}
                          </p>
                          <p className="font-mono text-[11px] tracking-normal text-muted">
                            {a.icao || "—"}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))
                )}
              </ul>

              <p className="shrink-0 border-t border-sky-accent/10 px-5 py-2 font-sans text-[10px] text-muted-strong/65">
                Keyboard: ↑↓ to move · Enter to select · Esc closes
              </p>
            </section>
          ) : (
            <>
              <section className="shrink-0 border-b border-sky-accent/10 px-5 py-3">
                <div className="border-l-2 border-sky-accent pl-3">
                  <h2 className="font-display text-[0.6875rem] font-semibold uppercase leading-tight tracking-wide text-sky-accent">
                    Special liveries
                  </h2>
                </div>
                {airport ? (
                  <div className="mt-2 flex flex-wrap items-center gap-2 font-sans text-xs text-muted">
                    <span>
                      {totalLiveFlights} flight{totalLiveFlights === 1 ? "" : "s"} at {airport.iata}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-amber-accent/35 px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums text-amber-accent">
                      <Sparkles className="size-3" strokeWidth={2} />
                      {specialMatchCount} SPECIAL
                    </span>
                  </div>
                ) : (
                  <p className="font-sans mt-2 max-w-[20rem] text-sm leading-relaxed text-muted-strong/85">
                    Search an airport to see live traffic grouped by arrivals, departures, and ground.
                  </p>
                )}
              </section>

              <div className="livery-scroll min-h-[10rem] flex-1 space-y-4 overflow-y-auto px-5 py-3">
                {!airport ? (
                  <EmptyState
                    icon={<SearchX className="size-8 text-sky-accent/50" />}
                    title="No airport selected"
                    description="Type in the bar above — matching airports unfold in this panel. Pick one to scan for special liveries."
                  />
                ) : error ? (
                  <EmptyState
                    icon={<SearchX className="size-8 text-amber-accent/70" />}
                    title="Couldn't load live flights"
                    description={error}
                  />
                ) : loading && liveries.length === 0 ? (
                  <EmptyState
                    icon={<Radio className="size-8 animate-pulse text-sky-accent/50" />}
                    title="Scanning live traffic…"
                    description={`Querying FlightRadar24 for flights at ${airport.iata}.`}
                  />
                ) : (
                  <>
                    <SpecialGroup
                      title="ARRIVING"
                      icon={<PlaneLanding className="size-4 text-amber-accent" strokeWidth={2.5} />}
                      entries={grouped.specials.arriving}
                      iata={airport.iata}
                      focusedRegistration={focusedRegistration}
                      onSelectFlight={onSelectFlight}
                      emptyHint={`No special liveries inbound to ${airport.iata} right now.`}
                    />
                    <SpecialGroup
                      title="DEPARTED"
                      icon={<PlaneTakeoff className="size-4 text-sky-accent" strokeWidth={2.5} />}
                      entries={grouped.specials.departed}
                      iata={airport.iata}
                      focusedRegistration={focusedRegistration}
                      onSelectFlight={onSelectFlight}
                      emptyHint={`No special liveries outbound from ${airport.iata} right now.`}
                    />
                    <SpecialGroup
                      title="ON GROUND"
                      icon={<ParkingSquare className="size-4 text-muted-strong" strokeWidth={2.5} />}
                      entries={grouped.specials.ground}
                      iata={airport.iata}
                      focusedRegistration={focusedRegistration}
                      onSelectFlight={onSelectFlight}
                      emptyHint={`No special liveries on the ground at ${airport.iata} (or none transmitting ADS-B)`}
                    />
                    {grouped.specials.transiting.length > 0 && (
                      <SpecialGroup
                        title="PASSING"
                        icon={<Plane className="size-4 text-sky-accent/70" strokeWidth={2.5} />}
                        entries={grouped.specials.transiting}
                        iata={airport.iata}
                        focusedRegistration={focusedRegistration}
                        onSelectFlight={onSelectFlight}
                      />
                    )}

                    {grouped.others.length > 0 && (
                      <div className="mt-4 rounded-card border border-sky-accent/10 bg-night-900/60">
                        <button
                          type="button"
                          onClick={() => setShowOthers((v) => !v)}
                          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition-colors hover:bg-sky-accent/5"
                        >
                          <div className="flex items-center gap-2">
                            {showOthers ? (
                              <ChevronDown className="size-4 text-muted" />
                            ) : (
                              <ChevronRight className="size-4 text-muted" />
                            )}
                            <span className="font-sans text-[11px] font-semibold uppercase tracking-normal text-muted">
                              Other live traffic
                            </span>
                          </div>
                          <span className="font-mono text-[11px] tabular-nums text-muted">
                            {grouped.others.length}
                          </span>
                        </button>
                        {showOthers && (
                          <div className="space-y-2 border-t border-sky-accent/10 p-3">
                            {grouped.others.map((entry) => (
                              <LiveryCard
                                key={entry.flight.fr24_id}
                                entry={entry}
                                searchedAirportIata={airport.iata}
                                highlighted={
                                  !!entry.flight.reg &&
                                  entry.flight.reg === focusedRegistration
                                }
                                onClick={() =>
                                  entry.flight.reg &&
                                  onSelectFlight(entry.flight.reg)
                                }
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>

              <footer className="shrink-0 border-t border-sky-accent/15 bg-night-900/95 px-5 py-2.5">
                <div className="flex items-center gap-2">
                  <Radio
                    className="size-[14px] shrink-0 text-muted"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <p className="text-xs text-muted leading-snug">
                    {lastUpdated ? (
                      <>
                        Last updated {formatClock(lastUpdated)}{" "}
                        <span className="text-muted/60"> · </span> refreshes every 30s
                      </>
                    ) : (
                      <>
                        Live tracking{" "}
                        <span className="text-muted/60"> · </span> refreshes every 30s
                      </>
                    )}
                  </p>
                </div>
              </footer>
            </>
          )}
        </>
      )}
    </aside>
  );
}

interface SpecialGroupProps {
  title: string;
  icon: React.ReactNode;
  entries: LiveSpecialLivery[];
  iata: string;
  focusedRegistration: string | null;
  onSelectFlight: (registration: string) => void;
  emptyHint?: string;
}

function SpecialGroup({
  title,
  icon,
  entries,
  iata,
  focusedRegistration,
  onSelectFlight,
  emptyHint,
}: SpecialGroupProps) {
  if (entries.length === 0 && !emptyHint) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 px-1 pt-1">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-sans text-[11px] font-semibold uppercase tracking-normal text-white/85">
            {title}
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-muted">{entries.length}</span>
      </div>
      {entries.length === 0 ? (
        <p className="rounded-card border border-dashed border-sky-accent/12 px-3 py-3 text-center text-xs leading-snug text-muted">
          {emptyHint}
        </p>
      ) : (
        entries.map((entry) => (
          <LiveryCard
            key={entry.flight.fr24_id}
            entry={entry}
            searchedAirportIata={iata}
            highlighted={
              !!entry.flight.reg && entry.flight.reg === focusedRegistration
            }
            onClick={() => entry.flight.reg && onSelectFlight(entry.flight.reg)}
          />
        ))
      )}
    </div>
  );
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-3 py-7 text-center">
      {icon}
      <p className="font-sans text-sm font-medium text-white">{title}</p>
      <p className="font-sans max-w-[17rem] text-sm leading-relaxed text-muted-strong/85">
        {description}
      </p>
    </div>
  );
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}
