import { useEffect, useRef, useState } from "react";
import type { Alert } from "../backend.d";

const BANGALORE = { lat: 12.9716, lng: 77.5946 };

const VEHICLE_POSITIONS = [
  { lat: 12.965, lng: 77.582 },
  { lat: 12.978, lng: 77.601 },
  { lat: 12.958, lng: 77.597 },
  { lat: 12.971, lng: 77.612 },
  { lat: 12.982, lng: 77.588 },
  { lat: 12.963, lng: 77.575 },
  { lat: 12.974, lng: 77.621 },
  { lat: 12.956, lng: 77.608 },
];

interface DashboardTabProps {
  alerts: Alert[];
  sosAlerts: string[];
}

export default function DashboardTab({ alerts, sosAlerts }: DashboardTabProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [utilization] = useState(87);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const mapEl = mapRef.current;

    import("leaflet").then((mod) => {
      const L = mod.default;

      const map = L.map(mapEl, { zoomControl: true }).setView(
        [BANGALORE.lat, BANGALORE.lng],
        13,
      );
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
        maxZoom: 19,
      }).addTo(map);

      const officeIcon = L.divIcon({
        className: "",
        html: '<div class="office-icon" style="font-size:32px">🏢</div>',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });
      L.marker([BANGALORE.lat, BANGALORE.lng], { icon: officeIcon })
        .addTo(map)
        .bindPopup("HQ / Depot");

      for (let i = 0; i < VEHICLE_POSITIONS.length; i++) {
        const pos = VEHICLE_POSITIONS[i];
        const taxiIcon = L.divIcon({
          className: "",
          html: '<div class="taxi-icon">🚕</div>',
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        });
        const marker = L.marker([pos.lat, pos.lng], { icon: taxiIcon })
          .addTo(map)
          .bindPopup(
            `Vehicle KA-0${i + 1}-${String.fromCharCode(65 + i)}B${1234 + i}`,
          );
        markersRef.current.push({ marker, pos: { ...pos } });
      }

      const moveInterval = setInterval(() => {
        for (const item of markersRef.current) {
          item.pos.lat += (Math.random() - 0.5) * 0.0005;
          item.pos.lng += (Math.random() - 0.5) * 0.0005;
          item.marker.setLatLng([item.pos.lat, item.pos.lng]);
        }
      }, 1500);

      (mapEl as any).__moveInterval = moveInterval;
    });

    return () => {
      if ((mapEl as any).__moveInterval) {
        clearInterval((mapEl as any).__moveInterval);
      }
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersRef.current = [];
      }
    };
  }, []);

  const defaultAlerts: Alert[] = [
    {
      id: BigInt(1),
      severity: "warning",
      message: "Vehicle KA-01-XY987 deviated 620m from route",
      timestamp: BigInt(Date.now()),
    },
    {
      id: BigInt(2),
      severity: "success",
      message: "All driver licenses valid until 2027",
      timestamp: BigInt(Date.now()),
    },
  ];

  const displayAlerts = alerts.length > 0 ? alerts : defaultAlerts;

  const severityStyle = (s: string) => {
    if (s === "critical") return "text-red-400";
    if (s === "warning") return "text-orange-400";
    return "text-green-400";
  };
  const severityIcon = (s: string) => {
    if (s === "critical") return "🚨";
    if (s === "warning") return "⚠️";
    return "✅";
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="bg-gray-900 rounded-3xl p-6 lg:p-8 border border-gray-800">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold">
              God's Eye Fleet View
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Real-time fleet monitoring · Bangalore region
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-green-400 font-mono">
              {utilization}%
            </div>
            <div className="text-xs text-gray-400 mt-1 tracking-wider">
              SEAT UTILIZATION
            </div>
          </div>
        </div>

        <div
          ref={mapRef}
          className="rounded-2xl overflow-hidden border border-gray-800"
          style={{ height: "384px" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
          <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700/50">
            <p className="text-sm text-gray-400">Active Vehicles</p>
            <p className="text-5xl font-bold font-mono mt-2">15</p>
            <p className="text-blue-400 text-sm mt-1">● 12 on route</p>
          </div>

          <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700/50">
            <p className="text-sm text-gray-400">Employees Pooled</p>
            <p className="text-5xl font-bold font-mono mt-2">142</p>
            <p className="text-emerald-400 text-sm mt-1">
              🌱 CO₂ saved: 87 kg today
            </p>
          </div>

          <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700/50">
            <p className="text-sm text-gray-400 mb-3">Live Alerts</p>
            <div className="space-y-3">
              {displayAlerts.slice(0, 2).map((alert, i) => (
                <div
                  key={String(alert.id)}
                  data-ocid={`dashboard.alert.item.${i + 1}`}
                  className={`flex items-start gap-2 text-sm ${severityStyle(alert.severity)}`}
                >
                  <span className="text-base flex-shrink-0">
                    {severityIcon(alert.severity)}
                  </span>
                  <span>{alert.message}</span>
                </div>
              ))}
              {sosAlerts.map((msg) => (
                <div
                  key={msg}
                  className="flex items-start gap-2 text-sm text-red-400"
                >
                  <span className="text-base flex-shrink-0">🚨</span>
                  <span>{msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
