import { useEffect, useState, type CSSProperties } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronDown, HeartHandshake, X } from "lucide-react";

import { NAV_GROUPS, type NavItem } from "../../config/navigation";
import { BRAND } from "../../config/brand";
import BrandMark from "./BrandMark";

interface SidebarProps {
    /** Desktop: icon-only rail. */
    collapsed: boolean;
    /** Mobile/tablet: drawer visibility. */
    mobileOpen: boolean;
    onCloseMobile: () => void;
}

const isPath = (a?: string, b?: string) => !!a && !!b && a.toLowerCase() === b.toLowerCase();

const sidebarStyle = (
    BRAND.sidebarImage ? { "--sidebar-image": `url("${BRAND.sidebarImage}")` } : {}
) as CSSProperties;

/** Glass highlight used for the active / expanded item */
const GLASS =
    "bg-white/[0.09] ring-1 ring-inset ring-white/[0.16] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.7)] backdrop-blur-[2px]";

const Sidebar = ({ collapsed, mobileOpen, onCloseMobile }: SidebarProps) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [openMenu, setOpenMenu] = useState<string | null>(null);

    // Auto-expand the parent of the current page
    useEffect(() => {
        for (const g of NAV_GROUPS) {
            const parent = g.items.find((i) => i.submenu?.some((s) => isPath(s.path, pathname)));
            if (parent) {
                setOpenMenu(parent.label);
                return;
            }
        }
    }, [pathname]);

    // On mobile the drawer is always full width
    const isRail = collapsed && !mobileOpen;

    const go = (path: string) => {
        navigate(path);
        onCloseMobile();
    };

    const handleParentClick = (item: NavItem) => {
        if (item.submenu?.length) {
            if (isRail) {
                go(item.submenu[0].path);
            } else {
                setOpenMenu((cur) => (cur === item.label ? null : item.label));
            }
        } else if (item.path) {
            go(item.path);
        }
    };

    return (
        <>
            {/* Mobile overlay */}
            <div
                onClick={onCloseMobile}
                aria-hidden="true"
                className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity lg:hidden ${mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
            />

            <aside
                style={sidebarStyle}
                className={`app-sidebar fixed inset-y-0 left-0 z-50 flex h-screen flex-col text-white shadow-[10px_0_40px_-16px_rgba(60,3,10,0.6)] transition-all duration-300 lg:static lg:z-auto lg:translate-x-0
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                    ${isRail ? "w-[84px]" : "w-[280px]"}`}
            >
                {/* ── Brand ───────────────────────────────────── */}
                <div className={`shrink-0 ${isRail ? "px-3 pt-5" : "px-5 pt-5"}`}>
                    <div className={`flex items-center gap-3 ${isRail ? "justify-center" : ""}`}>
                        <BrandMark size={isRail ? 46 : 52} className="rounded-2xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.55)] ring-2 ring-white/30" />
                        {!isRail && (
                            <div className="min-w-0 flex-1">
                                <p className="truncate font-heading text-[15.5px] font-bold leading-tight tracking-[-0.015em] text-white">
                                    {BRAND.name}
                                </p>
                                <p className="mt-0.5 truncate text-[10.5px] font-medium tracking-[0.08em] text-white/85">
                                    {BRAND.tagline}
                                </p>
                            </div>
                        )}
                        {mobileOpen && (
                            <button
                                onClick={onCloseMobile}
                                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
                                aria-label="Close menu"
                            >
                                <X size={18} />
                            </button>
                        )}
                    </div>
                    <div className="mt-5 h-px bg-white/15" />
                </div>

                {/* ── Navigation ──────────────────────────────── */}
                <nav className={`sidebar-scroll flex-1 overflow-y-auto pb-3 ${isRail ? "px-3" : "pl-5 pr-4"}`}>
                    {NAV_GROUPS.map((group) => (
                        <div key={group.title} className="pt-4">
                            {isRail ? (
                                <div className="mx-auto mb-2 h-px w-8 bg-white/15" />
                            ) : (
                                <p className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
                                    <span className="shrink-0">{group.title}</span>
                                    <span className="h-px flex-1 bg-white/15" />
                                </p>
                            )}

                            {group.items.map((item) => {
                                const hasSub = !!item.submenu?.length;
                                const childActive = item.submenu?.some((s) => isPath(s.path, pathname)) ?? false;
                                const selfActive = isPath(item.path, pathname);
                                const isOpen = !isRail && hasSub && openMenu === item.label;
                                const highlighted = selfActive || childActive;
                                const Icon = item.icon;

                                return (
                                    <div key={item.label} className="mb-1">
                                        <button
                                            onClick={() => handleParentClick(item)}
                                            title={isRail ? item.label : undefined}
                                            aria-expanded={hasSub ? isOpen : undefined}
                                            aria-current={selfActive ? "page" : undefined}
                                            className={`group relative flex w-full items-center gap-3.5 rounded-2xl px-3 py-2.5 text-left transition-all duration-200
                                                ${highlighted ? GLASS : isOpen ? "bg-white/[0.05]" : "hover:bg-white/[0.07]"}
                                                ${isRail ? "justify-center px-0" : ""}`}
                                        >
                                            {highlighted && (
                                                <span className="absolute -left-[3px] top-2 bottom-2 w-[4px] rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.65)]" />
                                            )}
                                            <Icon
                                                size={isRail ? 22 : 20}
                                                strokeWidth={1.6}
                                                className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${highlighted ? "text-white" : "text-white/90"}`}
                                            />

                                            {!isRail && (
                                                <>
                                                    <span className={`min-w-0 flex-1 truncate text-[14px] ${highlighted ? "font-semibold" : "font-medium"} text-white`}>
                                                        {item.label}
                                                    </span>
                                                    {hasSub && (
                                                        <ChevronDown
                                                            size={17}
                                                            className={`shrink-0 text-white/80 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                                                        />
                                                    )}
                                                </>
                                            )}
                                        </button>

                                        {/* Submenu tree */}
                                        {hasSub && !isRail && (
                                            <div
                                                className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                                            >
                                                <div className="overflow-hidden">
                                                    <div className="relative ml-[22px] mt-1 border-l border-white/20 py-0.5 pl-0">
                                                        {item.submenu!.map((sub) => {
                                                            const active = isPath(sub.path, pathname);
                                                            const SubIcon = sub.icon ?? item.icon;
                                                            return (
                                                                <div key={sub.path} className="relative flex items-center py-[3px] pl-4">
                                                                    {/* connector + dot */}
                                                                    <span className="absolute left-0 top-1/2 h-px w-3 bg-white/20" />
                                                                    <span
                                                                        className={`absolute left-[-3.5px] top-1/2 -translate-y-1/2 rounded-full transition-all ${active
                                                                            ? "h-[8px] w-[8px] left-[-4.5px] bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.75)]"
                                                                            : "h-[6px] w-[6px] bg-white/45"
                                                                            }`}
                                                                    />
                                                                    <button
                                                                        onClick={() => (sub.newTab ? window.open(sub.path, "_blank", "noopener") : go(sub.path))}
                                                                        aria-current={active ? "page" : undefined}
                                                                        className={`group flex w-full items-center gap-3.5 rounded-xl px-3 py-2 text-left transition-all duration-200 ${active
                                                                            ? `${GLASS} text-white`
                                                                            : "text-white/85 hover:bg-white/[0.07] hover:text-white"
                                                                            }`}
                                                                    >
                                                                        <SubIcon size={18} strokeWidth={1.6} className="shrink-0" />
                                                                        <span className={`truncate text-[13.5px] ${active ? "font-semibold" : "font-normal"}`}>
                                                                            {sub.label}
                                                                        </span>
                                                                    </button>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </nav>

                {/* ── Footer ──────────────────────────────────── */}
                {!isRail ? (
                    <div className="relative shrink-0">
                        {/* <div className="px-5">
                            <div className="h-px bg-white/15" />
                            <div className="flex items-center gap-3.5 pt-4">
                                <span className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl bg-white/[0.10] text-white ring-1 ring-inset ring-white/20 shadow-[0_8px_18px_-10px_rgba(0,0,0,0.7)]">
                                    <HeartHandshake size={24} strokeWidth={1.7} />
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-[13.5px] font-semibold leading-tight text-white">{BRAND.footerMessage}</p>
                                    <p className="mt-1 truncate text-[11.5px] text-white/75">Powered by {BRAND.poweredBy}</p>
                                </div>
                            </div>
                        </div> */}
                        {BRAND.sidebarScene ? (
                            <div
                                className="sidebar-scene -mt-2 h-[102px]"
                                style={{ backgroundImage: `url("${BRAND.sidebarScene}")` }}
                                aria-hidden="true"
                            />
                        ) : (
                            <div className="h-4" />
                        )}
                    </div>
                ) : (
                    <div className="flex shrink-0 justify-center pb-5 pt-2">
                        <span
                            className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-inset ring-white/20"
                            title={BRAND.footerMessage}
                        >
                            <HeartHandshake size={20} />
                        </span>
                    </div>
                )}
            </aside>
        </>
    );
};

export default Sidebar;
