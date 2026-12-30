import { useState } from "react";
import {
    Badge,
    Button,
    Card,
    DataTable,
    PageHeader,
    useAppNavigate,
    type BadgeVariant,
    type TableColumnDef,
} from "@mfe/components";
import { Eye, Pencil, Plus } from "lucide-react";
import { APPS, type PayFixationApp } from "../data/sampleData";
import { ApplicationModal } from "../components/ApplicationModal";
import { slNoColumn } from "../components/parts";
import { CURRENT_STAFF_ID } from "../data/sampleData";

const getStatusBadge = (app: PayFixationApp): { label: string; variant: BadgeVariant } => {
    if (app.status === "Approved") return { label: "Final Approved", variant: "success" };
    if (app.status === "Returned") return { label: app.stage === "Checker" ? "Returned (At Checker)" : "Returned (At Staff)", variant: "warning" };
    if (app.status === "Rejected") return { label: "Rejected", variant: "danger" };
    if (app.status === "Draft") return { label: "Draft in Progress", variant: "secondary" };
    if (app.stage === "Checker") return { label: "Submitted (At Checker)", variant: "info" };
    if (app.stage === "Principal") return { label: "Verified by Checker", variant: "primary" };
    if (app.stage === "Department") return { label: "Verified by Principal", variant: "success" };
    return { label: app.status, variant: "secondary" };
};

const StaffDashboard = () => {
    const navigate = useAppNavigate();
    const [viewing, setViewing] = useState<PayFixationApp | null>(null);

    const workQueue = APPS.filter((app) => app.id === CURRENT_STAFF_ID);

    const columns: TableColumnDef<PayFixationApp>[] = [
        slNoColumn<PayFixationApp>(),
        {
            id: "no",
            header: "Application",
            accessorFn: (r) => r.no,
            Cell: ({ row }) => (
                <div>
                    <b className="whitespace-nowrap">{row.original.no}</b>
                    <div className="text-xs text-gray-500">{row.original.date}</div>
                    {row.original.status === "Returned" && <div className="mt-1 max-w-xs text-xs text-amber-800">Review remarks: {row.original.remarks || "Please review and update the application."}</div>}
                </div>
            ),
        },
        {
            id: "staff",
            header: "Staff & College",
            accessorFn: (r) => `${r.staff} ${r.college}`,
            Cell: ({ row }) => (
                <div>
                    <b>{row.original.staff}</b>
                    <div className="text-xs text-gray-500">{row.original.college}</div>
                </div>
            ),
        },
        {
            id: "role",
            header: "Current Role",
            accessorFn: (r) => r.to,
        },
        {
            id: "status",
            header: "Status",
            accessorFn: (r) => getStatusBadge(r).label,
            Cell: ({ row }) => {
                const info = getStatusBadge(row.original);
                return (
                    <Badge variant={info.variant} size="sm">
                        {info.label}
                    </Badge>
                );
            },
        },
        { id: "remarks", header: "Remarks", accessorFn: (r) => r.remarks || "—", Cell: ({ row }) => row.original.remarks ? <span className="max-w-56 text-sm text-amber-800">{row.original.remarks}</span> : <span className="text-gray-400">—</span> },
        { id: "manage", header: "Actions", accessorFn: () => "", enableSorting: false, align: "center", Cell: ({ row }) => {
            const app = row.original;
            const canEdit = app.status === "Draft" || app.status === "Returned";
            return <button type="button" title={canEdit ? "Edit application" : "View application"} aria-label={canEdit ? `Edit ${app.no}` : `View ${app.no}`} onClick={() => canEdit ? navigate(`/pay-fixation/new-application?edit=${encodeURIComponent(app.no)}`) : setViewing(app)} className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${canEdit ? "border-violet-300 bg-violet-50 text-violet-700" : "border-sky-300 bg-sky-50 text-sky-700"}`}>{canEdit ? <Pencil size={18}/> : <Eye size={18}/>}</button>;
        } },
    ];

    return (
        <div className="space-y-4">
            <PageHeader title="Staff Application List" />

            <Card flush>
                <DataTable
                    title="Staff Applications"
                    headerActions={
                        <Button
                            variant="primary"
                            icon={<Plus size={16} />}
                            label="New Application"
                            onClick={() => navigate("/pay-fixation/new-application")}
                        />
                    }
                    caption="Staff Applications"
                    columns={columns}
                    data={workQueue}
                    getRowId={(r) => r.no}
                    renderPreview={null}
                />
            </Card>

            <ApplicationModal app={viewing} onClose={() => setViewing(null)} />
        </div>
    );
};

export default StaffDashboard;
