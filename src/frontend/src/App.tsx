import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import DashboardTab from "./components/DashboardTab";
import DriverTab from "./components/DriverTab";
import EmployeeTab from "./components/EmployeeTab";
import Toast, { type ToastMessage } from "./components/Toast";
import { useActor } from "./hooks/useActor";
import { useGetAllAlerts } from "./hooks/useQueries";

type TabId = "employee" | "driver" | "dashboard";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("employee");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [sosAlerts, setSosAlerts] = useState<string[]>([]);
  const { actor } = useActor();
  const { data: alertsData = [] } = useGetAllAlerts();

  useEffect(() => {
    if (!actor) return;
    actor.addDemoData().catch(() => {});
  }, [actor]);

  const showToast = (text: string, type: ToastMessage["type"] = "success") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSOS = async () => {
    showToast(
      "🚨 SOS ALERT SENT to Employer + Local Police with live GPS",
      "error",
    );
    setSosAlerts((prev) => [...prev, "Employee SOS triggered · Priya Sharma"]);
    if (actor) {
      try {
        await actor.addAlert("SOS triggered by Priya Sharma", "critical");
      } catch (_) {}
    }
  };

  const tabs: { id: TabId; label: string; icon: string; ocid: string }[] = [
    {
      id: "employee",
      label: "Employee App",
      icon: "👤",
      ocid: "nav.employee_tab",
    },
    { id: "driver", label: "Driver App", icon: "🧑‍✈️", ocid: "nav.driver_tab" },
    {
      id: "dashboard",
      label: "Employer Dashboard",
      icon: "📊",
      ocid: "nav.dashboard_tab",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-xl">
                🚕
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold leading-tight">ETMS</h1>
                <p className="text-gray-500 text-xs">
                  Enterprise Transport Management
                </p>
              </div>
            </div>

            {/* Tabs */}
            <nav className="flex items-center gap-1">
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  data-ocid={tab.ocid}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs lg:text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* Right: Live GPS + SOS */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="hidden sm:flex items-center gap-2 bg-green-900/50 border border-green-700/50 text-green-400 text-xs px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 bg-green-400 rounded-full live-dot" />
                <span className="font-medium">LIVE GPS</span>
              </div>
              <button
                type="button"
                data-ocid="header.sos_button"
                onClick={handleSOS}
                className="sos-btn bg-red-600 hover:bg-red-500 active:bg-red-700 transition-colors px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1.5"
              >
                🚨 <span className="hidden sm:inline">SOS</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl mx-auto w-full">
        {activeTab === "employee" && <EmployeeTab onToast={showToast} />}
        {activeTab === "driver" && <DriverTab onToast={showToast} />}
        {activeTab === "dashboard" && (
          <DashboardTab alerts={alertsData} sosAlerts={sosAlerts} />
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 py-4 px-6 text-center">
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-400 underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* TOASTS */}
      <Toast messages={toasts} onDismiss={dismissToast} />
    </div>
  );
}
