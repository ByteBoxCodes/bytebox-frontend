import { Link } from "react-router-dom";
import { Layers } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import StreakDropdown from "../common/StreakDropdown";
import ProfileDropdown from "@/features/profile/ProfileDropdown";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import HeaderProfileSkeleton from "@/fallback/HeaderProfileSkeleton";

export default function Header() {
  const token = localStorage.getItem("token");

  const { data, isLoading } = useGetHeaderProfile();
  const user = token ? (data?.data ?? data) : null;

  return (
    <header className="relative py-2 bg-(--bg-secondary) border-b border-(--border-primary) dark:border-white/8 transition-colors duration-200 z-50">
      <div className="relative px-4 w-full sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Left Section: Logo */}
          <div className="shrink-0 flex items-center">
            <Link
              to="/"
              title="ByteBox Codes"
              className="flex rounded outline-none py-1 relative z-10 items-center gap-1"
            >
              <Layers className="w-5 h-5 md:size-6 mb-0.5" />
              <div className="flex flex-col items-end justify-center">
                <span className="text-md md:text-md font-bold tracking-tight text-(--text-primary) dark:text-white leading-none">
                  ByteBox
                </span>
                <span className="text-[8px] text-(--text-tertiary) font-mono tracking-widest leading-none mt-0.5">
                  &lt;codes/&gt;
                </span>
              </div>
            </Link>
          </div>

          {/* Right Section: Auth Actions & Theme Toggle */}
          <div className="flex items-center justify-end gap-3 sm:gap-4 relative z-10">
            {token && isLoading ? (
              <HeaderProfileSkeleton />
            ) : token && user ? (
              <div className="flex items-center gap-3">
                <StreakDropdown user={user} />
                <ProfileDropdown
                  name={user.name}
                  email={user.email}
                  username={user.username || user.email?.split("@")[0]}
                  imageUrl={user.avatarUrl}
                  preferredLanguage={user.preferredLanguage}
                />
              </div>
            ) : (
              <div className="flex items-center gap-3 sm:gap-4">
                <Link
                  to="/login"
                  className="text-sm font-medium text-(--text-primary) dark:text-white/80 hover:text-(--btn-primary-bg) dark:hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full text-(--text-primary) dark:text-white bg-transparent border border-(--text-primary) dark:border-white/30 hover:bg-(--btn-primary-bg) hover:text-(--text-inverse) transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <div className="pl-1 scale-90 origin-right flex items-center">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
