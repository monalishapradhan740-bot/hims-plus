import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CornerDownLeft, Search } from "lucide-react";
import { NAV_ENTRIES } from "../../config/navigation";

/** Header search that jumps to any screen in the navigation. Ctrl/⌘ + K to focus. */
const QuickSearch = () => {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [cursor, setCursor] = useState(0);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const wrapRef = useRef<HTMLDivElement | null>(null);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return NAV_ENTRIES.slice(0, 8);
        return NAV_ENTRIES.filter((e) =>
            `${e.label} ${e.parent ?? ""} ${e.group}`.toLowerCase().includes(q)
        ).slice(0, 8);
    }, [query]);

    useEffect(() => setCursor(0), [query]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                inputRef.current?.focus();
                setOpen(true);
            }
        };
        const onClick = (e: MouseEvent) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("keydown", onKey);
        document.addEventListener("mousedown", onClick);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("mousedown", onClick);
        };
    }, []);

    const select = (path: string) => {
        navigate(path);
        setQuery("");
        setOpen(false);
        inputRef.current?.blur();
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setCursor((c) => Math.min(c + 1, results.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setCursor((c) => Math.max(c - 1, 0));
        } else if (e.key === "Enter" && results[cursor]) {
            e.preventDefault();
            select(results[cursor].path);
        } else if (e.key === "Escape") {
            setOpen(false);
            inputRef.current?.blur();
        }
    };

    return (
        <div ref={wrapRef} className="relative w-full max-w-md">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                    setOpen(true);
                }}
                onFocus={() => setOpen(true)}
                onKeyDown={onKeyDown}
                placeholder="Search screens, modules…"
                aria-label="Search screens"
                className="h-10 w-full rounded-xl border border-header-border bg-background pl-10 pr-16 text-[13.5px] text-header-text outline-none transition-all placeholder:text-muted/70 focus:border-primary/40 focus:bg-header-bg focus:ring-4 focus:ring-primary/10"
            />
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-header-border bg-header-bg px-1.5 py-0.5 text-[10.5px] font-medium text-muted sm:block">
                Ctrl K
            </kbd>

            {open && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-xl border border-header-border bg-header-bg shadow-2xl animate-fadeIn">
                    {results.length === 0 ? (
                        <p className="px-4 py-6 text-center text-sm text-muted">No screens match “{query}”.</p>
                    ) : (
                        <ul className="max-h-80 overflow-y-auto py-1.5">
                            {results.map((r, i) => {
                                const Icon = r.icon;
                                return (
                                    <li key={r.path}>
                                        <button
                                            onMouseEnter={() => setCursor(i)}
                                            onClick={() => select(r.path)}
                                            className={`flex w-full items-center gap-3 px-3.5 py-2 text-left transition-colors ${i === cursor ? "bg-surface-hover" : ""}`}
                                        >
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <Icon size={16} />
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block truncate text-[13.5px] font-medium text-header-text">{r.label}</span>
                                                <span className="block truncate text-[11.5px] text-muted">
                                                    {r.group}{r.parent ? ` › ${r.parent}` : ""}
                                                </span>
                                            </span>
                                            {i === cursor && <CornerDownLeft size={14} className="shrink-0 text-muted" />}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
};

export default QuickSearch;
