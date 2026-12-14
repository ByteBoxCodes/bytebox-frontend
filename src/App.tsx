import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import TopBar from "./components/layout/TopBar";
import { cleanupExpiredStorage } from "./utils/storageCleanup";

function isCompactSidebarRoute(pathname: string): boolean {
  return pathname === "/" || pathname.startsWith("/problem/");
}

function App() {
  const location = useLocation();
  const [manualOverride, setManualOverride] = useState<{
    pathname: string;
    collapsed: boolean;
  } | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const defaultCollapsed = isCompactSidebarRoute(location.pathname);
  const isSidebarCollapsed =
    manualOverride?.pathname === location.pathname
      ? manualOverride.collapsed
      : defaultCollapsed;

  // Clean up expired localStorage entries on app start
  useEffect(() => {
    cleanupExpiredStorage();
  }, []);

  const handleToggleSidebar = () => {
    setManualOverride({
      pathname: location.pathname,
      collapsed: !isSidebarCollapsed,
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-(--bg-primary)">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
        <TopBar
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={handleToggleSidebar}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        <main className="flex-1 min-h-0 overflow-y-auto relative scroll-smooth">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default App;
