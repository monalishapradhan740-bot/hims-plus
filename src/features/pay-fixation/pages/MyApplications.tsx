import { useState } from "react";
import { Button, Card, DataTable, PageHeader, useAppNavigate, type TableColumnDef } from "@mfe/components";
import { CheckCircle2, Clock, FileText, Plus, Undo2 } from "lucide-react";
import { APPS, CURRENT_STAFF_ID, rupee, type PayFixationApp } from "../data/sampleData";
import { ApplicationModal } from "../components/ApplicationModal";
import { StatCard, StatusBadge, slNoColumn } from "../components/parts";

const MyApplications = () => {
    const navigate = useAppNavigate();
    const [viewing, setViewing] = useState<PayFixationApp | null>(null);
    const mine = APPS.filter((a) => a.id === CURRENT_STAFF_ID);
    const count = (s: string) => mine.filter((a) => a.status === s).length;

    const columns: TableColumnDef<PayFixationApp>[] = [
        slNoColumn<PayFixationApp>(),
        { id: "no", header: "Application No", accessorFn: (r) => r.no, Cell: ({ row }) => (<div><b>{row.original.no}</b><div className="text-xs text-gray-500">{row.original.date}</div></div>) },
        { id: "type", header: "Type", accessorFn: (r) => r.type },
        { id: "fromTo", header: "Existing → Proposed", accessorFn: (r) => `${r.from} → ${r.to}` },
        { id: "newPay", header: "Proposed Pay", accessorFn: (r) => rupee(r.newPay) },
        { id: "stage", header: "Current Stage", accessorFn: (r) => r.stage },
        { id: "status", header: "Status", accessorFn: (r) => r.status, Cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    ];

    return (
        <div className="space-y-4">
            <PageHeader title="My Applications" />
            <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
                <StatCard label="Total" value={mine.length} icon={FileText} tone="slate" caption="All Applications" />
                <StatCard label="In Progress" value={count("Submitted")} icon={Clock} tone="blue" caption="Awaiting Approval" />
                <StatCard label="Returned" value={count("Returned")} icon={Undo2} tone="amber" caption="Needs Your Action" />
                <StatCard label="Approved" value={count("Approved")} icon={CheckCircle2} tone="green" caption="Order Issued" />
            </div>
            <div className="flex justify-end">
                <Button variant="primary" icon={<Plus size={16} />} label="New Application" onClick={() => navigate("/pay-fixation/new-application")} />
            </div>
            <Card flush>
                <DataTable
                    columns={columns}
                    data={mine}
                    getRowId={(r) => r.no}
                    renderPreview={null}
                    actions={{ onView: setViewing }}
                />
            </Card>
            <ApplicationModal app={viewing} onClose={() => setViewing(null)} />
        </div>
    );
};

export default MyApplications;
