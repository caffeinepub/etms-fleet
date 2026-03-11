import { useEffect, useRef } from "react";

const BANGALORE = { lat: 12.9716, lng: 77.5946 };

const employees = [
  {
    id: 1,
    name: "Priya Sharma",
    lat: 12.9716,
    lng: 77.5946,
    time: "17:45",
    dist: "200m",
  },
  {
    id: 2,
    name: "Rahul Verma",
    lat: 12.978,
    lng: 77.5832,
    time: "17:50",
    dist: "380m",
  },
  {
    id: 3,
    name: "Ananya Rao",
    lat: 12.9623,
    lng: 77.6018,
    time: "18:00",
    dist: "610m",
  },
];

const statsLabels = ["Route Optimized", "ETA On Track", "3 Pickups Left"];
const statsValues = ["✓ Active", "✓ Yes", "3 / 3"];

interface DriverTabProps {
  onToast: (
    text: string,
    type?: "success" | "error" | "warning" | "info",
  ) => void;
}

export default function DriverTab({ onToast }: DriverTabProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const mapEl = mapRef.current;

    import("leaflet").then((mod) => {
      const L = mod.default;

      const map = L.map(mapEl, { zoomControl: true }).setView(
        [BANGALORE.lat, BANGALORE.lng],
        15,
      );
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
        maxZoom: 19,
      }).addTo(map);

      const officeIcon = L.divIcon({
        className: "",
        html: '<div class="office-icon">🏢</div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      L.marker([BANGALORE.lat, BANGALORE.lng], { icon: officeIcon })
        .addTo(map)
        .bindPopup("Office (Depot)");

      const taxiIcon = L.divIcon({
        className: "",
        html: '<div class="taxi-icon">🚕</div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      L.marker([12.975, 77.592], { icon: taxiIcon })
        .addTo(map)
        .bindPopup("Your Vehicle");

      for (const e of employees) {
        const empIcon = L.divIcon({
          className: "",
          html: '<div class="employee-icon">📍</div>',
          iconSize: [24, 24],
          iconAnchor: [12, 24],
        });
        L.marker([e.lat, e.lng], { icon: empIcon })
          .addTo(map)
          .bindPopup(e.name);
      }
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left: Manifest */}
        <div className="lg:col-span-5 bg-gray-900 rounded-3xl p-6 lg:p-8 border border-gray-800">
          <h2 className="text-2xl font-bold mb-2">Driver App</h2>
          <p className="text-gray-400 text-sm mb-6">
            Digital Manifest · 3 Stops
          </p>

          <div className="space-y-3">
            {employees.map((e, i) => (
              <div
                key={e.id}
                data-ocid={`driver.manifest.item.${i + 1}`}
                className="bg-gray-800 rounded-2xl p-4 flex items-center justify-between border border-gray-700/50 hover:border-gray-600 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 bg-blue-600/20 border border-blue-500/40 rounded-xl flex items-center justify-center">
                    <span className="text-blue-400 font-bold text-lg">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{e.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Pickup · {e.time}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="bg-green-900/50 text-green-300 text-xs px-3 py-1 rounded-full border border-green-700/50">
                    {e.dist}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              data-ocid="driver.noshow_button"
              onClick={() =>
                onToast(
                  "🚶 No-Show marked (GPS verified) • Moving to next pickup",
                  "warning",
                )
              }
              className="w-full bg-orange-600 hover:bg-orange-500 active:bg-orange-700 transition-colors py-4 rounded-2xl font-bold text-lg"
            >
              No Show → Next Stop
            </button>

            <div className="bg-gray-800 rounded-2xl p-4 text-center border border-gray-700/50">
              <div className="flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full live-dot" />
                <span className="text-green-400 text-sm font-medium">
                  Turn-by-Turn Navigation Active
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Next: Employee #2 · 380m ahead
              </p>
            </div>
          </div>
        </div>

        {/* Right: Map */}
        <div className="lg:col-span-7">
          <div
            ref={mapRef}
            className="rounded-3xl overflow-hidden border border-gray-800"
            style={{ height: "400px" }}
          />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {statsLabels.map((label, i) => (
              <div
                key={label}
                className="bg-gray-900 rounded-2xl p-3 text-center border border-gray-800"
              >
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-green-400 text-sm font-semibold mt-0.5">
                  {statsValues[i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
