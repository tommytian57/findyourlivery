import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { formatAircraftType } from "../data/aircraftTypes";
import { formatAirline } from "../data/airlines";
import type { LiveSpecialLivery } from "../lib/useSpecialLiveriesAtAirport";

interface LiveryCardProps {
  entry: LiveSpecialLivery;
  searchedAirportIata: string;
  highlighted?: boolean;
  onClick?: () => void;
}

interface DerivedStatus {
  label: string;
  dotClass: string;
  pulse: boolean;
}

function deriveStatus(
  flight: LiveSpecialLivery["flight"],
  searchedAirportIata: string,
): DerivedStatus {
  const altitude = flight.alt ?? 0;
  const groundSpeed = flight.gspeed ?? 0;
  const isInbound = flight.dest_iata?.toUpperCase() === searchedAirportIata.toUpperCase();
  const isOutbound = flight.orig_iata?.toUpperCase() === searchedAirportIata.toUpperCase();

  if (altitude < 500 && groundSpeed < 40) {
    return {
      label: isInbound ? "ARRIVED" : "ON GROUND",
      dotClass: "bg-muted",
      pulse: false,
    };
  }
  if (altitude < 3000) {
    return {
      label: isInbound ? "LANDING" : "DEPARTING",
      dotClass: "bg-amber-accent",
      pulse: true,
    };
  }
  return {
    label: isOutbound ? "DEPARTED" : "EN ROUTE",
    dotClass: "bg-sky-accent",
    pulse: true,
  };
}

function formatEtaCountdown(etaIso: string | null | undefined): string | null {
  if (!etaIso) return null;
  const etaMs = new Date(etaIso).getTime();
  if (Number.isNaN(etaMs)) return null;
  const diffMs = etaMs - Date.now();
  if (diffMs <= 0) return "Arriving";
  const totalMinutes = Math.round(diffMs / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  return `${hours}h ${minutes.toString().padStart(2, "0")}m`;
}

export function LiveryCard({
  entry,
  searchedAirportIata,
  highlighted,
  onClick,
}: LiveryCardProps) {
  const { catalog, flight } = entry;
  const status = deriveStatus(flight, searchedAirportIata);
  const aircraftModel = formatAircraftType(flight.type);
  const isSpecial = !!catalog;

  // The "headline" airline + subtitle change depending on whether this is a
  // catalog match or a regular flight.
  const headline = catalog?.airline ?? formatAirline(flight.painted_as ?? flight.operating_as);
  const subtitle = catalog
    ? catalog.liveryName
    : flight.callsign || flight.flight || flight.reg || aircraftModel;

  // Re-render every 30s so the ETA countdown stays fresh between fetches.
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const etaText = formatEtaCountdown(flight.eta);
  const direction =
    flight.orig_iata?.toUpperCase() === searchedAirportIata.toUpperCase()
      ? "outbound"
      : flight.dest_iata?.toUpperCase() === searchedAirportIata.toUpperCase()
        ? "inbound"
        : "transiting";

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "w-full rounded-card border p-3.5 text-left transition-colors",
        "hover:border-sky-accent/35 hover:bg-sky-accent/[0.05]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-night-900",
        highlighted
          ? "border-sky-accent/45 bg-sky-accent/10 ring-1 ring-sky-accent/35"
          : isSpecial
            ? "border-amber-accent/28 bg-amber-accent/[0.05]"
            : "border-sky-accent/10 bg-night-800/50",
      ].join(" ")}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={[
              "size-2 rounded-full",
              status.dotClass,
              status.pulse ? "animate-pulse" : "",
            ].join(" ")}
          />
          <span className="font-mono text-[11px] tracking-normal text-white/75">
            {status.label}
          </span>
          {isSpecial && (
            <span className="ml-1 inline-flex items-center gap-0.5 rounded border border-amber-accent/35 px-1.5 py-px font-mono text-[10px] font-medium text-amber-accent">
              <Sparkles className="size-3" strokeWidth={2} />
              SPECIAL
            </span>
          )}
        </div>
        <span className="font-sans text-[10px] font-medium uppercase tracking-wide text-muted">
          {direction}
        </span>
      </div>

      <h3 className="font-sans text-base font-semibold leading-snug tracking-tight text-white">
        {headline}
      </h3>
      <p
        className={[
          "mt-1 font-medium text-[14px] leading-snug",
          isSpecial ? "text-amber-accent" : "text-sky-accent/90",
        ].join(" ")}
      >
        {subtitle}
      </p>

      <dl className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <dt className="text-[11px] font-medium uppercase tracking-normal text-muted">
            Aircraft
          </dt>
          <dd className="font-medium text-[14px] text-muted-strong">
            {aircraftModel}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-[11px] font-medium uppercase tracking-normal text-muted">
            Reg
          </dt>
          <dd className="font-mono text-[14px] font-semibold tracking-normal text-white">
            {flight.reg ?? catalog?.registration ?? "—"}
          </dd>
        </div>
        {flight.callsign && !catalog && (
          <div className="flex items-center justify-between">
            <dt className="text-[11px] font-medium uppercase tracking-normal text-muted">
              Flight
            </dt>
            <dd className="font-mono text-[14px] text-muted-strong">
              {flight.flight ?? flight.callsign}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-4 space-y-3 border-t border-sky-accent/10 pt-4">
        <Waypoint
          label="From"
          dotClass="bg-sky-accent"
          ringClass="bg-sky-accent/20"
          code={flight.orig_iata ?? "—"}
        />
        <Waypoint
          label="To"
          dotClass="bg-amber-accent"
          ringClass="bg-amber-accent/20"
          code={flight.dest_iata ?? "—"}
          trailing={
            etaText ? (
              <span className="font-mono text-[12px] text-amber-accent">
                ETA {etaText}
              </span>
            ) : null
          }
        />
      </div>

      {(flight.alt !== undefined || flight.gspeed !== undefined) && (
        <div className="mt-3 flex items-center gap-4 border-t border-sky-accent/10 pt-3 font-mono text-[11px] text-muted">
          {flight.alt !== undefined && (
            <span>{flight.alt.toLocaleString()} ft</span>
          )}
          {flight.gspeed !== undefined && (
            <span>{flight.gspeed} kt</span>
          )}
          {flight.track !== undefined && (
            <span>HDG {Math.round(flight.track)}&deg;</span>
          )}
        </div>
      )}
    </button>
  );
}

interface WaypointProps {
  label: string;
  dotClass: string;
  ringClass: string;
  code: string;
  trailing?: React.ReactNode;
}

function Waypoint({ label, dotClass, ringClass, code, trailing }: WaypointProps) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-[2px] inline-flex size-5 items-center justify-center rounded-full ${ringClass}`}
      >
        <span className={`size-2 rounded-full ${dotClass}`} />
      </span>
      <div className="flex flex-1 items-center justify-between gap-2 min-w-0">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-normal text-muted">{label}</p>
          <p className="font-mono text-[14px] font-semibold tracking-normal text-white">
            {code}
          </p>
        </div>
        {trailing}
      </div>
    </div>
  );
}
