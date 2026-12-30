import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CalendarDays, ChevronDown, HeartPulse, LogOut, Menu, Moon, Sun, Sunrise, User as UserIcon } from "lucide-react";
import { authApi, useGetUserProfileQuery, useLogoutMutation } from "../../features/auth/service/AuthService";
import { clearAuth } from "../../features/auth/slice/authSlice";
import type { RootState } from "../../app/store";
import ThemeToggle from "./ThemeToggle";
import QuickSearch from "./QuickSearch";

interface HeaderProps {
    onToggleSidebar: () => void;
}

const getInitials = (name: string) =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("") || "U";

const Header = ({ onToggleSidebar }: HeaderProps) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { token, isAuthenticated } = useSelector((state: RootState) => state.auth);

    const { data: profileResponse } = useGetUserProfileQuery(undefined, {
        skip: !token || !isAuthenticated,
    });

    const [logoutMutation] = useLogoutMutation();
    const user = profileResponse?.data || profileResponse;
    const displayName: string = user?.userName || "Sudarsan Rao Bonu";
    const displayRole: string =
        user?.userDesignation || (Array.isArray(user?.roles) ? user.roles.join(", ") : user?.roles) || "Developer";

    // Live greeting / clock (refreshes every 30s)
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = window.setInterval(() => setNow(new Date()), 30_000);
        return () => window.clearInterval(id);
    }, []);
    const hour = now.getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const GreetingIcon = hour < 12 ? Sunrise : hour < 17 ? Sun : Moon;
    const firstName = displayName.split(/\s+/)[0] || displayName;
    const dateLabel = now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const timeLabel = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        setIsDropdownOpen(false);
        try {
            await logoutMutation().unwrap();
        } catch (error) {
            console.error("Logout API failed or was cancelled:", error);
        } finally {
            dispatch(clearAuth());
            dispatch(authApi.util.resetApiState());
            navigate("/");
        }
    };

    return (
        <header className="app-header sticky top-0 z-30 flex h-[72px] shrink-0 items-center gap-3 border-b border-header-border bg-header-bg px-4 shadow-[0_1px_0_rgba(16,24,40,0.02),0_8px_24px_-18px_rgba(90,6,16,0.35)] md:px-6">
            {/* decorative cross pattern on the right */}
            <div className="header-pattern pointer-events-none absolute inset-0" aria-hidden="true" />

            {/* Sidebar toggle */}
            <button
                onClick={onToggleSidebar}
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-header-border bg-header-bg text-header-text/70 shadow-sm transition-colors hover:border-primary/30 hover:bg-surface-hover hover:text-primary"
                aria-label="Toggle navigation"
            >
                <Menu size={19} />
            </button>

            {/* Greeting + live date */}
            <div className="relative hidden min-w-0 shrink-0 xl:block">
                <p className="flex items-center gap-1.5 text-[12px] font-medium text-muted">
                    <GreetingIcon size={14} className="text-amber-500" />
                    {greeting}
                </p>
                <p className="truncate font-heading text-[16.5px] font-semibold leading-tight text-header-text">
                    {firstName}
                    <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-surface-hover px-2 py-0.5 align-middle font-sans text-[11px] font-medium text-primary">
                        <CalendarDays size={12} />
                        {dateLabel} · {timeLabel}
                    </span>
                </p>
            </div>

            {/* Search */}
            <div className="relative hidden flex-1 justify-center sm:flex">
                <QuickSearch />
            </div>
            <div className="flex-1 sm:hidden" />

            {/* Right actions */}
            <div className="relative flex items-center gap-1.5">
                <button
                    onClick={() => navigate("/register-blood-request")}
                    className="btn-primary-surface hidden h-10 items-center gap-2 rounded-xl pl-3 pr-4 text-[13px] font-semibold text-white shadow-md shadow-primary/30 transition-all hover:brightness-[1.06] active:scale-[0.98] xl:flex"
                    title="Register an emergency blood request"
                >
                    <span className="pulse-dot h-2 w-2 rounded-full bg-white" />
                    <HeartPulse size={16} />
                    Blood Request
                </button>
                <ThemeToggle />
                <div className="mx-1.5 hidden h-8 w-px bg-header-border md:block" />

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen((o) => !o)}
                        className={`flex items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-2.5 transition-colors hover:bg-surface-hover ${isDropdownOpen ? "bg-surface-hover" : ""}`}
                        aria-haspopup="menu"
                        aria-expanded={isDropdownOpen}
                    >
                        <span className="avatar-gradient flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white shadow-md shadow-primary/25 ring-2 ring-header-bg">
                            {getInitials(displayName)}
                        </span>
                        <span className="hidden text-left md:block">
                            <span className="block max-w-[160px] truncate text-[13.5px] font-semibold leading-tight text-header-text">
                                {displayName}
                            </span>
                            <span className="block max-w-[160px] truncate text-[11.5px] leading-tight text-muted">{displayRole}</span>
                        </span>
                        <ChevronDown
                            size={16}
                            className={`hidden text-muted transition-transform md:block ${isDropdownOpen ? "rotate-180" : ""}`}
                        />
                    </button>

                    {isDropdownOpen && (
                        <div
                            role="menu"
                            className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-header-border bg-header-bg shadow-2xl animate-fadeIn"
                        >
                            <div className="flex items-center gap-3 border-b border-header-border bg-surface-hover/60 px-4 py-3.5">
                                <span className="avatar-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                                    {getInitials(displayName)}
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-header-text">{displayName}</p>
                                    <p className="truncate text-xs text-muted">{displayRole}</p>
                                </div>
                            </div>

                            <div className="p-1.5">
                                <button
                                    role="menuitem"
                                    className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-header-text/80 transition-colors hover:bg-surface-hover hover:text-primary"
                                >
                                    <UserIcon size={17} className="text-muted group-hover:text-primary" />
                                    My Account
                                </button>
                                <button
                                    role="menuitem"
                                    onClick={handleLogout}
                                    className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger/10"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
