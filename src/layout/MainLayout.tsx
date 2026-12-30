import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";
import Breadcrumb from "../components/common/Breadcrumb";
import { BRAND } from "../config/brand";

const COLLAPSE_KEY = "sidebar-collapsed";
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

const MainLayout = () => {
    const { pathname } = useLocation();
    const [collapsed, setCollapsed] = useState<boolean>(() => {
        try {
            return localStorage.getItem(COLLAPSE_KEY) === "1";
        } catch {
            return false;
        }
    });
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(COLLAPSE_KEY, collapsed ? "1" : "0");
        } catch {
            /* storage unavailable */
        }
    }, [collapsed]);

    // Close the mobile drawer on navigation
    useEffect(() => setMobileOpen(false), [pathname]);

    const toggleSidebar = useCallback(() => {
        if (isDesktop()) setCollapsed((c) => !c);
        else setMobileOpen((o) => !o);
    }, []);

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <Header onToggleSidebar={toggleSidebar} />

                <main className="app-main flex-1 overflow-y-auto">
                    <div className="mx-auto w-full max-w-[1600px] p-4 md:p-6">
                        <Breadcrumb />
                        <Outlet />
                    </div>
                    <footer className="px-6 pb-5 pt-2 text-center text-[11.5px] text-muted/80">
                        © {new Date().getFullYear()} {BRAND.name} · Developed by {BRAND.poweredBy}
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
