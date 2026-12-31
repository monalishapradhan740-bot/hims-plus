import { useMemo, useState } from "react";
import { Button, Card, DataTable, FormGenerator, PageHeader, type FormField, type TableColumnDef } from "@mfe/components";
import { RotateCcw, Search } from "lucide-react";
import { FilterPanel } from "@/shared/components/ui/Table";
import { usePersistentState } from "@/shared/hooks/usePersistentState";
import { APPS, CHECKER_ASSIGNED_COLLEGE, PF_ROLES, ROLE_STAGE, rupee, type AppStatus, type PayFixationApp } from "../data/sampleData";
import inboxFilters from "../form-config/inboxFilters.json";
import { ApplicationModal } from "../components/ApplicationModal";
import { ReviewActions, ReviewHistory } from "../components/ReviewActions";
import { StatusBadge, useActiveRole, slNoColumn } from "../components/parts";

const PendingInbox = () => {
    const [viewing, setViewing] = useState<PayFixationApp | null>(null);
    const role = useActiveRole();
    const stage = ROLE_STAGE[role] ?? "Checker";
    const [statusMap, setStatusMap] = useState<Record<string, AppStatus>>({});
    const [tab, setTab] = useState<"Pending" | "Approved">("Pending");
    const [filters, setFilters] = useState<Record<string, string>>({});
    const [draft, setDraft] = useState<Record<string, string>>({});
    const [formKey, setFormKey] = useState(0);
    const [filtersHidden, setFiltersHidden] = usePersistentState<boolean>("arf.filters.hidden.pf-inbox", false);
    const appliedCount = Object.values(filters).filter(Boolean).length;
    const resetFilters = () => { setDraft({}); setFilters({}); setFormKey((key) => key + 1); };
    const currentApps = useMemo(() => APPS.map((a) => (statusMap[a.no] ? { ...a, status: statusMap[a.no] } : a)), [statusMap]);

    const list = useMemo(() => {
        let roleApps: PayFixationApp[];
        if (role === PF_ROLES.checker) roleApps = currentApps.filter((a) => a.college === CHECKER_ASSIGNED_COLLEGE && (tab === "Pending" ? a.stage === "Checker" && (a.status === "Submitted" || a.status === "Returned") : a.stage === "Principal" && a.status === "Forwarded"));
        else if (role === PF_ROLES.dept) roleApps = currentApps.filter((a) => tab === "Pending" ? a.stage === "Department" && (a.status === "Submitted" || a.status === "Returned" || a.status === "Forwarded") : a.stage === "Closed" && a.status === "Approved");
        else if (role === PF_ROLES.principal) roleApps = currentApps.filter((a) => tab === "Pending" ? a.stage === "Principal" && (a.status === "Forwarded" || a.status === "Returned") : a.stage === "Department" && a.status === "Forwarded");
        else roleApps = currentApps.filter((a) => a.stage === stage && (a.status === "Submitted" || a.status === "Returned" || a.status === "Forwarded"));
        if (role === PF_ROLES.dept) {
            const q = (filters.search ?? "").toLowerCase();
            roleApps = roleApps.filter((a) => !q || a.no.toLowerCase().includes(q) || a.staff.toLowerCase().includes(q))
                .filter((a) => !filters.college || a.college === filters.college)
                .filter((a) => !filters.category || (a.staffCategory ?? "Teaching") === filters.category);
        }
        return roleApps;
    }, [stage, role, tab, currentApps, filters]);

    const columns: TableColumnDef<PayFixationApp>[] = [
        slNoColumn<PayFixationApp>(),
        { id: "no", header: "Application", accessorFn: (r) => r.no, Cell: ({ row }) => <b>{row.original.no}</b> },
        { id: "staff", header: "Staff", accessorFn: (r) => r.staff, Cell: ({ row }) => <div>{row.original.staff}<div className="text-xs text-gray-500">{row.original.id}</div></div> },
        { id: "college", header: "College", accessorFn: (r) => r.college },
        { id: "type", header: "Type", accessorFn: (r) => `${r.type} ${r.staffCategory ?? "Teaching"}`, Cell: ({ row }) => <div>{row.original.type}<div className="text-xs text-gray-500">{row.original.staffCategory ?? "Teaching"}</div></div> },
        { id: "pay", header: "Existing → Proposed", accessorFn: (r) => `${rupee(r.oldPay)} → ${rupee(r.newPay)}`, Cell: ({ row }) => <span>{rupee(row.original.oldPay)} → <b>{rupee(row.original.newPay)}</b></span> },
        { id: "date", header: "Received", accessorFn: (r) => r.date },
        { id: "status", header: "Status", accessorFn: (r) => r.status, Cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    ];

    return (
        <div className="space-y-4">
            <PageHeader title="Fixation List"/>
            {/* Checker filters remain commented out per the current workflow. */}
            {role === PF_ROLES.dept && <FilterPanel
                onSubmit={() => setFilters(draft)}
                hidden={filtersHidden}
                onHiddenChange={setFiltersHidden}
                floatingButton={false}
                appliedCount={appliedCount}
                status={`${list.length} application${list.length === 1 ? "" : "s"} shown`}
                storageKey="pf-department-inbox"
                actions={<><Button type="button" variant="outline" icon={<RotateCcw size={16}/>} label="Reset" onClick={resetFilters}/><Button type="submit" variant="primary" icon={<Search size={16}/>} label="Apply"/></>}
            >
                <FormGenerator key={formKey} standalone fields={inboxFilters as FormField[]} gridColumns={12} className="flex-1 min-w-0 basis-[32rem]" onSubmit={() => undefined} onValuesChange={(values) => setDraft(values as Record<string, string>)}/>
            </FilterPanel>}
            {/* {role === PF_ROLES.dept && <Card title="Workflow Overview"><div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[{ label: "At Staff", stage: "Staff" }, { label: "At Checker", stage: "Checker" }, { label: "At Principal", stage: "Principal" }].map((item) => <div key={item.stage} className="rounded-lg border border-gray-200 bg-white px-4 py-3"><div className="text-xs font-medium text-gray-500">{item.label}</div><div className="mt-1 text-2xl font-semibold text-gray-900">{APPS.filter((app) => app.stage === item.stage && app.status !== "Approved" && app.status !== "Rejected").length}</div><div className="text-xs text-gray-500">applications</div></div>)}
            </div></Card>} */}
            <Card title="Applications">
                {(role === PF_ROLES.checker || role === PF_ROLES.principal || role === PF_ROLES.dept) && <div role="tablist" aria-label={`${role} application status`} className="mb-4 flex w-fit border-b border-[#e8d7bf]">
                    {(["Pending", "Approved"] as const).map((name) => {
                        const count = role === PF_ROLES.checker
                            ? currentApps.filter((app) => app.college === CHECKER_ASSIGNED_COLLEGE && (name === "Pending" ? app.stage === "Checker" && (app.status === "Submitted" || app.status === "Returned") : app.stage === "Principal" && app.status === "Forwarded")).length
                            : role === PF_ROLES.principal
                              ? currentApps.filter((app) => name === "Pending" ? app.stage === "Principal" && (app.status === "Forwarded" || app.status === "Returned") : app.stage === "Department" && app.status === "Forwarded").length
                              : currentApps.filter((app) => name === "Pending" ? app.stage === "Department" && (app.status === "Submitted" || app.status === "Returned" || app.status === "Forwarded") : app.stage === "Closed" && app.status === "Approved").length;
                        return <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => setTab(name)} className={`flex items-center gap-2 border-0 border-b-[3px] px-5 py-2.5 text-sm font-semibold transition-colors ${tab === name ? "border-b-orange-500 bg-orange-100 text-orange-900" : "border-b-transparent bg-[#f5f1eb] text-gray-700 hover:bg-orange-50"}`}>
                            {name}<span className={`inline-flex min-w-7 items-center justify-center rounded-full px-2 py-0.5 text-xs ${tab === name ? "bg-orange-500 text-white" : "bg-[#ead9c3] text-gray-700"}`}>{count}</span>
                        </button>;
                    })}
                </div>}
                <DataTable
                    caption="Applications"
                    columns={columns}
                    data={list}
                    getRowId={(r) => r.no}
                    filterToggle={role === PF_ROLES.dept ? { hidden: filtersHidden, onToggle: () => setFiltersHidden((hidden) => !hidden), appliedCount } : undefined}
                    renderPreview={null}
                    actions={{ onView: setViewing }}
                />
            </Card>
            <ApplicationModal
                app={viewing}
                onClose={() => setViewing(null)}
                headerTitle="Application Details"
                workflowReview
            >
                {(a) => tab === "Pending" && (a.status === "Submitted" || a.status === "Returned" || (a.status === "Forwarded" && role !== PF_ROLES.checker))
                    ? <ReviewActions app={a} onDone={(status, remarks) => { const stored = APPS.find((item) => item.no === a.no); if (stored) { stored.status = status; stored.stage = status === "Forwarded" ? role === PF_ROLES.checker ? "Principal" : role === PF_ROLES.principal ? "Department" : "Closed" : status === "Returned" ? role === PF_ROLES.checker ? "Staff" : role === PF_ROLES.principal ? "Checker" : "Principal" : stored.stage; stored.remarks = remarks; if (role === PF_ROLES.checker) stored.checkerRemarks = remarks; if (role === PF_ROLES.principal) stored.principalRemarks = remarks; if (role === PF_ROLES.dept) stored.departmentRemarks = remarks; stored.additionalDocument = a.additionalDocument; stored.principalDocument = a.principalDocument; stored.departmentDocument = a.departmentDocument; stored.designation = a.designation; } setStatusMap((m) => ({ ...m, [a.no]: status })); setViewing(null); }} />
                    : tab === "Approved" ? <ReviewHistory app={a}/> : null}
            </ApplicationModal>
        </div>
    );
};

export default PendingInbox;
