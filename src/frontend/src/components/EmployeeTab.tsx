import { useEffect, useRef, useState } from "react";

const BANGALORE = { lat: 12.9716, lng: 77.5946 };

const employees = [
  { id: 1, name: "Priya Sharma", lat: 12.9716, lng: 77.5946, time: "17:45" },
  { id: 2, name: "Rahul Verma", lat: 12.978, lng: 77.5832, time: "17:50" },
  { id: 3, name: "Ananya Rao", lat: 12.9623, lng: 77.6018, time: "18:00" },
];

interface EmployeeTabProps {
  onToast: (
    text: string,
    type?: "success" | "error" | "warning" | "info",
  ) => void;
}

export default function EmployeeTab({ onToast }: EmployeeTabProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const carMarkerRef = useRef<any>(null);
  const [eta, setEta] = useState(14);

  useEffect(() => {
    const etaInterval = setInterval(() => {
      setEta((prev) => (prev > 2 ? prev - 1 : prev));
    }, 3000);
    return () => clearInterval(etaInterval);
  }, []);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const mapEl = mapRef.current;

    import("leaflet").then((mod) => {
      const L = mod.default;

      const map = L.map(mapEl, { zoomControl: true }).setView(
        [BANGALORE.lat, BANGALORE.lng],
        14,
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
      const carMarker = L.marker([12.975, 77.59], { icon: taxiIcon }).addTo(
        map,
      );
      carMarkerRef.current = carMarker;

      const empIcon = L.divIcon({
        className: "",
        html: '<div class="employee-icon">👤</div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      for (const e of employees) {
        L.marker([e.lat, e.lng], { icon: empIcon })
          .addTo(map)
          .bindPopup(e.name);
      }

      const moveInterval = setInterval(() => {
        if (!carMarkerRef.current) return;
        const pos = carMarkerRef.current.getLatLng();
        const newLng = pos.lng + 0.0003;
        if (newLng < 77.62) {
          carMarkerRef.current.setLatLng([pos.lat, newLng]);
        }
      }, 800);

      (mapEl as any).__moveInterval = moveInterval;
    });

    return () => {
      if ((mapEl as any).__moveInterval) {
        clearInterval((mapEl as any).__moveInterval);
      }
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        carMarkerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left panel */}
        <div className="lg:col-span-5 bg-gray-900 rounded-3xl p-6 lg:p-8 border border-gray-800">
          <h2 className="text-2xl font-bold mb-6">Employee App</h2>

          <div className="space-y-5">
            <div>
              <p className="text-gray-400 text-sm mb-2">Your Shift Today</p>
              <div className="bg-gray-800 rounded-2xl p-5">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-4xl font-bold font-mono">17:30</p>
                    <p className="text-green-400 font-medium mt-1">
                      Office → Home
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl lg:text-3xl font-bold font-mono text-blue-400">
                      KA-01-AB1234
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      ETA{" "}
                      <span className="text-white font-semibold">{eta}</span>{" "}
                      min
                    </p>
                  </div>
                </div>
                <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-2 bg-blue-500 rounded-full transition-all duration-1000"
                    style={{ width: `${100 - (eta / 14) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              data-ocid="employee.board_button"
              onClick={() =>
                onToast("✅ Boarding verified via QR/OTP • Seat #3", "success")
              }
              className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 transition-colors py-5 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 shadow-lg"
            >
              📱 Scan QR / Enter OTP to Board
            </button>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                data-ocid="employee.cancel_button"
                onClick={() =>
                  onToast("❌ Ride cancelled • Route recalculated", "warning")
                }
                className="bg-gray-800 hover:bg-gray-700 active:bg-gray-600 transition-colors py-4 rounded-2xl text-sm font-semibold border border-gray-700"
              >
                Cancel Ride
              </button>
              <button
                type="button"
                data-ocid="employee.call_button"
                onClick={() =>
                  onToast(
                    "📞 Masked call connected (no personal number shared)",
                    "info",
                  )
                }
                className="bg-gray-800 hover:bg-gray-700 active:bg-gray-600 transition-colors py-4 rounded-2xl text-sm font-semibold border border-gray-700"
              >
                📞 Call Driver
              </button>
            </div>

            <div className="bg-gray-800 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-lg">
                🧑‍✈️
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">Ramesh Kumar</p>
                <p className="text-xs text-gray-400">KA-01-AB1234 · 4.9★</p>
              </div>
              <div className="text-right">
                <p className="text-green-400 text-sm font-semibold">
                  {eta} min
                </p>
                <p className="text-xs text-gray-500">away</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Map */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div
            ref={mapRef}
            className="rounded-3xl overflow-hidden border border-gray-800"
            style={{ height: "400px" }}
          />
          <div className="bg-gray-900 rounded-2xl p-4 flex items-center gap-4 border border-gray-800">
            <div className="text-yellow-400 text-sm font-medium">
              🚕 Driver: Ramesh
            </div>
            <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-2 bg-green-500 rounded-full transition-all duration-1000"
                style={{ width: `${100 - (eta / 14) * 100}%` }}
              />
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 bg-green-400 rounded-full live-dot" />
              <span className="text-green-400 font-medium">Live Tracking</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
