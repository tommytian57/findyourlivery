import { useEffect, useMemo } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import type { Airport } from "../data/airports";
import { formatAircraftType } from "../data/aircraftTypes";
import { formatAirline } from "../data/airlines";
import type { LiveSpecialLivery } from "../lib/useSpecialLiveriesAtAirport";
import type { AirportSearchState } from "../hooks/useAirportSearch";
import { SearchBar } from "./SearchBar";

interface MapPanelProps {
  searchedAirport: Airport | null;
  liveries: LiveSpecialLivery[];
  loading: boolean;
  error: string | null;
  focusedRegistration: string | null;
  airportSearch: AirportSearchState;
  onAirportPick: (airport: Airport) => void;
  onLiverySelect: (registration: string) => void;
}

interface FlyTarget {
  lat: number;
  lng: number;
  zoom?: number;
  key: string;
}

const DEFAULT_VIEW: FlyTarget = {
  lat: 35.6,
  lng: 139.7,
  zoom: 3,
  key: "default-tokyo",
};

function MapFocuser({ target }: { target: FlyTarget }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([target.lat, target.lng], target.zoom ?? map.getZoom(), {
      duration: 0.8,
    });
  }, [target, map]);
  return null;
}

const MAP_CHIP =
  "pointer-events-none absolute z-[500] rounded-md border border-white/10 bg-night-900/70 px-2.5 py-1 text-[11px] backdrop-blur-sm";

function CoordinateChip({ lat, lng }: { lat: number; lng: number }) {
  const fmt = (value: number, pos: string, neg: string) => {
    const abs = Math.abs(value);
    const deg = Math.floor(abs);
    const min = Math.floor((abs - deg) * 60);
    return `${deg}°${min.toString().padStart(2, "0")}'${value >= 0 ? pos : neg}`;
  };
  return (
    <div
      className={`${MAP_CHIP} left-6 top-[102px] font-mono tracking-normal text-muted-strong`}
    >
      {fmt(lat, "N", "S")} {fmt(lng, "E", "W")}
    </div>
  );
}

function ScaleChip() {
  return (
    <div
      className={`${MAP_CHIP} bottom-12 left-6 font-mono tracking-normal text-muted-strong`}
    >
      Scale 1:50000
    </div>
  );
}

interface LiveStatusChipProps {
  airport: Airport | null;
  loading: boolean;
  count: number;
  error: string | null;
}

function LiveStatusChip({ airport, loading, count, error }: LiveStatusChipProps) {
  if (!airport) return null;
  return (
    <div
      className={`${MAP_CHIP} left-6 top-[136px] max-w-[17rem] space-y-0.5 font-sans leading-snug`}
    >
      <p className="text-[11px] text-muted">{airport.iata}</p>
      <p className="line-clamp-2 text-[12px] font-medium leading-snug text-white/85">
        {airport.name}
      </p>
      {loading ? (
        <p className="text-[11px] text-muted">Scanning live traffic…</p>
      ) : error ? (
        <p className="whitespace-normal text-[11px] text-amber-accent">{error}</p>
      ) : (
        <p className="text-[11px] text-muted">
          <span className="font-medium text-white/85">{count}</span> live flight
          {count === 1 ? "" : "s"} in airspace
        </p>
      )}
    </div>
  );
}

