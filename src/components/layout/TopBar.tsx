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
    <header className="h-14 shrink-0 px-4 sm:px-6 flex items-center justify-between gap-4 bg-(--bg-secondary)/95 backdrop-blur-md border-b border-(--border-primary) dark:border-(--dk-border) transition-colors duration-200 z-30">
      <SearchModal open={showSearchModal} onOpenChange={setShowSearchModal} />

      {/* Left Controls: Sidebar Toggle + Command Search */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-(--border-primary) dark:border-white/10 text-(--text-primary) dark:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <Menu className="w-4.5 h-4.5" />
        </button>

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

        <button
          type="button"
          onClick={() => setShowSearchModal(true)}
          className="group flex items-center justify-between gap-3 h-9 px-3 sm:w-64 md:w-72 rounded-xl bg-(--bg-primary) dark:bg-white/[0.04] border border-(--border-primary) dark:border-white/10 text-xs text-(--text-tertiary) hover:text-(--text-primary) hover:border-(--text-tertiary)/40 transition-all cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0">
            <Search className="w-3.5 h-3.5 shrink-0 text-(--text-tertiary) group-hover:text-(--text-primary) transition-colors" />
            <span className="truncate hidden sm:inline">
              Search problems...
            </span>
            <span className="sm:hidden">Search</span>
          </span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-(--bg-tertiary) dark:bg-white/[0.07] text-(--text-secondary) border border-(--border-primary) dark:border-white/10">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Controls: Pass CTA, Streak, Theme Toggle, Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <Link
          to={isPremium ? "/byte-pass" : "/pricing"}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-300 hover:bg-orange-500/18 transition-colors"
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
          <div className="flex items-center gap-2 sm:gap-2.5">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  aria-label="Current streak"
                  className="flex items-center gap-1.5 h-8 px-2.5 text-(--text-secondary) hover:text-(--text-primary) dark:text-white/80 dark:hover:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.06] rounded-lg transition-colors outline-none cursor-pointer"
                >
                  <Flame
                    className="size-4 text-orange-500 fill-orange-500 origin-bottom"
                    style={{
                      animation: "fire-grow 1.5s ease-in-out infinite",
                    }}
                  />
                  <span className="text-xs sm:text-sm font-bold tabular-nums text-(--text-primary) dark:text-white">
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
                    <span className="text-xs font-bold tabular-nums text-foreground">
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
                    <span className="text-xs font-bold tabular-nums text-foreground">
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

            <div className="hidden sm:block w-px h-5 bg-(--border-primary) dark:bg-white/10 mx-0.5" />

            <ProfileDropdown
              name={user.name}
              email={user.email}
              username={user.username || user.email?.split("@")[0]}
              imageUrl={user.avatarUrl}
              preferredLanguage={user.preferredLanguage}
            />
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="scale-90 flex items-center">
              <ThemeToggle />
            </div>
            <div className="hidden sm:block w-px h-5 bg-(--border-primary) dark:bg-white/10 mx-0.5" />
            <Link
              to="/login"
              className="text-xs sm:text-sm font-medium text-(--text-primary) dark:text-white/80 hover:text-(--btn-primary-bg) dark:hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.06]"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-xl text-white bg-orange-500 hover:bg-orange-600 transition-colors shadow-xs"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
