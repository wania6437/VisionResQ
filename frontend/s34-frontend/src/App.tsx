
import { useState } from "react";
import MissionPlanner from "./pages/MissionPlanner";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import DisasterMap from "./pages/DisasterMap";
import PriorityZones from "./pages/PriorityZones";
import AIAnalysis from "./pages/AIAnalysis";
import Infrastructure from "./pages/Infrastructure";
import Verification from "./pages/Verification";
import Reports from "./pages/Reports";
import UploadPage from "./pages/UploadPages";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";

function App() {
  const [showLanding, setShowLanding] = useState(true);
const [activePage, setActivePage] = useState("Dashboard");
const [analysisImage, setAnalysisImage] = useState<File | null>(null);

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setShowLanding(false);
  };

  if (showLanding) {
    return (
      <div className="min-h-screen bg-[#05080b]">

        <Landing onEnter={() => setShowLanding(false)} />
        <button
          onClick={() => setShowLanding(false)}
          className="fixed bottom-6 right-6 z-50 rounded-lg border border-white/20 bg-black/70 px-5 py-3 text-[10px] font-bold text-white shadow-2xl backdrop-blur-xl transition hover:border-orange-400/40 hover:bg-orange-400 hover:text-black"
        >
          Open Command Center →
        </button>

      </div>
    );
  }

  const renderPage = () => {
    switch (activePage) {

      case "Dashboard":
        return <Dashboard />;

      case "Disaster Map":
        return <DisasterMap />;

      case "Priority Zones":
        return <PriorityZones />;

      case "Upload Imagery":
  return (
    <UploadPage
      onAnalyze={(image) => {
        setAnalysisImage(image);
        setActivePage("AI Analysis");
      }}
    />
  );
      case "AI Analysis":
  return <AIAnalysis selectedImage={analysisImage} />;

      case "Infrastructure":
        return <Infrastructure />;

      case "Verification":
        return <Verification />;

      case "Reports":
        return <Reports />;

      case "Mission Planner":
  return <MissionPlanner />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#080b0e]">

      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">

        <Topbar />

        <main className="min-w-0 flex-1 overflow-auto">
          {renderPage()}
        </main>

      </div>

    </div>
  );
}

export default App;