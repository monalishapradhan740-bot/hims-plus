import { useEffect, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Badge, Card, CardBody, type BadgeVariant, type TableColumnDef } from "@mfe/components";
import { rupee, type AppStatus, type PayFixationApp } from "../data/sampleData";

const STATUS_VARIANT: Record<AppStatus, BadgeVariant> = {
    Draft: "secondary",
    Submitted: "info",
    Forwarded: "primary",
    Returned: "warning",
    Approved: "success",
    Rejected: "danger",
};

export const StatusBadge = ({ status }: { status: AppStatus }) => (
    <Badge variant={STATUS_VARIANT[status]} size="sm">{status}</Badge>
);

export const KV = ({ k, v }: { k: string; v: ReactNode }) => (
    <div>
        <div className="text-xs text-gray-500">{k}</div>
        <div className="font-semibold mt-1">{v}</div>
    </div>
);

export const KVGrid = ({ children, cols = 4, compact = false }: { children: ReactNode; cols?: 2 | 3 | 4; compact?: boolean }) => (
    <div className={`grid ${compact ? "gap-x-4 gap-y-2" : "gap-4"} grid-cols-1 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : cols === 3 ? "lg:grid-cols-3" : ""}`}>{children}</div>
);

type StatTone = "slate" | "blue" | "amber" | "green";
const TONES: Record<StatTone, { bar: string; icon: string; value: string }> = {
    slate: { bar: "bg-slate-500", icon: "bg-slate-100 text-slate-600", value: "text-slate-900" },
    blue: { bar: "bg-blue-600", icon: "bg-blue-50 text-blue-700", value: "text-blue-700" },
    amber: { bar: "bg-amber-500", icon: "bg-amber-50 text-amber-700", value: "text-amber-700" },
    green: { bar: "bg-green-600", icon: "bg-green-50 text-green-700", value: "text-green-700" },
};

export const StatCard = ({ label, value, icon: Icon, tone = "slate", caption }: { label: string; value: ReactNode; icon: LucideIcon; tone?: StatTone; caption?: string }) => {
    const t = TONES[tone];
    return (
        <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm px-5 py-4">
            <span className={`absolute left-0 top-0 h-full w-1 ${t.bar}`} />
            <div className="flex items-start justify-between gap-3">
                <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</div>
                    <div className={`text-3xl font-bold leading-tight mt-2 ${t.value}`}>{value}</div>
                    {caption && <div className="text-xs text-gray-500 mt-1">{caption}</div>}
                </div>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${t.icon}`}>
                    <Icon size={20} />
                </span>
            </div>
        </div>
    );
};

/** Old pay / New pay / Increase cards. */
export const PayCards = ({ oldPay, newPay, oldSub, newSub, incSub = "per month" }: { oldPay: number; newPay: number; oldSub: string; newSub: string; incSub?: string }) => (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        <Card><CardBody>
            <div className="text-xs font-semibold text-gray-500">OLD PAY</div>
            <div className="text-3xl font-bold mt-1">{rupee(oldPay)}</div>
            <div>{oldSub}</div>
        </CardBody></Card>
        <Card className="border-2 border-blue-600 bg-blue-50"><CardBody>
            <div className="text-xs font-semibold text-blue-700">NEW PAY</div>
            <div className="text-3xl font-bold mt-1 text-blue-900">{rupee(newPay)}</div>
            <div>{newSub}</div>
        </CardBody></Card>
        <Card><CardBody>
            <div className="text-xs font-semibold text-gray-500">INCREASE</div>
            <div className="text-3xl font-bold mt-1 text-green-700">+ {rupee(newPay - oldPay)}</div>
            <div>{incSub}</div>
        </CardBody></Card>
    </div>
);

export const AppPayCards = ({ a }: { a: PayFixationApp }) => (
    <PayCards oldPay={a.oldPay} newPay={a.newPay} oldSub={a.from} newSub={a.to} />
);

/** Approval timeline: Staff → Checker → Principal → Department. */
export const Timeline = ({ a }: { a: PayFixationApp }) => {
    const order = ["Staff", "Checker", "Principal", "Department"];
    const closed = a.stage === "Closed";
    const at = closed ? 99 : order.indexOf(a.stage);
    return (
        <ul className="m-0 p-0 list-none">
            {order.map((s, i) => {
                const done = i === 0 || i < at || closed;
                const label = i === 0 ? " – Submitted" : done ? " – Forwarded" : i === at ? " – Pending" : "";
                return (
                    <li key={s} className={`relative pl-6 pb-4 ml-2 border-l-2 ${i === order.length - 1 ? "border-transparent" : "border-gray-200"}`}>
                        <span className={`absolute -left-2 top-0 w-3.5 h-3.5 rounded-full ${done ? "bg-green-600" : "bg-gray-300"}`} />
                        <div className="font-semibold">{s}{label}</div>
                        <div className="text-xs text-gray-500">{done ? `${a.date} · remarks recorded` : "Waiting"}</div>
                    </li>
                );
            })}
        </ul>
    );
};

/** Icon-only row action with tooltip + accessible label. */
export const IconAction = ({ icon: Icon, label, tone = "blue", onClick }: { icon: LucideIcon; label: string; tone?: "blue" | "green" | "gray"; onClick?: () => void }) => {
    const tones = {
        blue: "text-blue-700 hover:bg-blue-50 border-blue-200",
        green: "text-green-700 hover:bg-green-50 border-green-200",
        gray: "text-gray-600 hover:bg-gray-100 border-gray-300",
    };
    return (
        <button type="button" title={label} aria-label={label} onClick={onClick}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border bg-white cursor-pointer transition-colors ${tones[tone]}`}>
            <Icon size={16} />
        </button>
    );
};

export const Note = ({ children }: { children: ReactNode }) => (
    <div className="rounded-lg border border-amber-300 bg-amber-50 text-amber-900 px-4 py-3">{children}</div>
);

/** Active role from the header role switcher; follows changes. */
export const useActiveRole = () => {
    const read = () => {
        try { return localStorage.getItem("arf.activeRole") ?? ""; } catch { return ""; }
    };
    const [role, setRole] = useState(read);
    useEffect(() => {
        const h = () => setRole(read());
        window.addEventListener("arf:role-changed", h);
        window.addEventListener("storage", h);
        return () => {
            window.removeEventListener("arf:role-changed", h);
            window.removeEventListener("storage", h);
        };
    }, []);
    return role;
};

/** "Sl. No." column: row position across pages (1, 2, 3 …), following the current sort. Put it first in a table. */
export const slNoColumn = <T,>(): TableColumnDef<T> => ({
    id: "slNo",
    header: "Sl. No.",
    accessorFn: () => "",
    Cell: ({ row }) => <span className="tabular-nums">{row.index + 1}</span>,
    align: "center",
    size: 72,
    enableSorting: false,
    enableHiding: false,
});
