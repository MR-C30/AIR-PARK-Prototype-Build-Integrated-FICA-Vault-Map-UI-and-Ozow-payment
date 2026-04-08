"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import type { ParkingSpot } from "@/types/models";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const pinHtml = `
  <div style="
    width: 32px;
    height: 32px;
    border-radius: 9999px;
    background-color: #6B00C2;
    border: 3px solid #FFD700;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFFFFF;
    font-weight: 800;
    font-size: 16px;
    box-shadow: 0 8px 16px rgba(0,0,0,0.25);
  ">
    P
  </div>
`;

const pinIcon = L.divIcon({
  html: pinHtml,
  className: "",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

export function SpotMap({ spots }: { spots: ParkingSpot[] }) {
  return (
    <MapContainer
      center={[-26.2041, 28.0473]}
      zoom={11}
      className="h-[340px] w-full rounded-2xl"
      style={{ borderRadius: 16, overflow: "hidden" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {spots.map((spot) => (
        <Marker key={spot.id} position={[spot.latitude, spot.longitude]} icon={pinIcon}>
          <Popup>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-airpark-purple">{spot.title}</div>
              <div className="text-xs text-slate-600">{spot.address}</div>
              <div className="mt-2 text-sm font-semibold" style={{ color: "#FFD700" }}>
                R{spot.price_hourly}/hr
              </div>
              <button
                type="button"
                className="mt-2 inline-flex items-center justify-center rounded-lg px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: "#6B00C2" }}
              >
                View Details
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
