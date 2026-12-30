
"use client";

import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Polyline,
} from "react-leaflet";

import type {
  MapPoint,
  MapConnection,
} from "../lib/geo-engine";

type Props = {
  points: MapPoint[];
  connections: MapConnection[];
  filter: "all" | "surplus" | "demand" | "completed";
};

export default function PlentraMap({
  points,
  connections,
  filter,
}: Props) {
  const visiblePoints = points.filter((point) => {
    if (filter === "all") return true;
    return point.kind === filter;
  });

  const visibleConnections =
    filter === "all" || filter === "completed"
      ? connections
      : [];

  return (
    <div className="plentra-map-canvas">
      <MapContainer
        center={[8.8932, 76.6141]}
        zoom={11}
        scrollWheelZoom={true}
        className="plentra-leaflet-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {visibleConnections.map((connection) => (
          <Polyline
            key={connection.id}
            positions={[
              [connection.from.lat, connection.from.lng],
              [connection.to.lat, connection.to.lng],
            ]}
            pathOptions={{
              color:
                connection.status === "Completed"
                  ? "#79ad54"
                  : "#d6a83f",
              weight: connection.status === "Completed" ? 4 : 3,
              opacity: 0.75,
              dashArray:
                connection.status === "Completed"
                  ? undefined
                  : "7 8",
            }}
          >
            <Popup>
              <strong>{connection.label}</strong>
              <br />
              {connection.quantity} {connection.unit}
              <br />
              Status: {connection.status}
            </Popup>
          </Polyline>
        ))}

        {visiblePoints.map((point) => (
          <CircleMarker
            key={point.id}
            center={[point.lat, point.lng]}
            radius={point.kind === "surplus" ? 10 : 9}
            pathOptions={{
              color: point.kind === "surplus" ? "#426c2e" : "#9a6721",
              fillColor: point.kind === "surplus" ? "#b8f36b" : "#f1c46c",
              fillOpacity: 0.95,
              weight: 2,
            }}
          >
            <Popup>
              <div className="plentra-map-popup">
                <strong>{point.name}</strong>
                <span>{point.location}</span>
                <span>
                  {point.kind === "surplus"
                    ? "Available surplus"
                    : "Open demand"}
                </span>
                <b>
                  {point.quantity} {point.unit}
                </b>
                <small>{point.detail}</small>
                <small>
                  {point.count} {point.count === 1 ? "record" : "records"} represented
                </small>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
