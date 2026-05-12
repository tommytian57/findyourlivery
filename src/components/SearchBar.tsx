import { useEffect, useRef } from "react";
import { Loader2, Search } from "lucide-react";
import type { Airport } from "../data/airports";
import type { AirportSearchState } from "../hooks/useAirportSearch";

interface SearchBarProps {
  airportSearch: AirportSearchState;
  /** Called when the user picks an airport from the docked suggestion list or Enter. */
  onAirportPick: (airport: Airport) => void;
}

export function SearchBar({ airportSearch, onAirportPick }: SearchBarProps) {
  const {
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
  } = airportSearch;

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const node = containerRef.current;
      const dock = document.getElementById("airport-side-dock");
      const target = event.target as Node;
      if (node?.contains(target)) return;
      if (dock?.contains(target)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setOpen]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (index) => (index - 1 + results.length) % results.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      onAirportPick(results[activeIndex]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  const placeholder = databaseError
    ? "Airport database unavailable"
    : databaseReady
      ? "Search any airport (e.g., Tokyo, HND, Heathrow)"
      : "Loading airport database…";

  return (
    <div
      ref={containerRef}
      className="absolute left-1/2 top-6 z-[600] w-[min(576px,calc(100%-48px))] -translate-x-1/2 px-6"
    >
      <div
        className={[
          "flex h-[52px] items-center gap-2.5 overflow-hidden rounded-input border border-sky-accent/15 bg-night-900/60 px-4 shadow-panel backdrop-blur-md sm:px-5",
        ].join(" ")}
      >
        {databaseReady ? (
          <Search className="size-[18px] shrink-0 text-sky-accent/80" strokeWidth={2} />
        ) : (
          <Loader2 className="size-[18px] shrink-0 animate-spin text-sky-accent/80" strokeWidth={2} />
        )}
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={!databaseReady && !databaseError}
          className="h-full flex-1 bg-transparent font-sans text-[15px] font-medium leading-normal text-white placeholder:text-[14px] placeholder:text-muted-soft focus:outline-none disabled:cursor-wait"
          aria-label="Search airports"
          role="combobox"
          aria-expanded={showSuggestionPanel}
          aria-controls="airport-suggestions-dock"
          aria-activedescendant={
            showSuggestionPanel && databaseReady && results.length > 0
              ? `airport-opt-${results[activeIndex]?.iata}-${results[activeIndex]?.icao}-${activeIndex}`
              : undefined
          }
          autoComplete="off"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