export function MapPanel({
  searchedAirport,
  liveries,
  loading,
  error,
  focusedRegistration,
  airportSearch,
  onAirportPick,
  onLiverySelect,
}: MapPanelProps) {
  const focusedLivery = useMemo(() => {
    if (!focusedRegistration) return null;
    return liveries.find((entry) => entry.flight.reg === focusedRegistration) ?? null;
  }, [focusedRegistration, liveries]);

  const flyTarget: FlyTarget = useMemo(() => {
    if (focusedLivery) {
      return {
        lat: focusedLivery.flight.lat,
        lng: focusedLivery.flight.lon,
        zoom: 7,
        key: `livery-${focusedLivery.flight.fr24_id}`,
      };
    }
    if (searchedAirport) {
      return {
        lat: searchedAirport.lat,
        lng: searchedAirport.lng,
        zoom: 8,
        key: `airport-${searchedAirport.icao}`,
      };
    }
    return DEFAULT_VIEW;
  }, [focusedLivery, searchedAirport]);

  return (
    <div className="relative flex-1 min-w-0">
      <SearchBar airportSearch={airportSearch} onAirportPick={onAirportPick} />

      <CoordinateChip lat={flyTarget.lat} lng={flyTarget.lng} />
      <ScaleChip />
      <LiveStatusChip
        airport={searchedAirport}
        loading={loading}
        count={liveries.length}
        error={error}
      />

      <MapContainer
        center={[flyTarget.lat, flyTarget.lng]}
        zoom={flyTarget.zoom ?? 6}
        scrollWheelZoom
        zoomControl
        className="size-full"
        attributionControl
      >
        <TileLayer
          attribution='&copy; <a href="https://leafletjs.com/">Leaflet</a> | &copy; <a href="https://www.esri.com/">Esri</a>'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maxZoom={19}
        />
        <MapFocuser target={flyTarget} />

        {searchedAirport && (
          <CircleMarker
            center={[searchedAirport.lat, searchedAirport.lng]}
            radius={10}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: "#4dabf7",
              fillOpacity: 0.6,
            }}
          >
            <Popup>
              <div className="font-sans text-sm leading-snug">
                <div className="font-semibold">{searchedAirport.name}</div>
                <div className="mt-0.5 text-xs text-sky-accent">
                  {searchedAirport.iata} · {searchedAirport.icao}
                </div>
                <div className="mt-1 text-xs text-muted">
                  {searchedAirport.city}, {searchedAirport.country}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        )}

        {liveries.map((entry) => {
          const isFocused =
            !!entry.flight.reg && entry.flight.reg === focusedRegistration;
          const isSpecial = !!entry.catalog;
          // Gold = catalog match, sky-blue = regular live flight.
          const baseColor = isSpecial ? "#ffd43b" : "#74c0fc";
          return (
            <CircleMarker
              key={entry.flight.fr24_id}
              center={[entry.flight.lat, entry.flight.lon]}
              radius={isFocused ? 10 : isSpecial ? 7 : 4}
              pathOptions={{
                color: isFocused ? "#ffffff" : baseColor,
                weight: isFocused ? 2.5 : isSpecial ? 2 : 1,
                fillColor: baseColor,
                fillOpacity: isFocused ? 0.95 : isSpecial ? 0.85 : 0.7,
              }}
              eventHandlers={{
                click: () => entry.flight.reg && onLiverySelect(entry.flight.reg),
              }}
            >
              <Popup>
                <div className="font-sans text-sm leading-snug">
                  <div className="font-semibold leading-snug">
                    {entry.catalog?.airline ??
                      formatAirline(
                        entry.flight.painted_as ?? entry.flight.operating_as,
                      )}
                  </div>
                  <div
                    className={[
                      "mt-0.5 text-xs leading-snug",
                      isSpecial ? "text-amber-600" : "text-sky-accent",
                    ].join(" ")}
                  >
                    {entry.catalog?.liveryName ??
                      entry.flight.callsign ??
                      entry.flight.flight ??
                      ""}
                  </div>
                  <div className="mt-1 text-xs text-muted">
                    {entry.flight.reg ?? "—"} · {formatAircraftType(entry.flight.type)}
                  </div>
                  {(entry.flight.orig_iata || entry.flight.dest_iata) && (
                    <div className="mt-1 font-mono text-xs text-muted-strong">
                      {entry.flight.orig_iata ?? "—"} → {entry.flight.dest_iata ?? "—"}
                    </div>
                  )}
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
