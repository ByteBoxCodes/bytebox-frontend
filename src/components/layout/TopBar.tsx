import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Crown,
  Flame,
  Menu,
  PanelLeft,
  PanelLeftClose,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import ProfileDropdown from "@/features/profile/ProfileDropdown";
import HeaderProfileSkeleton from "@/fallback/HeaderProfileSkeleton";
import SearchModal from "@/features/problem/SearchModal";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import { useIsPremium } from "@/hooks/useIsPremium";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopBarProps {
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileSidebar: () => void;
}

export default function TopBar({
  isSidebarCollapsed,
  onToggleSidebar,
  onOpenMobileSidebar,
}: TopBarProps) {
  const token = localStorage.getItem("token");
  const { data, isLoading } = useGetHeaderProfile();
  const user = token ? (data?.data ?? data) : null;
  const isPremium = useIsPremium();

  const [showSearchModal, setShowSearchModal] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      if (e.key.toLowerCase() !== "k") return;

      e.preventDefault();
      setShowSearchModal((open) => !open);
    };

    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, []);

  return (
    <header className="h-14 shrink-0 px-3 sm:px-6 flex items-center justify-between gap-3 bg-(--bg-secondary) border-b border-(--border-primary) dark:border-(--dk-border) transition-colors duration-200 z-30">
      <SearchModal open={showSearchModal} onOpenChange={setShowSearchModal} />

      {/* Left Controls: Sidebar Toggle + Search */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {/* Mobile Drawer Button */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-(--border-primary) dark:border-white/10 text-(--text-primary) dark:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop Sidebar Collapse Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-lg border border-(--border-primary) dark:border-white/10 text-(--text-secondary) hover:text-(--text-primary) dark:hover:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          {isSidebarCollapsed ? (
            <PanelLeft className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>

        {/* Search Trigger */}
        <button
          type="button"
          onClick={() => setShowSearchModal(true)}
          className="flex items-center gap-2.5 h-8 sm:h-9 px-3 sm:w-56 md:w-64 rounded-full bg-(--bg-primary) dark:bg-white/[0.04] border border-(--border-primary) dark:border-white/10 text-xs sm:text-sm text-(--text-tertiary) hover:text-(--text-primary) hover:border-(--text-tertiary)/50 transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate hidden sm:inline">Search (⌘K)...</span>
          <span className="sm:hidden">Search</span>
        </button>
      </div>

      {/* Right Controls: PRO/Rewards CTA, Streak, Theme Toggle, Profile */}
      <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
        <Link
          to={isPremium ? "/byte-pass" : "/pricing"}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-orange-500/35 bg-orange-500/10 text-orange-600 dark:text-orange-300 hover:bg-orange-500/20 transition-colors"
        >
          {isPremium ? (
            <>
              <Crown className="w-3.5 h-3.5 text-amber-500" />
              <span>PRO Member</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>ByteBox PRO</span>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 opacity-70" />
        </Link>

        {token && isLoading ? (
          <HeaderProfileSkeleton />
        ) : token && user ? (
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Streak Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 px-2 py-1.5 text-(--text-secondary) hover:text-(--text-primary) dark:text-white/80 dark:hover:text-white hover:bg-(--bg-tertiary) rounded-full transition-colors outline-none cursor-pointer">
                  <div className="relative flex items-center justify-center">
                    <Flame
                      className="size-4 text-orange-500 fill-orange-500 origin-bottom"
                      style={{
                        animation: "fire-grow 1.5s ease-in-out infinite",
                      }}
                    />
                  </div>
                  <span className="text-sm font-bold text-(--text-primary) dark:text-white">
                    {user?.currentStreak || 0}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-48 rounded-xl border border-border bg-popover shadow-xl p-1.5"
              >
                <div className="flex flex-col gap-2 p-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-orange-500/10 rounded-lg">
                        <Flame
                          className="w-4 h-4 text-orange-500 fill-orange-500 origin-bottom"
                          style={{
                            animation: "fire-grow 1.5s ease-in-out infinite",
                          }}
                        />
                      </div>
                      <span className="text-xs font-medium text-foreground">
                        Current Streak
                      </span>
                    </div>
                    <span className="text-xs font-bold text-foreground">
                      {user?.currentStreak || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-yellow-500/10 rounded-lg">
                        <Zap className="size-4 text-yellow-500 fill-yellow-500" />
                      </div>
                      <span className="text-xs font-medium text-foreground">
                        Longest Streak
                      </span>
                    </div>
                    <span className="text-xs font-bold text-foreground">
                      {user?.maxStreak || 0}
                    </span>
                  </div>
                </div>
              </DropdownMenuContent>
              <style>{`
                @keyframes fire-grow {
                  0%, 100% { transform: scaleY(0.85); opacity: 0.8; }
                  50% { transform: scaleY(1.15); opacity: 1; }
                }
              `}</style>
            </DropdownMenu>

            <div className="scale-90 flex items-center">
              <ThemeToggle />
            </div>

            <ProfileDropdown
              name={user.name}
              email={user.email}
              username={user.username || user.email?.split("@")[0]}
              imageUrl={user.avatarUrl}
              preferredLanguage={user.preferredLanguage}
            />
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="scale-90 flex items-center">
              <ThemeToggle />
            </div>
            <Link
              to="/login"
              className="text-xs sm:text-sm font-medium text-(--text-primary) dark:text-white/80 hover:text-(--btn-primary-bg) dark:hover:text-white transition-colors px-2 py-1"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-full text-(--text-primary) dark:text-white bg-transparent border border-(--text-primary) dark:border-white/30 hover:bg-(--btn-primary-bg) hover:text-(--text-inverse) transition-colors"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
