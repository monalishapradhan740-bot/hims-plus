import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

/**
 * Layout for the public website (no login, no admin sidebar/header).
 * Pages rendered here bring their own website header & footer.
 */
const WebLayout = () => {
    const { pathname } = useLocation();

    // Start each public page at the top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <Outlet />
        </div>
    );
};

export default WebLayout;
