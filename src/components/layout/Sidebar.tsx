import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  Binary,
  Bug,
  Code2,
  Crown,
  FileText,
  Gamepad2,
  Gauge,
  Home,
  Info,
  Layers,
  LogIn,
  LogOut,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  Ticket,
  Trophy,
  User,
  UserCog,
  UserPlus,
  X,
  type LucideIcon,
} from "lucide-react";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  matchPrefix?: string[];
  requiresAuth?: boolean;
}

interface NavSection {
  title?: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    items: [{ label: "Home", to: "/", icon: Home }],
  },
  {
    title: "Practice",
    items: [
      {
        label: "Problems",
        to: "/problems",
        icon: Code2,
        matchPrefix: ["/problems", "/problem/"],
      },
      {
        label: "Byte Pass",
        to: "/byte-pass",
        icon: Ticket,
        matchPrefix: ["/byte-pass"],
      },
      {
        label: "Shop",
        to: "/shop",
        icon: ShoppingBag,
        matchPrefix: ["/shop"],
      },
    ],
  },
  {
    title: "Mini Games",
    items: [
      {
        label: "Arcade Hub",
        to: "/games",
        icon: Gamepad2,
      },
      {
        label: "Output Guesser",
        to: "/games/output-guesser",
        icon: Terminal,
        matchPrefix: ["/games/output-guesser"],
      },
      {
        label: "Bug Hunter",
        to: "/games/bug-hunter",
        icon: Bug,
        matchPrefix: ["/games/bug-hunter"],
      },
      {
        label: "Big-O Blitz",
        to: "/games/big-o-blitz",
        icon: Gauge,
        matchPrefix: ["/games/big-o-blitz"],
      },
      {
        label: "Binary Flip",
        to: "/games/binary-flip",
        icon: Binary,
        matchPrefix: ["/games/binary-flip"],
      },
    ],
  },
  {
    title: "Community",
    items: [
      {
        label: "Leaderboard",
        to: "/leaderboard",
        icon: Trophy,
        matchPrefix: ["/leaderboard"],
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        label: "Profile",
        to: "/profile",
        icon: User,
        matchPrefix: ["/profile"],
        requiresAuth: true,
      },
      {
        label: "Pricing",
        to: "/pricing",
        icon: Crown,
        matchPrefix: ["/pricing"],
      },
    ],
  },
  {
    title: "Support",
    items: [
      {
        label: "About",
        to: "/about",
        icon: Info,
        matchPrefix: ["/about"],
      },
      {
        label: "Terms",
        to: "/terms",
        icon: FileText,
        matchPrefix: ["/terms"],
      },
      {
        label: "Privacy Policy",
        to: "/privacy-policy",
        icon: ShieldCheck,
        matchPrefix: ["/privacy-policy"],
      },
    ],
  },
];

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  isCollapsed,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const token = localStorage.getItem("token");
  const { data } = useGetHeaderProfile();
  const user = token ? (data?.data ?? data) : null;
  const isLoggedIn = Boolean(token && user);

  const handleLogout = () => {
    localStorage.removeItem("token");
    queryClient.clear();
    onCloseMobile();
    navigate("/login");
  };

  const isRouteActive = (item: NavItem) => {
    if (item.to === "/") {
      return location.pathname === "/";
    }
    if (item.matchPrefix) {
      return item.matchPrefix.some((prefix) =>
        location.pathname.startsWith(prefix),
      );
    }
    return location.pathname === item.to;
  };

  const renderSidebarContent = (collapsed: boolean, isMobile = false) => (
    <div className="flex flex-col h-full bg-(--bg-secondary) text-(--text-primary)">
      {/* Brand Header */}
      <div
        className={`h-14 shrink-0 flex items-center border-b border-(--border-primary) dark:border-(--dk-border) ${
          collapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        <Link
          to="/"
          onClick={isMobile ? onCloseMobile : undefined}
          className="flex items-center gap-2 rounded-lg outline-none py-1 group"
          title="ByteBox Codes"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/25 text-orange-500 shrink-0 transition-transform group-hover:scale-105">
            <Layers className="w-4 h-4" />
          </div>
          {!collapsed && (
            <div className="flex flex-col items-start justify-center leading-none">
              <span className="text-base font-bold tracking-tight text-(--text-primary) dark:text-white">
                ByteBox
              </span>
              <span className="text-[9px] text-(--text-tertiary) font-mono tracking-widest mt-0.5">
                &lt;codes/&gt;
              </span>
            </div>
          )}
        </Link>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="p-1.5 rounded-lg text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.06] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Categorized Navigation */}
      <nav
        aria-label="Sidebar navigation"
        className="flex-1 overflow-y-auto px-2.5 py-4 space-y-5 scrollbar-hide"
      >
        {NAV_SECTIONS.map((section, sectionIdx) => {
          const visibleItems = section.items.filter(
            (item) => !item.requiresAuth || isLoggedIn,
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={section.title ?? `section-${sectionIdx}`}>
              {section.title &&
                (collapsed ? (
                  <div className="mx-2 my-2 h-px bg-(--border-primary) dark:bg-(--dk-border)" />
                ) : (
                  <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-(--text-tertiary) whitespace-nowrap">
                    {section.title}
                  </p>
                ))}

              <div className="space-y-1">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item);

                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      title={collapsed ? item.label : undefined}
                      onClick={isMobile ? onCloseMobile : undefined}
                      className={`flex items-center rounded-lg text-sm font-medium transition-all duration-150 border ${
                        collapsed
                          ? "justify-center px-2 py-2.5"
                          : "gap-3 px-2.5 py-2"
                      } ${
                        active
                          ? "bg-orange-500/12 text-orange-600 dark:text-orange-400 border-orange-500/25 shadow-xs"
                          : "text-(--text-secondary) hover:text-(--text-primary) dark:hover:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.05] border-transparent"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-orange-500 dark:text-orange-400" : ""
                        }`}
                      />
                      {!collapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom Pinned Footer */}
      <div className="shrink-0 p-2.5 border-t border-(--border-primary) dark:border-(--dk-border) space-y-1">
        {isLoggedIn ? (
          <>
            <Link
              to="/profile"
              title={collapsed ? "Edit Profile" : undefined}
              onClick={isMobile ? onCloseMobile : undefined}
              className={`flex items-center rounded-lg text-sm font-medium transition-colors text-(--text-secondary) hover:text-(--text-primary) dark:hover:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.05] ${
                collapsed ? "justify-center px-2 py-2.5" : "gap-3 px-2.5 py-2"
              }`}
            >
              <UserCog className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">My Profile</span>}
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              title={collapsed ? "Log Out" : undefined}
              className={`w-full flex items-center rounded-lg text-sm font-medium transition-colors text-rose-500 hover:bg-rose-500/10 cursor-pointer ${
                collapsed ? "justify-center px-2 py-2.5" : "gap-3 px-2.5 py-2"
              }`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">Log Out</span>}
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              title={collapsed ? "Login" : undefined}
              onClick={isMobile ? onCloseMobile : undefined}
              className={`flex items-center rounded-lg text-sm font-medium transition-colors text-(--text-secondary) hover:text-(--text-primary) dark:hover:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.05] ${
                collapsed ? "justify-center px-2 py-2.5" : "gap-3 px-2.5 py-2"
              }`}
            >
              <LogIn className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">Login</span>}
            </Link>
            <Link
              to="/signup"
              title={collapsed ? "Sign Up" : undefined}
              onClick={isMobile ? onCloseMobile : undefined}
              className={`flex items-center rounded-lg text-sm font-semibold transition-colors bg-orange-500/12 text-orange-600 dark:text-orange-400 border border-orange-500/25 hover:bg-orange-500/20 ${
                collapsed ? "justify-center px-2 py-2.5" : "gap-3 px-2.5 py-2"
              }`}
            >
              <UserPlus className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">Sign Up</span>}
            </Link>
          </>
        )}
      </div>
    </div>
  );

  const effectiveCollapsed = isCollapsed && !isHovered;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        onMouseEnter={() => {
          if (isCollapsed) setIsHovered(true);
        }}
        onMouseLeave={() => setIsHovered(false)}
        className={`hidden md:flex flex-col shrink-0 h-full overflow-hidden border-r border-(--border-primary) dark:border-(--dk-border) transition-[width] duration-300 ease-in-out z-40 ${
          effectiveCollapsed ? "w-[68px]" : "w-60"
        }`}
      >
        {renderSidebarContent(effectiveCollapsed, false)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full border-r border-(--border-primary) dark:border-(--dk-border) shadow-2xl animate-in slide-in-from-left duration-200">
            {renderSidebarContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
