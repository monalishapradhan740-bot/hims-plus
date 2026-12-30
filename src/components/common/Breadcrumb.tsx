import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { findNavEntry, titleFromPath } from "../../config/navigation";

/** Route-aware breadcrumb driven by config/navigation.ts. */
const Breadcrumb = () => {
    const { pathname } = useLocation();
    const entry = findNavEntry(pathname);

    if (pathname.toLowerCase() === "/dashboard") return null;

    const trail: string[] = entry
        ? [entry.group, ...(entry.parent && entry.parent !== entry.group ? [entry.parent] : [])]
        : [];
    const current = entry?.label ?? titleFromPath(pathname);

    return (
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[13px]">
            <Link
                to="/dashboard"
                className="flex items-center gap-1.5 rounded-md px-1 py-0.5 text-muted transition-colors hover:text-primary"
            >
                <Home size={15} />
                <span>Home</span>
            </Link>
            {trail.map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-muted">
                    <ChevronRight size={14} className="opacity-60" />
                    <span>{t}</span>
                </span>
            ))}
            <ChevronRight size={14} className="text-muted opacity-60" />
            <span className="font-semibold text-foreground" aria-current="page">
                {current}
            </span>
        </nav>
    );
};

export default Breadcrumb;
